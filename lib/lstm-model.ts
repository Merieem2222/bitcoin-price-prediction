import * as tf from "@tensorflow/tfjs"
import { KlineData, PredictionResult, ModelMetrics } from "./types"

// Configuration matching the Python script
const PREDICTION_DAYS = 80
const FUTURE_DAY = 9
const LSTM_UNITS = 30
const DROPOUT_RATE = 0.2
const EPOCHS = 25
const BATCH_SIZE = 32

export class LSTMPredictor {
  private model: tf.LayersModel | null = null
  private scaler: { min: number; max: number } | null = null
  private isTraining: boolean = false
  private onMetricsUpdate?: (metrics: ModelMetrics) => void

  setMetricsCallback(callback: (metrics: ModelMetrics) => void) {
    this.onMetricsUpdate = callback
  }

  // MinMaxScaler implementation
  private fitScaler(data: number[]): void {
    this.scaler = {
      min: Math.min(...data),
      max: Math.max(...data),
    }
  }

  private transform(value: number): number {
    if (!this.scaler) throw new Error("Scaler not fitted")
    return (value - this.scaler.min) / (this.scaler.max - this.scaler.min)
  }

  private inverseTransform(value: number): number {
    if (!this.scaler) throw new Error("Scaler not fitted")
    return value * (this.scaler.max - this.scaler.min) + this.scaler.min
  }

  private transformArray(data: number[]): number[] {
    return data.map((v) => this.transform(v))
  }

  // Prepare data for LSTM (matching Python script logic)
  private prepareTrainingData(
    closePrices: number[]
  ): { xTrain: tf.Tensor3D; yTrain: tf.Tensor2D } | null {
    if (closePrices.length < PREDICTION_DAYS + FUTURE_DAY + 1) {
      console.error("Not enough data for training")
      return null
    }

    this.fitScaler(closePrices)
    const scaledData = this.transformArray(closePrices)

    const xTrain: number[][] = []
    const yTrain: number[] = []

    // Matching Python logic: for x in range(prediction_days, len(scaled_data) - future_day)
    for (let i = PREDICTION_DAYS; i < scaledData.length - FUTURE_DAY; i++) {
      xTrain.push(scaledData.slice(i - PREDICTION_DAYS, i))
      yTrain.push(scaledData[i + FUTURE_DAY])
    }

    if (xTrain.length === 0) {
      console.error("No training samples generated")
      return null
    }

    // Reshape to (samples, timesteps, features)
    const xTrainTensor = tf.tensor3d(
      xTrain.map((seq) => seq.map((val) => [val]))
    )
    const yTrainTensor = tf.tensor2d(yTrain.map((val) => [val]))

    return { xTrain: xTrainTensor, yTrain: yTrainTensor }
  }

  // Build the LSTM model (matching Python architecture)
  private buildModel(inputShape: [number, number]): tf.LayersModel {
    const model = tf.sequential()

    // First LSTM layer with return_sequences=True
    model.add(
      tf.layers.lstm({
        units: LSTM_UNITS,
        returnSequences: true,
        inputShape: inputShape,
      })
    )
    model.add(tf.layers.dropout({ rate: DROPOUT_RATE }))

    // Second LSTM layer with return_sequences=True
    model.add(
      tf.layers.lstm({
        units: LSTM_UNITS,
        returnSequences: true,
      })
    )
    model.add(tf.layers.dropout({ rate: DROPOUT_RATE }))

    // Third LSTM layer (no return_sequences)
    model.add(
      tf.layers.lstm({
        units: LSTM_UNITS,
      })
    )
    model.add(tf.layers.dropout({ rate: DROPOUT_RATE }))

    // Dense output layer
    model.add(tf.layers.dense({ units: 1 }))

    model.compile({
      optimizer: tf.train.adam(),
      loss: "meanSquaredError",
    })

    return model
  }

  // Train the model
  async train(klineData: KlineData[]): Promise<boolean> {
    if (this.isTraining) {
      console.warn("Model is already training")
      return false
    }

    this.isTraining = true

    try {
      const closePrices = klineData.map((k) => k.close)
      const prepared = this.prepareTrainingData(closePrices)

      if (!prepared) {
        this.isTraining = false
        return false
      }

      const { xTrain, yTrain } = prepared

      // Build the model
      this.model = this.buildModel([PREDICTION_DAYS, 1])

      // Train with callbacks
      await this.model.fit(xTrain, yTrain, {
        epochs: EPOCHS,
        batchSize: BATCH_SIZE,
        shuffle: true,
        callbacks: {
          onEpochEnd: (epoch, logs) => {
            if (this.onMetricsUpdate && logs) {
              this.onMetricsUpdate({
                epoch: epoch + 1,
                loss: logs.loss as number,
                trainingProgress: ((epoch + 1) / EPOCHS) * 100,
              })
            }
          },
        },
      })

      // Cleanup tensors
      xTrain.dispose()
      yTrain.dispose()

      this.isTraining = false
      return true
    } catch (error) {
      console.error("Training error:", error)
      this.isTraining = false
      return false
    }
  }

  // Make prediction
  async predict(klineData: KlineData[]): Promise<PredictionResult | null> {
    if (!this.model || !this.scaler) {
      console.error("Model not trained or scaler not fitted")
      return null
    }

    const closePrices = klineData.map((k) => k.close)
    const currentPrice = closePrices[closePrices.length - 1]

    // Get the last PREDICTION_DAYS prices
    const lastPrices = closePrices.slice(-PREDICTION_DAYS)
    if (lastPrices.length < PREDICTION_DAYS) {
      console.error("Not enough data for prediction")
      return null
    }

    // Scale the data
    const scaledData = lastPrices.map((p) => this.transform(p))

    // Prepare input tensor (1, PREDICTION_DAYS, 1)
    const inputTensor = tf.tensor3d([scaledData.map((v) => [v])])

    // Make prediction
    const predictionTensor = this.model.predict(inputTensor) as tf.Tensor
    const predictionScaled = (await predictionTensor.data())[0]

    // Inverse transform to get actual price
    const predictedPrice = this.inverseTransform(predictionScaled)

    // Calculate confidence based on how close the prediction is to current trends
    const priceChange = ((predictedPrice - currentPrice) / currentPrice) * 100
    const confidence = Math.min(95, Math.max(50, 80 - Math.abs(priceChange)))

    // Cleanup
    inputTensor.dispose()
    predictionTensor.dispose()

    return {
      predictedPrice,
      currentPrice,
      confidence,
      direction: predictedPrice > currentPrice ? "up" : predictedPrice < currentPrice ? "down" : "neutral",
      timestamp: new Date(),
    }
  }

  isModelTrained(): boolean {
    return this.model !== null
  }

  isCurrentlyTraining(): boolean {
    return this.isTraining
  }

  // Dispose the model
  dispose(): void {
    if (this.model) {
      this.model.dispose()
      this.model = null
    }
    this.scaler = null
  }
}

// Singleton instance
let predictor: LSTMPredictor | null = null

export function getLSTMPredictor(): LSTMPredictor {
  if (!predictor) {
    predictor = new LSTMPredictor()
  }
  return predictor
}

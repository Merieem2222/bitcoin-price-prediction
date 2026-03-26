"use client"

import { useState, useEffect, useCallback } from "react"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { Skeleton } from "@/components/ui/skeleton"
import {
  Brain,
  Play,
  RefreshCw,
  TrendingUp,
  TrendingDown,
  Target,
  Clock,
  AlertTriangle,
  CheckCircle,
  Loader2,
  Zap,
} from "lucide-react"
import { PriceChart } from "@/components/price-chart"
import { fetchKlines, formatPrice, formatPercentage } from "@/lib/binance-api"
import { getLSTMPredictor } from "@/lib/lstm-model"
import { KlineData, PredictionResult, ModelMetrics } from "@/lib/types"

export default function PredictionPage() {
  const [klineData, setKlineData] = useState<KlineData[]>([])
  const [loading, setLoading] = useState(true)
  const [training, setTraining] = useState(false)
  const [predicting, setPredicting] = useState(false)
  const [modelTrained, setModelTrained] = useState(false)
  const [prediction, setPrediction] = useState<PredictionResult | null>(null)
  const [metrics, setMetrics] = useState<ModelMetrics | null>(null)
  const [error, setError] = useState<string | null>(null)

  const predictor = getLSTMPredictor()

  const fetchData = useCallback(async () => {
    setLoading(true)
    setError(null)
    try {
      // Recuperer plus de donnees pour l'entrainement (500 periodes = ~250 jours)
      const klines = await fetchKlines("BTCUSDT", "12h", 500)
      setKlineData(klines)
    } catch (err) {
      setError("Echec de la recuperation des donnees depuis l'API Binance")
      console.error(err)
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    fetchData()
    predictor.setMetricsCallback((m) => setMetrics(m))
    setModelTrained(predictor.isModelTrained())

    return () => {
      // Nettoyage du callback
    }
  }, [fetchData, predictor])

  const handleTrain = async () => {
    if (klineData.length < 100) {
      setError("Pas assez de donnees pour entrainer le modele. Il faut au moins 100 points de donnees.")
      return
    }

    setTraining(true)
    setError(null)
    setPrediction(null)
    setMetrics(null)

    const success = await predictor.train(klineData)

    if (success) {
      setModelTrained(true)
    } else {
      setError("L'entrainement a echoue. Veuillez reessayer.")
    }

    setTraining(false)
  }

  const handlePredict = async () => {
    if (!modelTrained) {
      setError("Veuillez d'abord entrainer le modele")
      return
    }

    setPredicting(true)
    setError(null)

    const result = await predictor.predict(klineData)

    if (result) {
      setPrediction(result)
    } else {
      setError("La prediction a echoue. Veuillez reentrainer le modele.")
    }

    setPredicting(false)
  }

  const currentPrice = klineData.length > 0 ? klineData[klineData.length - 1].close : 0

  return (
    <div className="space-y-6">
      {/* En-tete */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Prediction IA</h1>
          <p className="text-muted-foreground">
            Prediction du prix Bitcoin avec un reseau de neurones LSTM
          </p>
        </div>
        <Button onClick={fetchData} variant="outline" size="sm" disabled={loading}>
          <RefreshCw className={`mr-2 h-4 w-4 ${loading ? "animate-spin" : ""}`} />
          Actualiser les donnees
        </Button>
      </div>

      {error && (
        <Card className="border-destructive bg-destructive/10">
          <CardContent className="flex items-center gap-3 p-4">
            <AlertTriangle className="h-5 w-5 text-destructive" />
            <p className="text-destructive">{error}</p>
          </CardContent>
        </Card>
      )}

      {/* Statut et controles du modele */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Panneau d'entrainement */}
        <Card className="bg-card border-border">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-foreground">
              <Brain className="h-5 w-5 text-primary" />
              Reseau de neurones LSTM
            </CardTitle>
            <CardDescription>
              Entrainez le modele avec les donnees historiques pour faire des predictions
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Info du modele */}
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1">
                <p className="text-xs text-muted-foreground">Architecture</p>
                <p className="text-sm font-medium text-foreground">3x LSTM (30 unites)</p>
              </div>
              <div className="space-y-1">
                <p className="text-xs text-muted-foreground">Taux de Dropout</p>
                <p className="text-sm font-medium text-foreground">20%</p>
              </div>
              <div className="space-y-1">
                <p className="text-xs text-muted-foreground">Periode de retrospection</p>
                <p className="text-sm font-medium text-foreground">80 periodes</p>
              </div>
              <div className="space-y-1">
                <p className="text-xs text-muted-foreground">Horizon de prevision</p>
                <p className="text-sm font-medium text-foreground">9 periodes (~4,5 jours)</p>
              </div>
            </div>

            {/* Progression de l'entrainement */}
            {training && metrics && (
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">
                    Progression de l'entrainement
                  </span>
                  <span className="text-sm font-medium text-foreground">
                    Epoque {metrics.epoch}/25
                  </span>
                </div>
                <Progress value={metrics.trainingProgress} className="h-2" />
                <div className="flex items-center justify-between text-xs text-muted-foreground">
                  <span>Perte : {metrics.loss.toFixed(6)}</span>
                  <span>{metrics.trainingProgress.toFixed(0)}% termine</span>
                </div>
              </div>
            )}

            {/* Statut du modele */}
            <div className="flex items-center gap-2">
              {modelTrained ? (
                <Badge className="bg-[#22c55e]/20 text-[#22c55e] border-[#22c55e]/30">
                  <CheckCircle className="mr-1 h-3 w-3" />
                  Modele entraine
                </Badge>
              ) : (
                <Badge variant="outline" className="text-muted-foreground">
                  <AlertTriangle className="mr-1 h-3 w-3" />
                  Modele non entraine
                </Badge>
              )}
              <Badge variant="outline" className="text-muted-foreground">
                {klineData.length} points de donnees
              </Badge>
            </div>

            {/* Actions */}
            <div className="flex gap-3">
              <Button
                onClick={handleTrain}
                disabled={training || loading || klineData.length < 100}
                className="flex-1"
              >
                {training ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Entrainement...
                  </>
                ) : (
                  <>
                    <Play className="mr-2 h-4 w-4" />
                    {modelTrained ? "Reentrainer" : "Entrainer le modele"}
                  </>
                )}
              </Button>
              <Button
                onClick={handlePredict}
                disabled={!modelTrained || predicting || training}
                variant="secondary"
                className="flex-1"
              >
                {predicting ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Prediction...
                  </>
                ) : (
                  <>
                    <Zap className="mr-2 h-4 w-4" />
                    Faire une prediction
                  </>
                )}
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Resultats de prediction */}
        <Card className="bg-card border-border">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-foreground">
              <Target className="h-5 w-5 text-accent" />
              Resultats de la prediction
            </CardTitle>
            <CardDescription>
              Prevision du prix BTC/USDT par l'IA
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {prediction ? (
              <>
                {/* Prix predit */}
                <div className="p-4 rounded-lg bg-secondary/50 border border-border">
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-sm text-muted-foreground">
                      Prix predit (dans ~4,5 jours)
                    </span>
                    {prediction.direction === "up" ? (
                      <TrendingUp className="h-5 w-5 text-[#22c55e]" />
                    ) : (
                      <TrendingDown className="h-5 w-5 text-destructive" />
                    )}
                  </div>
                  <p
                    className={`text-4xl font-bold ${
                      prediction.direction === "up"
                        ? "text-[#22c55e]"
                        : "text-destructive"
                    }`}
                  >
                    {formatPrice(prediction.predictedPrice)}
                  </p>
                </div>

                {/* Comparaison */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="p-3 rounded-lg bg-secondary/30">
                    <p className="text-xs text-muted-foreground">Prix actuel</p>
                    <p className="text-lg font-semibold text-foreground">
                      {formatPrice(prediction.currentPrice)}
                    </p>
                  </div>
                  <div className="p-3 rounded-lg bg-secondary/30">
                    <p className="text-xs text-muted-foreground">Variation attendue</p>
                    <p
                      className={`text-lg font-semibold ${
                        prediction.direction === "up"
                          ? "text-[#22c55e]"
                          : "text-destructive"
                      }`}
                    >
                      {formatPercentage(
                        ((prediction.predictedPrice - prediction.currentPrice) /
                          prediction.currentPrice) *
                          100
                      )}
                    </p>
                  </div>
                </div>

                {/* Confiance et horodatage */}
                <div className="flex items-center justify-between text-sm">
                  <div className="flex items-center gap-2">
                    <span className="text-muted-foreground">Confiance :</span>
                    <Badge
                      variant="outline"
                      className={
                        prediction.confidence > 70
                          ? "border-[#22c55e] text-[#22c55e]"
                          : prediction.confidence > 50
                          ? "border-yellow-500 text-yellow-500"
                          : "border-destructive text-destructive"
                      }
                    >
                      {prediction.confidence.toFixed(0)}%
                    </Badge>
                  </div>
                  <div className="flex items-center gap-1 text-muted-foreground">
                    <Clock className="h-4 w-4" />
                    {prediction.timestamp.toLocaleTimeString("fr-FR")}
                  </div>
                </div>
              </>
            ) : (
              <div className="flex flex-col items-center justify-center py-12 text-center">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-secondary/50 mb-4">
                  <Target className="h-8 w-8 text-muted-foreground" />
                </div>
                <p className="text-muted-foreground mb-2">Aucune prediction pour le moment</p>
                <p className="text-sm text-muted-foreground">
                  {modelTrained
                    ? 'Cliquez sur "Faire une prediction" pour prevoir le prix'
                    : "Entrainez d'abord le modele, puis faites une prediction"}
                </p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Graphique des donnees d'entrainement */}
      <Card className="bg-card border-border">
        <CardHeader>
          <CardTitle className="text-foreground">Donnees d'entrainement</CardTitle>
          <CardDescription>
            Donnees historiques BTC/USDT utilisees pour l'entrainement du modele ({klineData.length} periodes)
          </CardDescription>
        </CardHeader>
        <CardContent>
          {loading ? (
            <Skeleton className="h-[350px] w-full" />
          ) : (
            <PriceChart data={klineData.slice(-100)} height={350} />
          )}
        </CardContent>
      </Card>

      {/* Comment ca marche */}
      <Card className="bg-card border-border">
        <CardHeader>
          <CardTitle className="text-foreground">Comment ca fonctionne</CardTitle>
          <CardDescription>
            Comprendre le modele de prediction LSTM
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-6 md:grid-cols-3">
            <div className="space-y-2">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/20">
                <span className="text-lg font-bold text-primary">1</span>
              </div>
              <h3 className="font-semibold text-foreground">Collecte des donnees</h3>
              <p className="text-sm text-muted-foreground">
                Nous recuperons les donnees historiques du prix BTC/USDT depuis l'API Binance avec des intervalles de 12 heures.
              </p>
            </div>
            <div className="space-y-2">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/20">
                <span className="text-lg font-bold text-primary">2</span>
              </div>
              <h3 className="font-semibold text-foreground">Entrainement du modele</h3>
              <p className="text-sm text-muted-foreground">
                Le reseau LSTM apprend des patterns a partir des 80 periodes precedentes pour predire les prix 9 periodes a l'avance.
              </p>
            </div>
            <div className="space-y-2">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/20">
                <span className="text-lg font-bold text-primary">3</span>
              </div>
              <h3 className="font-semibold text-foreground">Prediction du prix</h3>
              <p className="text-sm text-muted-foreground">
                Le modele entraine analyse les donnees recentes pour prevoir le prix du BTC environ 4,5 jours a l'avance.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

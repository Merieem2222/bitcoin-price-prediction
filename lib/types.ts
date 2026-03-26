export interface KlineData {
  time: number
  open: number
  high: number
  low: number
  close: number
  volume: number
  closeTime: number
  quoteAssetVolume: number
  numberOfTrades: number
  takerBuyBaseAssetVolume: number
  takerBuyQuoteAssetVolume: number
}

export interface TickerData {
  symbol: string
  price: string
}

export interface Ticker24hData {
  symbol: string
  priceChange: string
  priceChangePercent: string
  lastPrice: string
  highPrice: string
  lowPrice: string
  volume: string
  quoteVolume: string
}

export interface PredictionResult {
  predictedPrice: number
  currentPrice: number
  confidence: number
  direction: "up" | "down" | "neutral"
  timestamp: Date
}

export interface ModelMetrics {
  loss: number
  epoch: number
  trainingProgress: number
}

import { KlineData, TickerData, Ticker24hData } from "./types"

const BASE_URL = "https://api.binance.com/api/v3"

export async function fetchKlines(
  symbol: string = "BTCUSDT",
  interval: string = "12h",
  limit: number = 100
): Promise<KlineData[]> {
  const response = await fetch(
    `${BASE_URL}/klines?symbol=${symbol}&interval=${interval}&limit=${limit}`
  )
  
  if (!response.ok) {
    throw new Error("Failed to fetch klines data")
  }
  
  const data = await response.json()
  
  return data.map((kline: (string | number)[]) => ({
    time: Number(kline[0]),
    open: parseFloat(kline[1] as string),
    high: parseFloat(kline[2] as string),
    low: parseFloat(kline[3] as string),
    close: parseFloat(kline[4] as string),
    volume: parseFloat(kline[5] as string),
    closeTime: Number(kline[6]),
    quoteAssetVolume: parseFloat(kline[7] as string),
    numberOfTrades: Number(kline[8]),
    takerBuyBaseAssetVolume: parseFloat(kline[9] as string),
    takerBuyQuoteAssetVolume: parseFloat(kline[10] as string),
  }))
}

export async function fetchTickerPrice(symbol: string = "BTCUSDT"): Promise<TickerData> {
  const response = await fetch(`${BASE_URL}/ticker/price?symbol=${symbol}`)
  
  if (!response.ok) {
    throw new Error("Failed to fetch ticker price")
  }
  
  return response.json()
}

export async function fetchTicker24h(symbol: string = "BTCUSDT"): Promise<Ticker24hData> {
  const response = await fetch(`${BASE_URL}/ticker/24hr?symbol=${symbol}`)
  
  if (!response.ok) {
    throw new Error("Failed to fetch 24h ticker")
  }
  
  return response.json()
}

export function formatPrice(price: number | string): string {
  const num = typeof price === "string" ? parseFloat(price) : price
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(num)
}

export function formatVolume(volume: number | string): string {
  const num = typeof volume === "string" ? parseFloat(volume) : volume
  if (num >= 1e9) return `${(num / 1e9).toFixed(2)}B`
  if (num >= 1e6) return `${(num / 1e6).toFixed(2)}M`
  if (num >= 1e3) return `${(num / 1e3).toFixed(2)}K`
  return num.toFixed(2)
}

export function formatPercentage(value: number | string): string {
  const num = typeof value === "string" ? parseFloat(value) : value
  const sign = num >= 0 ? "+" : ""
  return `${sign}${num.toFixed(2)}%`
}

export function calculateVolatility(prices: number[]): number {
  if (prices.length < 2) return 0
  
  const returns = []
  for (let i = 1; i < prices.length; i++) {
    returns.push((prices[i] - prices[i - 1]) / prices[i - 1])
  }
  
  const mean = returns.reduce((a, b) => a + b, 0) / returns.length
  const variance = returns.reduce((sum, r) => sum + Math.pow(r - mean, 2), 0) / returns.length
  
  return Math.sqrt(variance) * 100
}

export function calculateSupportResistance(data: KlineData[]): { support: number; resistance: number } {
  const last7Days = data.slice(-14) // 14 periods of 12h = 7 days
  
  const lows = last7Days.map(d => d.low)
  const highs = last7Days.map(d => d.high)
  
  return {
    support: Math.min(...lows),
    resistance: Math.max(...highs),
  }
}

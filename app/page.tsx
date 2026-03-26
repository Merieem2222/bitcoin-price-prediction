"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Skeleton } from "@/components/ui/skeleton"
import {
  RefreshCw,
  TrendingUp,
  TrendingDown,
  DollarSign,
  BarChart3,
  Activity,
  ArrowUpRight,
  ArrowDownRight,
} from "lucide-react"
import { PriceChart } from "@/components/price-chart"
import {
  fetchKlines,
  fetchTicker24h,
  formatPrice,
  formatVolume,
  formatPercentage,
  calculateVolatility,
  calculateSupportResistance,
} from "@/lib/binance-api"
import { KlineData, Ticker24hData } from "@/lib/types"

export default function Dashboard() {
  const [klineData, setKlineData] = useState<KlineData[]>([])
  const [ticker24h, setTicker24h] = useState<Ticker24hData | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [lastUpdateTime, setLastUpdateTime] = useState<string>("")

  const fetchData = async () => {
    setLoading(true)
    setError(null)
    try {
      const [klines, ticker] = await Promise.all([
        fetchKlines("BTCUSDT", "12h", 100),
        fetchTicker24h("BTCUSDT"),
      ])
      setKlineData(klines)
      setTicker24h(ticker)
      setLastUpdateTime(new Date().toLocaleTimeString("fr-FR"))
    } catch (err) {
      setError("Echec de la recuperation des donnees depuis l'API Binance")
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchData()
    // Rafraichir toutes les 30 secondes
    const interval = setInterval(fetchData, 30000)
    return () => clearInterval(interval)
  }, [])

  const volatility = klineData.length > 0 ? calculateVolatility(klineData.map((k) => k.close)) : 0
  const { support, resistance } = klineData.length > 0 ? calculateSupportResistance(klineData) : { support: 0, resistance: 0 }
  const priceChange = ticker24h ? parseFloat(ticker24h.priceChangePercent) : 0
  const isPositive = priceChange >= 0

  if (error) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] gap-4">
        <p className="text-destructive">{error}</p>
        <Button onClick={fetchData} variant="outline">
          <RefreshCw className="mr-2 h-4 w-4" />
          Reessayer
        </Button>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* En-tete */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Tableau de bord</h1>
          <p className="text-muted-foreground">Analyse du marche Bitcoin en temps reel</p>
        </div>
        <div className="flex items-center gap-3">
          <span className="text-sm text-muted-foreground">
            {lastUpdateTime && `Derniere MAJ : ${lastUpdateTime}`}
          </span>
          <Button onClick={fetchData} variant="outline" size="sm" disabled={loading}>
            <RefreshCw className={`mr-2 h-4 w-4 ${loading ? "animate-spin" : ""}`} />
            Actualiser
          </Button>
        </div>
      </div>

      {/* Carte prix principal */}
      <Card className="border-primary/20 bg-card">
        <CardContent className="p-6">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="flex items-center gap-4">
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-primary/20">
                <DollarSign className="h-8 w-8 text-primary" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">BTC/USDT</p>
                {loading ? (
                  <Skeleton className="h-10 w-40" />
                ) : (
                  <p className="text-4xl font-bold text-foreground">
                    {ticker24h ? formatPrice(ticker24h.lastPrice) : "$0.00"}
                  </p>
                )}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-6">
              <div className={`flex items-center gap-2 px-4 py-2 rounded-lg ${isPositive ? "bg-[#22c55e]/10" : "bg-destructive/10"}`}>
                {isPositive ? (
                  <ArrowUpRight className="h-5 w-5 text-[#22c55e]" />
                ) : (
                  <ArrowDownRight className="h-5 w-5 text-destructive" />
                )}
                <div>
                  <p className="text-xs text-muted-foreground">Variation 24h</p>
                  <p className={`text-lg font-semibold ${isPositive ? "text-[#22c55e]" : "text-destructive"}`}>
                    {ticker24h ? formatPercentage(ticker24h.priceChangePercent) : "0.00%"}
                  </p>
                </div>
              </div>

              <div>
                <p className="text-xs text-muted-foreground">Plus haut 24h</p>
                {loading ? (
                  <Skeleton className="h-6 w-24" />
                ) : (
                  <p className="text-lg font-semibold text-[#22c55e]">
                    {ticker24h ? formatPrice(ticker24h.highPrice) : "$0.00"}
                  </p>
                )}
              </div>

              <div>
                <p className="text-xs text-muted-foreground">Plus bas 24h</p>
                {loading ? (
                  <Skeleton className="h-6 w-24" />
                ) : (
                  <p className="text-lg font-semibold text-destructive">
                    {ticker24h ? formatPrice(ticker24h.lowPrice) : "$0.00"}
                  </p>
                )}
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Grille de statistiques */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card className="bg-card border-border">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Volume 24h
            </CardTitle>
            <BarChart3 className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            {loading ? (
              <Skeleton className="h-8 w-24" />
            ) : (
              <>
                <p className="text-2xl font-bold text-foreground">
                  {ticker24h ? formatVolume(ticker24h.volume) : "0"} BTC
                </p>
                <p className="text-xs text-muted-foreground">
                  ~{ticker24h ? formatPrice(ticker24h.quoteVolume) : "$0"}
                </p>
              </>
            )}
          </CardContent>
        </Card>

        <Card className="bg-card border-border">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Volatilite 30j
            </CardTitle>
            <Activity className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            {loading ? (
              <Skeleton className="h-8 w-24" />
            ) : (
              <>
                <p className="text-2xl font-bold text-foreground">
                  {volatility.toFixed(2)}%
                </p>
                <p className="text-xs text-muted-foreground">Indicateur de risque</p>
              </>
            )}
          </CardContent>
        </Card>

        <Card className="bg-card border-border">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Resistance 7j
            </CardTitle>
            <TrendingUp className="h-4 w-4 text-[#22c55e]" />
          </CardHeader>
          <CardContent>
            {loading ? (
              <Skeleton className="h-8 w-32" />
            ) : (
              <>
                <p className="text-2xl font-bold text-[#22c55e]">
                  {formatPrice(resistance)}
                </p>
                <p className="text-xs text-muted-foreground">Objectif haut</p>
              </>
            )}
          </CardContent>
        </Card>

        <Card className="bg-card border-border">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Support 7j
            </CardTitle>
            <TrendingDown className="h-4 w-4 text-destructive" />
          </CardHeader>
          <CardContent>
            {loading ? (
              <Skeleton className="h-8 w-32" />
            ) : (
              <>
                <p className="text-2xl font-bold text-destructive">
                  {formatPrice(support)}
                </p>
                <p className="text-xs text-muted-foreground">Plancher de prix</p>
              </>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Graphique des prix */}
      <Card className="bg-card border-border">
        <CardHeader>
          <CardTitle className="text-foreground">Historique des prix</CardTitle>
          <CardDescription>
            Prix BTC/USDT sur les 100 dernieres periodes (intervalles de 12h)
          </CardDescription>
        </CardHeader>
        <CardContent>
          {loading ? (
            <Skeleton className="h-[400px] w-full" />
          ) : (
            <PriceChart data={klineData} />
          )}
        </CardContent>
      </Card>
    </div>
  )
}

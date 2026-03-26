"use client"

import { useState, useEffect } from "react"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Skeleton } from "@/components/ui/skeleton"
import { Badge } from "@/components/ui/badge"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  RefreshCw,
  Download,
  TrendingUp,
  TrendingDown,
  Calendar,
  BarChart3,
} from "lucide-react"
import { PriceChart, CandlestickChart } from "@/components/price-chart"
import { VolumeChart } from "@/components/volume-chart"
import { fetchKlines, formatPrice, formatVolume } from "@/lib/binance-api"
import { KlineData } from "@/lib/types"

const intervals = [
  { value: "1h", label: "1 Heure" },
  { value: "4h", label: "4 Heures" },
  { value: "12h", label: "12 Heures" },
  { value: "1d", label: "1 Jour" },
  { value: "1w", label: "1 Semaine" },
]

const limits = [
  { value: 50, label: "50 periodes" },
  { value: 100, label: "100 periodes" },
  { value: 200, label: "200 periodes" },
  { value: 500, label: "500 periodes" },
]

export default function HistoricalPage() {
  const [klineData, setKlineData] = useState<KlineData[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [interval, setInterval] = useState("12h")
  const [limit, setLimit] = useState(100)
  const [chartType, setChartType] = useState<"area" | "candle">("area")

  const fetchData = async () => {
    setLoading(true)
    setError(null)
    try {
      const klines = await fetchKlines("BTCUSDT", interval, limit)
      setKlineData(klines)
    } catch (err) {
      setError("Echec de la recuperation des donnees historiques")
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchData()
  }, [interval, limit])

  const downloadCSV = () => {
    const headers = ["Date", "Ouverture", "Plus haut", "Plus bas", "Cloture", "Volume"]
    const csvContent = [
      headers.join(","),
      ...klineData.map((k) =>
        [
          new Date(k.time).toISOString(),
          k.open,
          k.high,
          k.low,
          k.close,
          k.volume,
        ].join(",")
      ),
    ].join("\n")

    const blob = new Blob([csvContent], { type: "text/csv" })
    const url = window.URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = `btc-historique-${interval}-${new Date().toISOString().split("T")[0]}.csv`
    a.click()
    window.URL.revokeObjectURL(url)
  }

  // Calculer les statistiques
  const stats = klineData.length > 0
    ? {
        avgPrice: klineData.reduce((sum, k) => sum + k.close, 0) / klineData.length,
        maxPrice: Math.max(...klineData.map((k) => k.high)),
        minPrice: Math.min(...klineData.map((k) => k.low)),
        totalVolume: klineData.reduce((sum, k) => sum + k.volume, 0),
        avgVolume: klineData.reduce((sum, k) => sum + k.volume, 0) / klineData.length,
        priceChange: ((klineData[klineData.length - 1]?.close - klineData[0]?.close) / klineData[0]?.close) * 100,
      }
    : null

  return (
    <div className="space-y-6">
      {/* En-tete */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Donnees historiques</h1>
          <p className="text-muted-foreground">
            Explorez les donnees historiques de prix et de volume BTC/USDT
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Button onClick={downloadCSV} variant="outline" size="sm" disabled={loading || klineData.length === 0}>
            <Download className="mr-2 h-4 w-4" />
            Exporter CSV
          </Button>
          <Button onClick={fetchData} variant="outline" size="sm" disabled={loading}>
            <RefreshCw className={`mr-2 h-4 w-4 ${loading ? "animate-spin" : ""}`} />
            Actualiser
          </Button>
        </div>
      </div>

      {/* Filtres */}
      <Card className="bg-card border-border">
        <CardContent className="p-4">
          <div className="flex flex-wrap items-center gap-4">
            <div className="flex items-center gap-2">
              <Calendar className="h-4 w-4 text-muted-foreground" />
              <span className="text-sm text-muted-foreground">Intervalle :</span>
              <Select value={interval} onValueChange={setInterval}>
                <SelectTrigger className="w-[130px]">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {intervals.map((int) => (
                    <SelectItem key={int.value} value={int.value}>
                      {int.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="flex items-center gap-2">
              <BarChart3 className="h-4 w-4 text-muted-foreground" />
              <span className="text-sm text-muted-foreground">Points de donnees :</span>
              <Select value={limit.toString()} onValueChange={(v) => setLimit(parseInt(v))}>
                <SelectTrigger className="w-[140px]">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {limits.map((lim) => (
                    <SelectItem key={lim.value} value={lim.value.toString()}>
                      {lim.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-sm text-muted-foreground">Graphique :</span>
              <div className="flex rounded-lg border border-border overflow-hidden">
                <button
                  onClick={() => setChartType("area")}
                  className={`px-3 py-1 text-sm transition-colors ${
                    chartType === "area"
                      ? "bg-primary text-primary-foreground"
                      : "bg-secondary text-muted-foreground hover:text-foreground"
                  }`}
                >
                  Aire
                </button>
                <button
                  onClick={() => setChartType("candle")}
                  className={`px-3 py-1 text-sm transition-colors ${
                    chartType === "candle"
                      ? "bg-primary text-primary-foreground"
                      : "bg-secondary text-muted-foreground hover:text-foreground"
                  }`}
                >
                  OHLC
                </button>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Statistiques */}
      {stats && (
        <div className="grid gap-4 md:grid-cols-3 lg:grid-cols-6">
          <Card className="bg-card border-border">
            <CardContent className="p-4">
              <p className="text-xs text-muted-foreground">Prix moyen</p>
              <p className="text-xl font-bold text-foreground">{formatPrice(stats.avgPrice)}</p>
            </CardContent>
          </Card>
          <Card className="bg-card border-border">
            <CardContent className="p-4">
              <p className="text-xs text-muted-foreground">Prix le plus haut</p>
              <p className="text-xl font-bold text-[#22c55e]">{formatPrice(stats.maxPrice)}</p>
            </CardContent>
          </Card>
          <Card className="bg-card border-border">
            <CardContent className="p-4">
              <p className="text-xs text-muted-foreground">Prix le plus bas</p>
              <p className="text-xl font-bold text-destructive">{formatPrice(stats.minPrice)}</p>
            </CardContent>
          </Card>
          <Card className="bg-card border-border">
            <CardContent className="p-4">
              <p className="text-xs text-muted-foreground">Volume total</p>
              <p className="text-xl font-bold text-foreground">{formatVolume(stats.totalVolume)} BTC</p>
            </CardContent>
          </Card>
          <Card className="bg-card border-border">
            <CardContent className="p-4">
              <p className="text-xs text-muted-foreground">Volume moyen</p>
              <p className="text-xl font-bold text-foreground">{formatVolume(stats.avgVolume)} BTC</p>
            </CardContent>
          </Card>
          <Card className="bg-card border-border">
            <CardContent className="p-4">
              <p className="text-xs text-muted-foreground">Variation periode</p>
              <div className="flex items-center gap-1">
                {stats.priceChange >= 0 ? (
                  <TrendingUp className="h-4 w-4 text-[#22c55e]" />
                ) : (
                  <TrendingDown className="h-4 w-4 text-destructive" />
                )}
                <p className={`text-xl font-bold ${stats.priceChange >= 0 ? "text-[#22c55e]" : "text-destructive"}`}>
                  {stats.priceChange >= 0 ? "+" : ""}{stats.priceChange.toFixed(2)}%
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Graphique des prix */}
      <Card className="bg-card border-border">
        <CardHeader>
          <CardTitle className="text-foreground">Graphique des prix</CardTitle>
          <CardDescription>
            BTC/USDT {chartType === "area" ? "prix de cloture" : "OHLC"} sur {klineData.length} periodes
          </CardDescription>
        </CardHeader>
        <CardContent>
          {loading ? (
            <Skeleton className="h-[400px] w-full" />
          ) : chartType === "area" ? (
            <PriceChart data={klineData} />
          ) : (
            <CandlestickChart data={klineData} />
          )}
        </CardContent>
      </Card>

      {/* Graphique du volume */}
      <Card className="bg-card border-border">
        <CardHeader>
          <CardTitle className="text-foreground">Analyse du volume</CardTitle>
          <CardDescription>Volume d'echange au fil du temps</CardDescription>
        </CardHeader>
        <CardContent>
          {loading ? (
            <Skeleton className="h-[250px] w-full" />
          ) : (
            <VolumeChart data={klineData} />
          )}
        </CardContent>
      </Card>

      {/* Tableau de donnees */}
      <Card className="bg-card border-border">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="text-foreground">Donnees brutes</CardTitle>
              <CardDescription>Tableau detaille des donnees OHLCV</CardDescription>
            </div>
            <Badge variant="outline" className="text-muted-foreground">
              {klineData.length} enregistrements
            </Badge>
          </div>
        </CardHeader>
        <CardContent>
          <div className="rounded-lg border border-border overflow-hidden">
            <div className="max-h-[400px] overflow-auto">
              <Table>
                <TableHeader className="sticky top-0 bg-secondary">
                  <TableRow>
                    <TableHead className="text-muted-foreground">Date</TableHead>
                    <TableHead className="text-right text-muted-foreground">Ouverture</TableHead>
                    <TableHead className="text-right text-muted-foreground">Plus haut</TableHead>
                    <TableHead className="text-right text-muted-foreground">Plus bas</TableHead>
                    <TableHead className="text-right text-muted-foreground">Cloture</TableHead>
                    <TableHead className="text-right text-muted-foreground">Volume</TableHead>
                    <TableHead className="text-right text-muted-foreground">Variation</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {loading ? (
                    Array.from({ length: 10 }).map((_, i) => (
                      <TableRow key={i}>
                        {Array.from({ length: 7 }).map((_, j) => (
                          <TableCell key={j}>
                            <Skeleton className="h-4 w-full" />
                          </TableCell>
                        ))}
                      </TableRow>
                    ))
                  ) : (
                    klineData
                      .slice()
                      .reverse()
                      .map((k, i) => {
                        const change = ((k.close - k.open) / k.open) * 100
                        return (
                          <TableRow key={i} className="hover:bg-secondary/50">
                            <TableCell className="text-foreground font-mono text-sm">
                              {new Date(k.time).toLocaleString("fr-FR", {
                                month: "short",
                                day: "numeric",
                                hour: "2-digit",
                                minute: "2-digit",
                              })}
                            </TableCell>
                            <TableCell className="text-right text-foreground font-mono">
                              {formatPrice(k.open)}
                            </TableCell>
                            <TableCell className="text-right text-[#22c55e] font-mono">
                              {formatPrice(k.high)}
                            </TableCell>
                            <TableCell className="text-right text-destructive font-mono">
                              {formatPrice(k.low)}
                            </TableCell>
                            <TableCell className="text-right text-foreground font-mono font-semibold">
                              {formatPrice(k.close)}
                            </TableCell>
                            <TableCell className="text-right text-muted-foreground font-mono">
                              {formatVolume(k.volume)}
                            </TableCell>
                            <TableCell className={`text-right font-mono ${change >= 0 ? "text-[#22c55e]" : "text-destructive"}`}>
                              {change >= 0 ? "+" : ""}{change.toFixed(2)}%
                            </TableCell>
                          </TableRow>
                        )
                      })
                  )}
                </TableBody>
              </Table>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

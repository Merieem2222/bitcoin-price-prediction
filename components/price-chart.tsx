"use client"

import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts"
import { KlineData } from "@/lib/types"
import { formatPrice } from "@/lib/binance-api"

interface PriceChartProps {
  data: KlineData[]
  height?: number
}

export function PriceChart({ data, height = 400 }: PriceChartProps) {
  const chartData = data.map((item) => ({
    time: new Date(item.time).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
    }),
    close: item.close,
    high: item.high,
    low: item.low,
    volume: item.volume,
  }))

  const minPrice = Math.min(...data.map((d) => d.low)) * 0.995
  const maxPrice = Math.max(...data.map((d) => d.high)) * 1.005

  return (
    <ResponsiveContainer width="100%" height={height}>
      <AreaChart
        data={chartData}
        margin={{ top: 10, right: 10, left: 0, bottom: 0 }}
      >
        <defs>
          <linearGradient id="colorPrice" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3} />
            <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
          </linearGradient>
        </defs>
        <CartesianGrid
          strokeDasharray="3 3"
          stroke="#1e293b"
          vertical={false}
        />
        <XAxis
          dataKey="time"
          axisLine={false}
          tickLine={false}
          tick={{ fill: "#94a3b8", fontSize: 12 }}
          dy={10}
        />
        <YAxis
          domain={[minPrice, maxPrice]}
          axisLine={false}
          tickLine={false}
          tick={{ fill: "#94a3b8", fontSize: 12 }}
          tickFormatter={(value) => `$${(value / 1000).toFixed(0)}K`}
          dx={-10}
        />
        <Tooltip
          contentStyle={{
            backgroundColor: "#111827",
            border: "1px solid #1e293b",
            borderRadius: "8px",
            color: "#e2e8f0",
          }}
          labelStyle={{ color: "#94a3b8" }}
          formatter={(value: number) => [formatPrice(value), "Price"]}
        />
        <Area
          type="monotone"
          dataKey="close"
          stroke="#3b82f6"
          strokeWidth={2}
          fillOpacity={1}
          fill="url(#colorPrice)"
        />
      </AreaChart>
    </ResponsiveContainer>
  )
}

interface CandlestickChartProps {
  data: KlineData[]
  height?: number
}

export function CandlestickChart({ data, height = 400 }: CandlestickChartProps) {
  const chartData = data.map((item) => ({
    time: new Date(item.time).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
    }),
    open: item.open,
    close: item.close,
    high: item.high,
    low: item.low,
    volume: item.volume,
    bullish: item.close > item.open,
  }))

  return (
    <ResponsiveContainer width="100%" height={height}>
      <AreaChart
        data={chartData}
        margin={{ top: 10, right: 10, left: 0, bottom: 0 }}
      >
        <defs>
          <linearGradient id="colorBullish" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor="#22c55e" stopOpacity={0.3} />
            <stop offset="95%" stopColor="#22c55e" stopOpacity={0} />
          </linearGradient>
          <linearGradient id="colorBearish" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor="#ef4444" stopOpacity={0.3} />
            <stop offset="95%" stopColor="#ef4444" stopOpacity={0} />
          </linearGradient>
        </defs>
        <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
        <XAxis
          dataKey="time"
          axisLine={false}
          tickLine={false}
          tick={{ fill: "#94a3b8", fontSize: 12 }}
          dy={10}
        />
        <YAxis
          axisLine={false}
          tickLine={false}
          tick={{ fill: "#94a3b8", fontSize: 12 }}
          tickFormatter={(value) => `$${(value / 1000).toFixed(0)}K`}
          dx={-10}
        />
        <Tooltip
          contentStyle={{
            backgroundColor: "#111827",
            border: "1px solid #1e293b",
            borderRadius: "8px",
            color: "#e2e8f0",
          }}
          labelStyle={{ color: "#94a3b8" }}
          formatter={(value: number, name: string) => [
            formatPrice(value),
            name.charAt(0).toUpperCase() + name.slice(1),
          ]}
        />
        <Area
          type="monotone"
          dataKey="high"
          stroke="#22c55e"
          strokeWidth={1}
          fillOpacity={0.1}
          fill="url(#colorBullish)"
        />
        <Area
          type="monotone"
          dataKey="close"
          stroke="#3b82f6"
          strokeWidth={2}
          fillOpacity={0}
        />
        <Area
          type="monotone"
          dataKey="low"
          stroke="#ef4444"
          strokeWidth={1}
          fillOpacity={0.1}
          fill="url(#colorBearish)"
        />
      </AreaChart>
    </ResponsiveContainer>
  )
}

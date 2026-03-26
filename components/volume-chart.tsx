"use client"

import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts"
import { KlineData } from "@/lib/types"
import { formatVolume } from "@/lib/binance-api"

interface VolumeChartProps {
  data: KlineData[]
  height?: number
}

export function VolumeChart({ data, height = 250 }: VolumeChartProps) {
  const chartData = data.map((item) => ({
    time: new Date(item.time).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
    }),
    volume: item.volume,
    bullish: item.close > item.open,
  }))

  return (
    <ResponsiveContainer width="100%" height={height}>
      <BarChart
        data={chartData}
        margin={{ top: 10, right: 10, left: 0, bottom: 0 }}
      >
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
          axisLine={false}
          tickLine={false}
          tick={{ fill: "#94a3b8", fontSize: 12 }}
          tickFormatter={(value) => formatVolume(value)}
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
          formatter={(value: number) => [`${formatVolume(value)} BTC`, "Volume"]}
        />
        <Bar
          dataKey="volume"
          fill="#3b82f6"
          radius={[4, 4, 0, 0]}
          fillOpacity={0.8}
        />
      </BarChart>
    </ResponsiveContainer>
  )
}

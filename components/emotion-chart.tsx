"use client"

import { Bar, BarChart, ResponsiveContainer, XAxis, YAxis, Tooltip } from "recharts"

interface EmotionChartProps {
  data: { emotion: string; value: number }[]
}

const CustomYAxisTick = ({ x, y, payload }: any) => {
  return (
    <g transform={`translate(${x},${y})`}>
      <text x={0} y={0} dy={4} textAnchor="end" className="fill-foreground text-sm">
        {payload.value}
      </text>
    </g>
  )
}

export function EmotionChart({ data }: EmotionChartProps) {
  const sortedData = [...data].sort((a, b) => b.value - a.value)

  const emotionColors: Record<string, string> = {
    Joy: "hsl(45, 93%, 47%)",
    Sadness: "hsl(217, 91%, 60%)",
    Anger: "hsl(0, 84%, 60%)",
    Fear: "hsl(271, 76%, 53%)",
    Love: "hsl(330, 81%, 60%)",
    Surprise: "hsl(24, 95%, 53%)",
  }

  return (
    <ResponsiveContainer width="100%" height={300}>
      <BarChart data={sortedData} layout="vertical" margin={{ left: 0, right: 20 }}>
        <XAxis type="number" domain={[0, 100]} hide />
        <YAxis type="category" dataKey="emotion" width={80} tick={<CustomYAxisTick />} />
        <Tooltip
          content={({ active, payload }) => {
            if (active && payload && payload.length) {
              return (
                <div className="rounded-lg border bg-card p-2 shadow-sm">
                  <div className="flex flex-col gap-1">
                    <span className="text-xs font-medium">{payload[0].payload.emotion}</span>
                    <span className="text-xs text-muted-foreground">{payload[0].value?.toFixed(1)}%</span>
                  </div>
                </div>
              )
            }
            return null
          }}
        />
        <Bar dataKey="value" radius={[0, 4, 4, 0]} fill="hsl(var(--primary))" className="transition-all" />
      </BarChart>
    </ResponsiveContainer>
  )
}

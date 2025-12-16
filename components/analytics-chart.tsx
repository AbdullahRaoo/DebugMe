"use client"

import { Area, AreaChart, CartesianGrid, XAxis, YAxis } from "recharts"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"

const chartData = [
  { date: "Mon", score: 72 },
  { date: "Tue", score: 78 },
  { date: "Wed", score: 85 },
  { date: "Thu", score: 81 },
  { date: "Fri", score: 88 },
  { date: "Sat", score: 92 },
  { date: "Sun", score: 87 },
]

const chartConfig = {
  score: {
    label: "Performance Score",
    color: "hsl(263 70% 58%)",
  },
}

export function AnalyticsChart() {
  return (
    <Card className="bg-card border-border">
      <CardHeader>
        <CardTitle className="text-foreground">Performance Trends</CardTitle>
        <CardDescription>Your interview scores over the last 7 days</CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig} className="h-[300px] w-full">
          <AreaChart data={chartData}>
            <defs>
              <linearGradient id="fillScore" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="hsl(263 70% 58%)" stopOpacity={0.4} />
                <stop offset="95%" stopColor="hsl(263 70% 58%)" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="hsl(217 33% 20%)" />
            <XAxis dataKey="date" tickLine={false} axisLine={false} tickMargin={8} stroke="hsl(215 20% 55%)" />
            <YAxis tickLine={false} axisLine={false} tickMargin={8} stroke="hsl(215 20% 55%)" />
            <ChartTooltip content={<ChartTooltipContent />} />
            <Area type="monotone" dataKey="score" stroke="hsl(263 70% 58%)" strokeWidth={2} fill="url(#fillScore)" />
          </AreaChart>
        </ChartContainer>
      </CardContent>
    </Card>
  )
}

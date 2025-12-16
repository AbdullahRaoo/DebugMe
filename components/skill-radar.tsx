"use client"

import { PolarAngleAxis, PolarGrid, Radar, RadarChart } from "recharts"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"

const chartData = [
  { skill: "Algorithms", score: 85 },
  { skill: "System Design", score: 78 },
  { skill: "Data Structures", score: 92 },
  { skill: "Soft Skills", score: 88 },
  { skill: "Problem Solving", score: 90 },
  { skill: "Communication", score: 86 },
]

const chartConfig = {
  score: {
    label: "Skill Level",
    color: "hsl(174 72% 50%)",
  },
}

export function SkillRadar() {
  return (
    <Card className="bg-card border-border h-full">
      <CardHeader>
        <CardTitle className="text-foreground">Skill Assessment</CardTitle>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig} className="h-[300px] w-full">
          <RadarChart data={chartData}>
            <PolarGrid stroke="hsl(217 33% 20%)" />
            <PolarAngleAxis dataKey="skill" tick={{ fill: "hsl(215 20% 55%)", fontSize: 12 }} />
            <ChartTooltip content={<ChartTooltipContent />} />
            <Radar dataKey="score" stroke="hsl(174 72% 50%)" fill="hsl(174 72% 50%)" fillOpacity={0.5} />
          </RadarChart>
        </ChartContainer>
      </CardContent>
    </Card>
  )
}

"use client"

import { Bar, BarChart, CartesianGrid, XAxis } from "recharts"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { ChartContainer, ChartTooltip, ChartTooltipContent, ChartLegend, ChartLegendContent } from "@/components/ui/chart"
import { billableHoursData } from "@/lib/data"
import type { ChartConfig } from "@/components/ui/chart"

const chartConfig = {
  billable: {
    label: "Billable",
    color: "hsl(var(--primary))",
  },
  nonBillable: {
    label: "Non-Billable",
    color: "hsl(var(--accent))",
  },
} satisfies ChartConfig

export function BillableHoursChart() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Billable Hours Overview</CardTitle>
        <CardDescription>Billable vs. Non-Billable hours for the last 6 months.</CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig} className="min-h-[300px] w-full">
          <BarChart accessibilityLayer data={billableHoursData}>
            <CartesianGrid vertical={false} />
            <XAxis
              dataKey="date"
              tickLine={false}
              tickMargin={10}
              axisLine={false}
              stroke="hsl(var(--muted-foreground))"
            />
            <ChartTooltip
              cursor={false}
              content={<ChartTooltipContent indicator="dot" />}
            />
            <ChartLegend content={<ChartLegendContent />} />
            <Bar dataKey="billable" fill="var(--color-billable)" radius={4} />
            <Bar dataKey="nonBillable" fill="var(--color-nonBillable)" radius={4} />
          </BarChart>
        </ChartContainer>
      </CardContent>
    </Card>
  )
}

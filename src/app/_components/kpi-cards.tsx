import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { kpis } from "@/lib/data";
import { cn } from "@/lib/utils";
import { ArrowUp, ArrowDown, TrendingUp, DollarSign, BarChart, Zap } from 'lucide-react';

const iconMap: Record<string, React.ReactNode> = {
    "Total Billed Hours": <TrendingUp className="h-4 w-4 text-muted-foreground" />,
    "Total Revenue": <DollarSign className="h-4 w-4 text-muted-foreground" />,
    "Client Profitability": <BarChart className="h-4 w-4 text-muted-foreground" />,
    "Billable Efficiency": <Zap className="h-4 w-4 text-muted-foreground" />
}

export function KpiCards() {
  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      {kpis.map((kpi) => (
        <Card key={kpi.label}>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">{kpi.label}</CardTitle>
            {iconMap[kpi.label]}
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{kpi.value}</div>
            <div className="flex items-center text-xs text-muted-foreground">
              <span className={cn("flex items-center gap-1", kpi.changeType === 'increase' ? 'text-green-600' : 'text-red-500')}>
                {kpi.changeType === 'increase' ? <ArrowUp className="h-3 w-3" /> : <ArrowDown className="h-3 w-3" />}
                {kpi.change}
              </span>
              <span className="ml-1">{kpi.description}</span>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}

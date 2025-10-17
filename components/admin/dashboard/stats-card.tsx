import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { type LucideIcon, TrendingUp, TrendingDown } from "lucide-react"
import { cn } from "@/lib/utils"

interface StatsCardProps {
  title: string
  value: string
  change: string
  icon: LucideIcon
  trend: "up" | "down"
}

export function StatsCard({ title, value, change, icon: Icon, trend }: StatsCardProps) {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <CardTitle className="text-sm font-medium text-muted-foreground">{title}</CardTitle>
        <Icon className="h-4 w-4 text-muted-foreground" />
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold text-balance">{value}</div>
        <div className="mt-1 flex items-center gap-1 text-xs flex-wrap">
          {trend === "up" ? (
            <TrendingUp className="h-3 w-3 text-green-600 dark:text-green-500" />
          ) : (
            <TrendingDown className="h-3 w-3 text-red-600 dark:text-red-500" />
          )}
          <span
            className={cn(
              "font-medium",
              trend === "up" ? "text-green-600 dark:text-green-500" : "text-red-600 dark:text-red-500",
            )}
          >
            {change}
          </span>
          <span className="text-muted-foreground">from last month</span>
        </div>
      </CardContent>
    </Card>
  )
}

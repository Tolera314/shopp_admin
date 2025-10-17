import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { DollarSign, TrendingUp, ShoppingCart, Users } from "lucide-react"

export function SalesStats() {
  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      <Card>
        <CardHeader className="flex flex-row items-center justify-between pb-2">
          <CardTitle className="text-sm font-medium text-muted-foreground">Total Revenue</CardTitle>
          <DollarSign className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">$245,231</div>
          <div className="mt-1 flex items-center gap-1 text-xs">
            <TrendingUp className="h-3 w-3 text-green-600" />
            <span className="font-medium text-green-600">+23%</span>
            <span className="text-muted-foreground">from last month</span>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between pb-2">
          <CardTitle className="text-sm font-medium text-muted-foreground">Total Orders</CardTitle>
          <ShoppingCart className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">1,234</div>
          <div className="mt-1 flex items-center gap-1 text-xs">
            <TrendingUp className="h-3 w-3 text-green-600" />
            <span className="font-medium text-green-600">+12%</span>
            <span className="text-muted-foreground">from last month</span>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between pb-2">
          <CardTitle className="text-sm font-medium text-muted-foreground">Average Order Value</CardTitle>
          <DollarSign className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">$198.75</div>
          <div className="mt-1 flex items-center gap-1 text-xs">
            <TrendingUp className="h-3 w-3 text-green-600" />
            <span className="font-medium text-green-600">+8%</span>
            <span className="text-muted-foreground">from last month</span>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between pb-2">
          <CardTitle className="text-sm font-medium text-muted-foreground">Active Customers</CardTitle>
          <Users className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">892</div>
          <div className="mt-1 flex items-center gap-1 text-xs">
            <TrendingUp className="h-3 w-3 text-green-600" />
            <span className="font-medium text-green-600">+15%</span>
            <span className="text-muted-foreground">from last month</span>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

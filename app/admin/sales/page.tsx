import { SalesChart } from "@/components/admin/sales/sales-chart"
import { SalesStats } from "@/components/admin/sales/sales-stats"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { SalesTable } from "@/components/admin/sales/sales-table"

export default function SalesPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Sales Analytics</h1>
          <p className="text-muted-foreground">Track sales performance and revenue metrics</p>
        </div>
      </div>

      <SalesStats />

      <div className="grid gap-6 lg:grid-cols-2">
        <SalesChart />
        <SalesChart title="Sales by Category" type="category" />
      </div>

      <Tabs defaultValue="overview" className="space-y-4">
        <TabsList>
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="by-product">By Product</TabsTrigger>
          <TabsTrigger value="by-influencer">By Influencer</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-4">
          <SalesTable type="overview" />
        </TabsContent>

        <TabsContent value="by-product" className="space-y-4">
          <SalesTable type="product" />
        </TabsContent>

        <TabsContent value="by-influencer" className="space-y-4">
          <SalesTable type="influencer" />
        </TabsContent>
      </Tabs>
    </div>
  )
}

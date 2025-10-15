import { StatsCard } from "@/components/admin/dashboard/stats-card"
import { RecentActivity } from "@/components/admin/dashboard/recent-activity"
import { SalesChart } from "@/components/admin/sales/sales-chart"
import { Package, Users, FileText, DollarSign } from "lucide-react"

export default function AdminDashboard() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-balance">Dashboard</h1>
        <p className="text-muted-foreground text-sm sm:text-base">Welcome back! Here's what's happening today.</p>
      </div>

      {/* Stats Grid */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatsCard title="Total Products" value="1,234" change="+12%" icon={Package} trend="up" />
        <StatsCard title="Active Influencers" value="89" change="+5%" icon={Users} trend="up" />
        <StatsCard title="Pending Requests" value="23" change="-8%" icon={FileText} trend="down" />
        <StatsCard title="Total Sales" value="$45,231" change="+23%" icon={DollarSign} trend="up" />
      </div>

      {/* Charts and Activity */}
      <div className="grid gap-6 lg:grid-cols-7">
        <div className="lg:col-span-4">
          <SalesChart />
        </div>
        <div className="lg:col-span-3">
          <RecentActivity />
        </div>
      </div>
    </div>
  )
}

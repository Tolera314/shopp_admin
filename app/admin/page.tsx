import { StatsCard } from "@/components/admin/dashboard/stats-card"
import { RecentActivity } from "@/components/admin/dashboard/recent-activity"
import { SalesChart } from "@/components/admin/sales/sales-chart"
import { Package, Users, FileText, DollarSign } from "lucide-react"
import { Suspense } from "react"
import { HeroSection } from "@/components/admin/dashboard/hero-section"

function StatsSkeleton() {
  return <div className="h-[120px] w-full animate-pulse bg-muted/20 rounded-lg" />
}

function ActivitySkeleton() {
  return <div className="h-[400px] w-full animate-pulse bg-muted/20 rounded-lg" />
}

export default function AdminDashboard() {
  return (
    <div>
      <HeroSection />

      <div className="px-4 sm:px-6 lg:px-8 py-8">
        <div className="space-y-6">
          {/* Creative section divider */}
          <div className="flex items-center gap-3 mb-8">
            <div className="h-1 w-12 bg-gradient-to-r from-vibrant-orange to-dark-orange rounded-full"></div>
            <h2 className="text-lg font-semibold text-foreground">Real-time Metrics</h2>
          </div>

          {/* Stats Grid - Wrapped in Suspense for progressive loading */}
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <Suspense fallback={<StatsSkeleton />}>
              <StatsCard title="Total Products" value="1,234" change="+12%" icon={Package} trend="up" />
            </Suspense>
            <Suspense fallback={<StatsSkeleton />}>
              <StatsCard title="Active Influencers" value="89" change="+5%" icon={Users} trend="up" />
            </Suspense>
            <Suspense fallback={<StatsSkeleton />}>
              <StatsCard title="Pending Requests" value="23" change="-8%" icon={FileText} trend="down" />
            </Suspense>
            <Suspense fallback={<StatsSkeleton />}>
              <StatsCard title="Total Sales" value="$45,231" change="+23%" icon={DollarSign} trend="up" />
            </Suspense>
          </div>

          {/* Charts and Activity - Lazy load non-critical content */}
          <div className="grid gap-6 lg:grid-cols-7">
            <div className="lg:col-span-4">
              <SalesChart />
            </div>
            <div className="lg:col-span-3">
              <Suspense fallback={<ActivitySkeleton />}>
                <RecentActivity />
              </Suspense>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

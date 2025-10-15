import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

const activities = [
  {
    id: 1,
    type: "request",
    message: "New product request from @fashionista",
    time: "2 minutes ago",
    status: "pending",
  },
  {
    id: 2,
    type: "sale",
    message: "Product sold: Premium Leather Bag",
    time: "15 minutes ago",
    status: "success",
  },
  {
    id: 3,
    type: "influencer",
    message: "New influencer signup: @styleicon",
    time: "1 hour ago",
    status: "info",
  },
  {
    id: 4,
    type: "product",
    message: "Product updated: Designer Sunglasses",
    time: "2 hours ago",
    status: "info",
  },
  {
    id: 5,
    type: "request",
    message: "Request approved for @trendsetters",
    time: "3 hours ago",
    status: "success",
  },
]

export function RecentActivity() {
  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle>Recent Activity</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {activities.map((activity) => (
            <div key={activity.id} className="flex items-start gap-3">
              <div className="mt-1 h-2 w-2 rounded-full bg-primary" />
              <div className="flex-1 space-y-1">
                <p className="text-sm font-medium leading-none">{activity.message}</p>
                <p className="text-xs text-muted-foreground">{activity.time}</p>
              </div>
              <Badge
                variant={
                  activity.status === "success" ? "default" : activity.status === "pending" ? "secondary" : "outline"
                }
                className="text-xs"
              >
                {activity.status}
              </Badge>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}

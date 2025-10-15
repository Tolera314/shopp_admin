import { InfluencerStats } from "@/components/admin/influencers/influencer-stats"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ArrowLeft, Mail, Instagram, Twitter, ExternalLink } from "lucide-react"
import Link from "next/link"
import Image from "next/image"
import { SuspendDialog } from "@/components/admin/influencers/suspend-dialog"

// Mock data - will be replaced with real API data
const influencer = {
  id: "1",
  name: "Sarah Johnson",
  username: "@fashionista",
  email: "sarah@example.com",
  status: "active",
  avatar: "/placeholder.svg?height=100&width=100",
  joinedDate: "Jan 15, 2024",
  totalSales: 45231,
  productsRequested: 23,
  productsApproved: 18,
  socialMedia: {
    instagram: "fashionista",
    twitter: "fashionista",
  },
  shops: [
    { id: "1", name: "Summer Collection", products: 12, sales: 15420 },
    { id: "2", name: "Winter Essentials", products: 8, sales: 12340 },
  ],
}

export default function InfluencerDetailPage({ params }: { params: { id: string } }) {
  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Link href="/admin/influencers">
          <Button variant="ghost" size="icon">
            <ArrowLeft className="h-4 w-4" />
          </Button>
        </Link>
        <div className="flex-1">
          <h1 className="text-3xl font-bold tracking-tight">Influencer Details</h1>
          <p className="text-muted-foreground">View and manage influencer information</p>
        </div>
        <SuspendDialog influencerId={params.id} currentStatus={influencer.status} />
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-1">
          <CardHeader>
            <CardTitle>Profile</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex flex-col items-center text-center">
              <Image
                src={influencer.avatar || "/placeholder.svg"}
                alt={influencer.name}
                width={100}
                height={100}
                className="rounded-full"
              />
              <h3 className="mt-4 text-xl font-semibold">{influencer.name}</h3>
              <p className="text-sm text-muted-foreground">{influencer.username}</p>
              <Badge className="mt-2" variant={influencer.status === "active" ? "default" : "secondary"}>
                {influencer.status}
              </Badge>
            </div>

            <div className="space-y-3 border-t border-border pt-4">
              <div className="flex items-center gap-2 text-sm">
                <Mail className="h-4 w-4 text-muted-foreground" />
                <span>{influencer.email}</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <Instagram className="h-4 w-4 text-muted-foreground" />
                <span>@{influencer.socialMedia.instagram}</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <Twitter className="h-4 w-4 text-muted-foreground" />
                <span>@{influencer.socialMedia.twitter}</span>
              </div>
            </div>

            <div className="border-t border-border pt-4">
              <p className="text-xs text-muted-foreground">Joined {influencer.joinedDate}</p>
            </div>
          </CardContent>
        </Card>

        <div className="lg:col-span-2 space-y-6">
          <InfluencerStats
            totalSales={influencer.totalSales}
            productsRequested={influencer.productsRequested}
            productsApproved={influencer.productsApproved}
          />

          <Card>
            <CardHeader>
              <CardTitle>Shops</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {influencer.shops.map((shop) => (
                  <div key={shop.id} className="flex items-center justify-between rounded-lg border border-border p-4">
                    <div>
                      <h4 className="font-semibold">{shop.name}</h4>
                      <p className="text-sm text-muted-foreground">
                        {shop.products} products • ${shop.sales.toLocaleString()} in sales
                      </p>
                    </div>
                    <Button variant="ghost" size="icon">
                      <ExternalLink className="h-4 w-4" />
                    </Button>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}

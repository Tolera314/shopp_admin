import { InfluencerTable } from "@/components/admin/influencers/influencer-table"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

export default function InfluencersPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Influencers</h1>
          <p className="text-muted-foreground">Manage all influencers and their shops</p>
        </div>
      </div>

      <Tabs defaultValue="all" className="space-y-4">
        <TabsList>
          <TabsTrigger value="all">All Influencers</TabsTrigger>
          <TabsTrigger value="active">Active</TabsTrigger>
          <TabsTrigger value="suspended">Suspended</TabsTrigger>
        </TabsList>

        <TabsContent value="all" className="space-y-4">
          <InfluencerTable filter="all" />
        </TabsContent>

        <TabsContent value="active" className="space-y-4">
          <InfluencerTable filter="active" />
        </TabsContent>

        <TabsContent value="suspended" className="space-y-4">
          <InfluencerTable filter="suspended" />
        </TabsContent>
      </Tabs>
    </div>
  )
}

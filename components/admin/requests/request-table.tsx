"use client"

import { useState } from "react"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Search } from "lucide-react"
import Image from "next/image"
import { ApproveDialog } from "@/components/admin/requests/approve-dialog"
import { RejectDialog } from "@/components/admin/requests/reject-dialog"

// Mock data - will be replaced with real API data
const requests = [
  {
    id: "1",
    influencer: {
      name: "Sarah Johnson",
      username: "@fashionista",
      avatar: "/placeholder.svg?height=40&width=40",
    },
    product: {
      name: "Premium Leather Bag",
      image: "/brown-leather-messenger-bag.png",
      price: 299.99,
    },
    requestDate: "2024-01-20",
    status: "pending",
    message: "This would be perfect for my spring collection campaign",
  },
  {
    id: "2",
    influencer: {
      name: "Mike Chen",
      username: "@techguru",
      avatar: "/placeholder.svg?height=40&width=40",
    },
    product: {
      name: "Wireless Headphones",
      image: "/diverse-people-listening-headphones.png",
      price: 149.99,
    },
    requestDate: "2024-01-19",
    status: "pending",
    message: "Great fit for my tech review audience",
  },
  {
    id: "3",
    influencer: {
      name: "Emma Davis",
      username: "@styleicon",
      avatar: "/placeholder.svg?height=40&width=40",
    },
    product: {
      name: "Designer Sunglasses",
      image: "/stylish-sunglasses.png",
      price: 199.99,
    },
    requestDate: "2024-01-18",
    status: "approved",
    message: "Perfect for summer content",
  },
  {
    id: "4",
    influencer: {
      name: "Alex Rodriguez",
      username: "@trendsetters",
      avatar: "/placeholder.svg?height=40&width=40",
    },
    product: {
      name: "Smart Watch",
      image: "/modern-smartwatch.png",
      price: 399.99,
    },
    requestDate: "2024-01-17",
    status: "rejected",
    message: "Would love to feature this in my fitness content",
  },
  {
    id: "5",
    influencer: {
      name: "Sarah Johnson",
      username: "@fashionista",
      avatar: "/placeholder.svg?height=40&width=40",
    },
    product: {
      name: "Organic Cotton T-Shirt",
      image: "/plain-white-tshirt.png",
      price: 39.99,
    },
    requestDate: "2024-01-16",
    status: "pending",
    message: "Sustainable fashion is trending right now",
  },
]

interface RequestTableProps {
  filter: "all" | "pending" | "approved" | "rejected"
}

export function RequestTable({ filter }: RequestTableProps) {
  const [searchQuery, setSearchQuery] = useState("")

  const filteredRequests = requests
    .filter((request) => {
      if (filter === "all") return true
      return request.status === filter
    })
    .filter((request) => request.influencer.name.toLowerCase().includes(searchQuery.toLowerCase()))

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search requests..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-9"
          />
        </div>
      </div>

      <div className="rounded-lg border border-border bg-card">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Influencer</TableHead>
              <TableHead>Product</TableHead>
              <TableHead>Price</TableHead>
              <TableHead>Request Date</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="w-[200px]">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredRequests.map((request) => (
              <TableRow key={request.id}>
                <TableCell>
                  <div className="flex items-center gap-3">
                    <Image
                      src={request.influencer.avatar || "/placeholder.svg"}
                      alt={request.influencer.name}
                      width={40}
                      height={40}
                      className="rounded-full"
                    />
                    <div>
                      <p className="font-medium">{request.influencer.name}</p>
                      <p className="text-xs text-muted-foreground">{request.influencer.username}</p>
                    </div>
                  </div>
                </TableCell>
                <TableCell>
                  <div className="flex items-center gap-3">
                    <Image
                      src={request.product.image || "/placeholder.svg"}
                      alt={request.product.name}
                      width={40}
                      height={40}
                      className="rounded-md object-cover"
                    />
                    <span className="font-medium">{request.product.name}</span>
                  </div>
                </TableCell>
                <TableCell>${request.product.price.toFixed(2)}</TableCell>
                <TableCell>{new Date(request.requestDate).toLocaleDateString()}</TableCell>
                <TableCell>
                  <Badge
                    variant={
                      request.status === "approved"
                        ? "default"
                        : request.status === "pending"
                          ? "secondary"
                          : "destructive"
                    }
                  >
                    {request.status}
                  </Badge>
                </TableCell>
                <TableCell>
                  {request.status === "pending" && (
                    <div className="flex gap-2">
                      <ApproveDialog requestId={request.id} influencerName={request.influencer.name} />
                      <RejectDialog requestId={request.id} influencerName={request.influencer.name} />
                    </div>
                  )}
                  {request.status !== "pending" && (
                    <span className="text-sm text-muted-foreground">No actions available</span>
                  )}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  )
}

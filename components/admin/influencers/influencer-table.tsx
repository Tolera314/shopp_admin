"use client"

import { useState } from "react"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { MoreHorizontal, Eye, Ban, Search } from "lucide-react"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import Link from "next/link"
import Image from "next/image"

// Mock data - will be replaced with real API data
const influencers = [
  {
    id: "1",
    name: "Sarah Johnson",
    username: "@fashionista",
    email: "sarah@example.com",
    status: "active",
    totalSales: 45231,
    products: 23,
    avatar: "/placeholder.svg?height=40&width=40",
  },
  {
    id: "2",
    name: "Mike Chen",
    username: "@techguru",
    email: "mike@example.com",
    status: "active",
    totalSales: 32450,
    products: 18,
    avatar: "/placeholder.svg?height=40&width=40",
  },
  {
    id: "3",
    name: "Emma Davis",
    username: "@styleicon",
    email: "emma@example.com",
    status: "suspended",
    totalSales: 28900,
    products: 15,
    avatar: "/placeholder.svg?height=40&width=40",
  },
  {
    id: "4",
    name: "Alex Rodriguez",
    username: "@trendsetters",
    email: "alex@example.com",
    status: "active",
    totalSales: 51200,
    products: 31,
    avatar: "/placeholder.svg?height=40&width=40",
  },
]

interface InfluencerTableProps {
  filter: "all" | "active" | "suspended"
}

export function InfluencerTable({ filter }: InfluencerTableProps) {
  const [searchQuery, setSearchQuery] = useState("")

  const filteredInfluencers = influencers
    .filter((influencer) => {
      if (filter === "all") return true
      return influencer.status === filter
    })
    .filter((influencer) => influencer.name.toLowerCase().includes(searchQuery.toLowerCase()))

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search influencers..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-9"
          />
        </div>
      </div>

      <div className="rounded-lg border border-border bg-card overflow-hidden">
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="min-w-[200px]">Influencer</TableHead>
                <TableHead className="min-w-[120px]">Username</TableHead>
                <TableHead className="min-w-[200px]">Email</TableHead>
                <TableHead className="min-w-[100px]">Products</TableHead>
                <TableHead className="min-w-[120px]">Total Sales</TableHead>
                <TableHead className="min-w-[100px]">Status</TableHead>
                <TableHead className="w-[70px]"></TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredInfluencers.map((influencer) => (
                <TableRow key={influencer.id}>
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <Image
                        src={influencer.avatar || "/placeholder.svg"}
                        alt={influencer.name}
                        width={40}
                        height={40}
                        className="rounded-full flex-shrink-0"
                      />
                      <span className="font-medium whitespace-nowrap">{influencer.name}</span>
                    </div>
                  </TableCell>
                  <TableCell className="whitespace-nowrap">{influencer.username}</TableCell>
                  <TableCell className="whitespace-nowrap">{influencer.email}</TableCell>
                  <TableCell className="whitespace-nowrap">{influencer.products}</TableCell>
                  <TableCell className="whitespace-nowrap">${influencer.totalSales.toLocaleString()}</TableCell>
                  <TableCell>
                    <Badge
                      variant={influencer.status === "active" ? "default" : "secondary"}
                      className="whitespace-nowrap"
                    >
                      {influencer.status}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon">
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem asChild>
                          <Link href={`/admin/influencers/${influencer.id}`} className="flex items-center">
                            <Eye className="mr-2 h-4 w-4" />
                            View Details
                          </Link>
                        </DropdownMenuItem>
                        <DropdownMenuItem className="text-destructive">
                          <Ban className="mr-2 h-4 w-4" />
                          {influencer.status === "active" ? "Suspend" : "Activate"}
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </div>
    </div>
  )
}

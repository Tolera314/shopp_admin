"use client"

import { useState } from "react"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Input } from "@/components/ui/input"
import { Search } from "lucide-react"
import Image from "next/image"

// Mock data - will be replaced with real API data
const overviewData = [
  {
    id: "1",
    orderNumber: "ORD-001234",
    customer: "John Doe",
    product: "Premium Leather Bag",
    amount: 299.99,
    date: "2024-01-20",
    status: "completed",
  },
  {
    id: "2",
    orderNumber: "ORD-001235",
    customer: "Jane Smith",
    product: "Designer Sunglasses",
    amount: 199.99,
    date: "2024-01-20",
    status: "completed",
  },
  {
    id: "3",
    orderNumber: "ORD-001236",
    customer: "Bob Johnson",
    product: "Wireless Headphones",
    amount: 149.99,
    date: "2024-01-19",
    status: "completed",
  },
]

const productData = [
  {
    id: "1",
    name: "Premium Leather Bag",
    image: "/brown-leather-messenger-bag.png",
    unitsSold: 145,
    revenue: 43498.55,
    avgPrice: 299.99,
  },
  {
    id: "2",
    name: "Designer Sunglasses",
    image: "/stylish-sunglasses.png",
    unitsSold: 98,
    revenue: 19599.02,
    avgPrice: 199.99,
  },
  {
    id: "3",
    name: "Wireless Headphones",
    image: "/diverse-people-listening-headphones.png",
    unitsSold: 234,
    revenue: 35097.66,
    avgPrice: 149.99,
  },
  {
    id: "4",
    name: "Smart Watch",
    image: "/modern-smartwatch.png",
    unitsSold: 67,
    revenue: 26799.33,
    avgPrice: 399.99,
  },
]

const influencerData = [
  {
    id: "1",
    name: "Sarah Johnson",
    username: "@fashionista",
    avatar: "/placeholder.svg?height=40&width=40",
    totalSales: 45231,
    orders: 156,
    commission: 4523.1,
  },
  {
    id: "2",
    name: "Mike Chen",
    username: "@techguru",
    avatar: "/placeholder.svg?height=40&width=40",
    totalSales: 32450,
    orders: 98,
    commission: 3245.0,
  },
  {
    id: "3",
    name: "Alex Rodriguez",
    username: "@trendsetters",
    avatar: "/placeholder.svg?height=40&width=40",
    totalSales: 51200,
    orders: 187,
    commission: 5120.0,
  },
]

interface SalesTableProps {
  type: "overview" | "product" | "influencer"
}

export function SalesTable({ type }: SalesTableProps) {
  const [searchQuery, setSearchQuery] = useState("")

  const renderOverviewTable = () => {
    const filtered = overviewData.filter((item) => item.orderNumber.toLowerCase().includes(searchQuery.toLowerCase()))

    return (
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Order Number</TableHead>
            <TableHead>Customer</TableHead>
            <TableHead>Product</TableHead>
            <TableHead>Amount</TableHead>
            <TableHead>Date</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {filtered.map((item) => (
            <TableRow key={item.id}>
              <TableCell className="font-medium">{item.orderNumber}</TableCell>
              <TableCell>{item.customer}</TableCell>
              <TableCell>{item.product}</TableCell>
              <TableCell>${item.amount.toFixed(2)}</TableCell>
              <TableCell>{new Date(item.date).toLocaleDateString()}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    )
  }

  const renderProductTable = () => {
    const filtered = productData.filter((item) => item.name.toLowerCase().includes(searchQuery.toLowerCase()))

    return (
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Product</TableHead>
            <TableHead>Units Sold</TableHead>
            <TableHead>Revenue</TableHead>
            <TableHead>Avg Price</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {filtered.map((item) => (
            <TableRow key={item.id}>
              <TableCell>
                <div className="flex items-center gap-3">
                  <Image
                    src={item.image || "/placeholder.svg"}
                    alt={item.name}
                    width={40}
                    height={40}
                    className="rounded-md object-cover"
                  />
                  <span className="font-medium">{item.name}</span>
                </div>
              </TableCell>
              <TableCell>{item.unitsSold}</TableCell>
              <TableCell>${item.revenue.toLocaleString(undefined, { minimumFractionDigits: 2 })}</TableCell>
              <TableCell>${item.avgPrice.toFixed(2)}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    )
  }

  const renderInfluencerTable = () => {
    const filtered = influencerData.filter((item) => item.name.toLowerCase().includes(searchQuery.toLowerCase()))

    return (
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Influencer</TableHead>
            <TableHead>Total Sales</TableHead>
            <TableHead>Orders</TableHead>
            <TableHead>Commission (10%)</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {filtered.map((item) => (
            <TableRow key={item.id}>
              <TableCell>
                <div className="flex items-center gap-3">
                  <Image
                    src={item.avatar || "/placeholder.svg"}
                    alt={item.name}
                    width={40}
                    height={40}
                    className="rounded-full"
                  />
                  <div>
                    <p className="font-medium">{item.name}</p>
                    <p className="text-xs text-muted-foreground">{item.username}</p>
                  </div>
                </div>
              </TableCell>
              <TableCell>${item.totalSales.toLocaleString()}</TableCell>
              <TableCell>{item.orders}</TableCell>
              <TableCell>${item.commission.toLocaleString(undefined, { minimumFractionDigits: 2 })}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    )
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-9"
          />
        </div>
      </div>

      <div className="rounded-lg border border-border bg-card">
        {type === "overview" && renderOverviewTable()}
        {type === "product" && renderProductTable()}
        {type === "influencer" && renderInfluencerTable()}
      </div>
    </div>
  )
}

"use client"

import { useState } from "react"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { MoreHorizontal, Pencil, Trash2, Search } from "lucide-react"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import Link from "next/link"
import Image from "next/image"

// Mock data - will be replaced with real API data
const products = [
  {
    id: "1",
    name: "Premium Leather Bag",
    category: "Accessories",
    price: 299.99,
    stock: 45,
    status: "active",
    image: "/brown-leather-messenger-bag.png",
  },
  {
    id: "2",
    name: "Designer Sunglasses",
    category: "Eyewear",
    price: 199.99,
    stock: 23,
    status: "active",
    image: "/stylish-sunglasses.png",
  },
  {
    id: "3",
    name: "Wireless Headphones",
    category: "Electronics",
    price: 149.99,
    stock: 0,
    status: "out_of_stock",
    image: "/diverse-people-listening-headphones.png",
  },
  {
    id: "4",
    name: "Organic Cotton T-Shirt",
    category: "Clothing",
    price: 39.99,
    stock: 120,
    status: "active",
    image: "/plain-white-tshirt.png",
  },
  {
    id: "5",
    name: "Smart Watch",
    category: "Electronics",
    price: 399.99,
    stock: 15,
    status: "active",
    image: "/modern-smartwatch.png",
  },
]

export function ProductTable() {
  const [searchQuery, setSearchQuery] = useState("")

  const filteredProducts = products.filter((product) => product.name.toLowerCase().includes(searchQuery.toLowerCase()))

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search products..."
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
                <TableHead className="min-w-[200px]">Product</TableHead>
                <TableHead className="min-w-[120px]">Category</TableHead>
                <TableHead className="min-w-[100px]">Price</TableHead>
                <TableHead className="min-w-[80px]">Stock</TableHead>
                <TableHead className="min-w-[100px]">Status</TableHead>
                <TableHead className="w-[70px]"></TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredProducts.map((product) => (
                <TableRow key={product.id}>
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <div className="relative h-10 w-10 flex-shrink-0">
                        <Image
                          src={product.image || "/placeholder.svg"}
                          alt={product.name}
                          fill
                          sizes="40px"
                          className="rounded-md object-cover"
                        />
                      </div>
                      <span className="font-medium whitespace-nowrap">{product.name}</span>
                    </div>
                  </TableCell>
                  <TableCell className="whitespace-nowrap">{product.category}</TableCell>
                  <TableCell className="whitespace-nowrap">${product.price.toFixed(2)}</TableCell>
                  <TableCell className="whitespace-nowrap">{product.stock}</TableCell>
                  <TableCell>
                    <Badge
                      variant={product.status === "active" ? "default" : "secondary"}
                      className="whitespace-nowrap"
                    >
                      {product.status === "active" ? "Active" : "Out of Stock"}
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
                          <Link href={`/admin/products/${product.id}`} className="flex items-center">
                            <Pencil className="mr-2 h-4 w-4" />
                            Edit
                          </Link>
                        </DropdownMenuItem>
                        <DropdownMenuItem className="text-destructive">
                          <Trash2 className="mr-2 h-4 w-4" />
                          Delete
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

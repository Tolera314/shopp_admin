import Link from "next/link"
import { Button } from "@/components/ui/button"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[var(--light-gray)] flex items-center justify-center">
      <div className="max-w-2xl mx-auto px-4 text-center">
        <h1 className="text-5xl font-bold text-[var(--deep-black)] mb-4">Welcome to Your E-Commerce Platform</h1>
        <p className="text-lg text-[var(--charcoal-gray)] mb-8">
          A powerful platform where customers shop, influencers create stores, and admins manage everything.
        </p>

        <div className="flex gap-4 justify-center flex-wrap">
          <Link href="/admin">
            <Button className="bg-[var(--vibrant-orange)] hover:bg-[var(--dark-orange)] text-white px-8 py-6 text-lg">
              Go to Admin Panel
            </Button>
          </Link>

          <Button
            variant="outline"
            className="border-[var(--vibrant-orange)] text-[var(--vibrant-orange)] hover:bg-[var(--vibrant-orange)] hover:text-white px-8 py-6 text-lg bg-transparent"
            disabled
          >
            Customer Portal (Coming Soon)
          </Button>

          <Button
            variant="outline"
            className="border-[var(--vibrant-orange)] text-[var(--vibrant-orange)] hover:bg-[var(--vibrant-orange)] hover:text-white px-8 py-6 text-lg bg-transparent"
            disabled
          >
            Influencer Portal (Coming Soon)
          </Button>
        </div>

        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-lg shadow-sm">
            <h3 className="text-xl font-semibold text-[var(--deep-black)] mb-2">For Customers</h3>
            <p className="text-[var(--charcoal-gray)]">Browse and purchase quality materials from trusted sellers</p>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-sm">
            <h3 className="text-xl font-semibold text-[var(--deep-black)] mb-2">For Influencers</h3>
            <p className="text-[var(--charcoal-gray)]">Create your shop, request products, and earn commissions</p>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-sm">
            <h3 className="text-xl font-semibold text-[var(--deep-black)] mb-2">For Admins</h3>
            <p className="text-[var(--charcoal-gray)]">Manage products, influencers, requests, and track sales</p>
          </div>
        </div>
      </div>
    </div>
  )
}

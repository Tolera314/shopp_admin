"use client"

import { ArrowRight, Zap, Users, TrendingUp, Sparkles } from "lucide-react"
import { useEffect, useState } from "react"
import Image from "next/image"
import Link from "next/link"
export function HeroSection() {
  const [scrollY, setScrollY] = useState(0)
  const [imageErrors, setImageErrors] = useState<Record<string, boolean>>({})

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY)
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const handleImageError = (imageName: string) => {
    setImageErrors((prev) => ({ ...prev, [imageName]: true }))
  }

  return (
    <div className="relative w-full overflow-hidden">
      {/* Hero Background with Gradient Overlay */}
      <div
        className="relative h-screen min-h-[600px] flex items-center justify-center overflow-hidden"
        style={{
          backgroundImage: "url(/placeholder-hero.jpg?height=1080&width=1920&query=modern%20admin%20dashboard%20background)",
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundAttachment: "fixed",
        }}
      >
        {/* Animated Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-black/70 via-black/50 to-orange-900/40" />

        {/* Animated Background Elements */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-20 left-10 w-72 h-72 bg-orange-500/20 rounded-full blur-3xl animate-pulse" />
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-orange-600/10 rounded-full blur-3xl animate-pulse delay-1000" />
        </div>

        {/* Hero Content */}
        <div
          className="relative z-10 text-center px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto"
          style={{
            transform: `translateY(${scrollY * 0.5}px)`,
            transition: "transform 0.1s ease-out",
          }}
        >
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20 mb-6 hover:bg-white/20 transition-all duration-300">
            <Sparkles className="w-4 h-4 text-orange-400" />
            <span className="text-sm font-medium text-white">Welcome to Your Admin Hub</span>
          </div>

          {/* Main Heading */}
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight text-balance">
            Manage Your{" "}
            <span className="bg-gradient-to-r from-orange-400 to-orange-600 bg-clip-text text-transparent">
              E-Commerce Empire
            </span>
          </h1>

          {/* Subheading */}
          <p className="text-lg sm:text-xl text-gray-200 mb-8 max-w-2xl mx-auto leading-relaxed">
            Control products, influencers, and sales all in one powerful dashboard. Real-time analytics and seamless
            management.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <button className="group px-8 py-4 bg-gradient-to-r from-orange-500 to-orange-600 text-white rounded-lg font-semibold hover:shadow-lg hover:shadow-orange-500/50 transition-all duration-300 flex items-center gap-2">
              Get Started
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
            <button className="px-8 py-4 bg-white/10 backdrop-blur-md text-white rounded-lg font-semibold border border-white/20 hover:bg-white/20 transition-all duration-300">
              Learn More
            </button>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-10 animate-bounce">
          <div className="w-6 h-10 border-2 border-white/40 rounded-full flex items-start justify-center p-2">
            <div className="w-1 h-2 bg-white/60 rounded-full animate-pulse" />
          </div>
        </div>
      </div>

      {/* Feature Sections */}
      <div className="relative z-20 bg-gradient-to-b from-background via-background to-background/50">
        {/* Section 1: Product Management */}
        <section className="py-20 px-4 sm:px-6 lg:px-8">
          <div className="max-w-6xl mx-auto">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div className="order-2 lg:order-1">
                <div className="relative h-96 rounded-2xl overflow-hidden bg-gradient-to-br from-orange-500/20 to-orange-600/10 border border-orange-500/30 flex items-center justify-center">
                  {!imageErrors["product"] ? (
                    <Image
                      src="/product-management-interface.jpg"
                      alt="Product Management"
                      width={600}
                      height={400}
                      className="w-full h-full object-cover"
                      onError={() => handleImageError("product")}
                    />
                  ) : (
                    <div className="w-full h-full bg-gradient-to-br from-orange-500/30 to-orange-600/20 flex items-center justify-center">
                      <Zap className="w-16 h-16 text-orange-500/50" />
                    </div>
                  )}
                </div>
              </div>
              <div className="order-1 lg:order-2">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-500/20 border border-orange-500/50 mb-4">
                  <Zap className="w-4 h-4 text-orange-500" />
                  <span className="text-sm font-medium text-orange-400">Product Management</span>
                </div>
                <h2 className="text-3xl sm:text-4xl font-bold mb-4 text-balance">Manage Your Inventory with Ease</h2>
                <p className="text-gray-400 mb-6 leading-relaxed">
                  Upload, edit, and organize your products effortlessly. Track inventory in real-time and manage pricing
                  across all channels.
                </p>
                <Link href = "/admin/products" >
                <button className="group inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-orange-500 to-orange-600 text-white rounded-lg font-semibold hover:shadow-lg hover:shadow-orange-500/50 transition-all duration-300">
                  Explore Products
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Section 2: Influencer Management */}
        <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-orange-500/5 to-transparent">
          <div className="max-w-6xl mx-auto">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-500/20 border border-orange-500/50 mb-4">
                  <Users className="w-4 h-4 text-orange-500" />
                  <span className="text-sm font-medium text-orange-400">Influencer Network</span>
                </div>
                <h2 className="text-3xl sm:text-4xl font-bold mb-4 text-balance">Build Your Influencer Community</h2>
                <p className="text-gray-400 mb-6 leading-relaxed">
                  Approve influencer requests, manage their shops, and track their performance. Suspend or activate
                  accounts with one click.
                </p>
                <Link href = "/admin/influencers" >
                <button className="group inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-orange-500 to-orange-600 text-white rounded-lg font-semibold hover:shadow-lg hover:shadow-orange-500/50 transition-all duration-300">
                  Manage Influencers
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>
                </Link>
              </div>
              <div>
                <div className="relative h-96 rounded-2xl overflow-hidden bg-gradient-to-br from-orange-500/20 to-orange-600/10 border border-orange-500/30 flex items-center justify-center">
                  {!imageErrors["influencer"] ? (
                    <Image
                      src="/influencer-management-dashboard.jpg"
                      alt="Influencer Management"
                      width={600}
                      height={400}
                      className="w-full h-full object-cover"
                      onError={() => handleImageError("influencer")}
                    />
                  ) : (
                    <div className="w-full h-full bg-gradient-to-br from-orange-500/30 to-orange-600/20 flex items-center justify-center">
                      <Users className="w-16 h-16 text-orange-500/50" />
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Section 3: Sales Analytics */}
        <section className="py-20 px-4 sm:px-6 lg:px-8">
          <div className="max-w-6xl mx-auto">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div className="order-2 lg:order-1">
                <div className="relative h-96 rounded-2xl overflow-hidden bg-gradient-to-br from-orange-500/20 to-orange-600/10 border border-orange-500/30 flex items-center justify-center">
                  {!imageErrors["sales"] ? (
                    <Image
                      src="/sales-analytics-charts.jpg"
                      alt="Sales Analytics"
                      width={600}
                      height={400}
                      className="w-full h-full object-cover"
                      onError={() => handleImageError("sales")}
                    />
                  ) : (
                    <div className="w-full h-full bg-gradient-to-br from-orange-500/30 to-orange-600/20 flex items-center justify-center">
                      <TrendingUp className="w-16 h-16 text-orange-500/50" />
                    </div>
                  )}
                </div>
              </div>
              <div className="order-1 lg:order-2">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-500/20 border border-orange-500/50 mb-4">
                  <TrendingUp className="w-4 h-4 text-orange-500" />
                  <span className="text-sm font-medium text-orange-400">Analytics & Insights</span>
                </div>
                <h2 className="text-3xl sm:text-4xl font-bold mb-4 text-balance">Track Sales & Performance</h2>
                <p className="text-gray-400 mb-6 leading-relaxed">
                  Get detailed insights into your sales by product, influencer, and time period. Make data-driven
                  decisions with real-time analytics.
                </p>
                <Link href= "/admin/sales">
                <button className="group inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-orange-500 to-orange-600 text-white rounded-lg font-semibold hover:shadow-lg hover:shadow-orange-500/50 transition-all duration-300">
                  View Analytics
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <div className="relative rounded-2xl overflow-hidden bg-gradient-to-r from-orange-600/20 to-orange-500/10 border border-orange-500/30 p-12 text-center">
              <div className="absolute inset-0 bg-gradient-to-r from-orange-500/5 to-transparent" />
              <div className="relative z-10">
                <h2 className="text-3xl sm:text-4xl font-bold mb-4 text-balance">Ready to Scale Your Business?</h2>
                <p className="text-gray-400 mb-8 max-w-2xl mx-auto">
                  Join thousands of successful e-commerce businesses using our platform to manage their operations.
                </p>
                <button className="group inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-orange-500 to-orange-600 text-white rounded-lg font-semibold hover:shadow-lg hover:shadow-orange-500/50 transition-all duration-300">
                  Start Free 
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  )
}

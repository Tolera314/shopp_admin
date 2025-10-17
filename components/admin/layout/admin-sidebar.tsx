"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { LayoutDashboard, Package, Users, FileText, TrendingUp, Settings, X, Moon, Sun } from "lucide-react"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { useTheme } from "../providers/theme-provider"
import { useState } from "react"

const navItems = [
  {
    title: "Dashboard",
    href: "/admin",
    icon: LayoutDashboard,
  },
  {
    title: "Products",
    href: "/admin/products",
    icon: Package,
  },
  {
    title: "Influencers",
    href: "/admin/influencers",
    icon: Users,
  },
  {
    title: "Requests",
    href: "/admin/requests",
    icon: FileText,
  },
  {
    title: "Sales",
    href: "/admin/sales",
    icon: TrendingUp,
  },
  {
    title: "Settings",
    href: "/admin/settings",
    icon: Settings,
  },
]

interface AdminSidebarProps {
  isOpen?: boolean
  onClose?: () => void
}

export function AdminSidebar({ isOpen = true, onClose }: AdminSidebarProps) {
  const pathname = usePathname()
  const { theme, toggleTheme, mounted } = useTheme()
  const [isHovered, setIsHovered] = useState(false)

  if (!mounted) {
    return null
  }

  return (
    <>
      {/* Mobile overlay */}
      {isOpen && <div className="fixed inset-0 z-40 bg-black/50 backdrop-blur-sm md:hidden" onClick={onClose} />}

      <div className="hidden md:block fixed left-0 top-0 bottom-0 w-16 z-30" onMouseEnter={() => setIsHovered(true)} />

      <aside
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        className={cn(
          "fixed inset-y-0 left-0 z-50 glass-sidebar transition-all duration-500 ease-out",
          "hidden md:flex flex-col",
          isHovered ? "w-64 shadow-2xl" : "w-16",
        )}
      >
        <div className="flex h-full flex-col relative overflow-hidden">
          <div className="absolute inset-0 opacity-10">
            <div className={theme === "dark" ? "gradient-mesh-dark h-full" : "gradient-mesh h-full"} />
          </div>

          <div className="relative flex h-16 items-center border-b border-sidebar-border px-4">
            <div
              className={cn(
                "flex items-center gap-3 transition-all duration-300",
                isHovered ? "opacity-100" : "opacity-0",
              )}
            >
              <LayoutDashboard className="h-6 w-6 text-sidebar-primary flex-shrink-0" />
              <h1 className="text-lg font-bold text-sidebar-foreground whitespace-nowrap">
                Admin <span className="text-sidebar-primary">Panel</span>
              </h1>
            </div>
            {!isHovered && (
              <LayoutDashboard className="h-6 w-6 text-sidebar-primary absolute left-1/2 -translate-x-1/2" />
            )}
          </div>

          <nav className="relative flex-1 space-y-1 p-2">
            {navItems.map((item) => {
              const isActive = pathname === item.href || (item.href !== "/admin" && pathname.startsWith(item.href))

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={onClose}
                  className={cn(
                    "flex items-center rounded-xl px-3 py-3 text-sm font-medium transition-all duration-300",
                    isActive
                      ? "bg-sidebar-primary text-sidebar-primary-foreground shadow-lg shadow-sidebar-primary/30"
                      : "text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground",
                    isHovered ? "gap-3" : "justify-center",
                  )}
                  title={!isHovered ? item.title : undefined}
                >
                  <item.icon className="h-5 w-5 flex-shrink-0" />
                  <span
                    className={cn(
                      "whitespace-nowrap transition-all duration-300",
                      isHovered ? "opacity-100 w-auto" : "opacity-0 w-0 overflow-hidden",
                    )}
                  >
                    {item.title}
                  </span>
                </Link>
              )
            })}
          </nav>

          <div className="relative border-t border-sidebar-border p-2 space-y-2">
            <Button
              onClick={toggleTheme}
              variant="outline"
              size={isHovered ? "default" : "icon"}
              className={cn(
                "bg-sidebar-accent/50 border-sidebar-border hover:bg-sidebar-accent text-sidebar-foreground transition-all duration-300",
                isHovered ? "w-full justify-start gap-3" : "w-full",
              )}
              title={!isHovered ? (theme === "light" ? "Dark Mode" : "Light Mode") : undefined}
            >
              {theme === "light" ? (
                <Moon className="h-5 w-5 flex-shrink-0" />
              ) : (
                <Sun className="h-5 w-5 flex-shrink-0" />
              )}
              <span
                className={cn(
                  "whitespace-nowrap transition-all duration-300",
                  isHovered ? "opacity-100 w-auto" : "opacity-0 w-0 overflow-hidden",
                )}
              >
                {theme === "light" ? "Dark Mode" : "Light Mode"}
              </span>
            </Button>

            {isHovered && (
              <div className="rounded-xl bg-gradient-to-br from-sidebar-primary/20 to-sidebar-primary/5 p-3 border border-sidebar-primary/20 animate-in fade-in duration-300">
                <p className="text-xs font-medium text-sidebar-foreground">Admin Access</p>
                <p className="mt-1 text-xs text-sidebar-foreground/70">Full system control</p>
              </div>
            )}
          </div>
        </div>
      </aside>

      <aside
        className={cn(
          "fixed inset-y-0 left-0 z-50 w-64 glass-sidebar transition-transform duration-300 md:hidden",
          isOpen ? "translate-x-0" : "-translate-x-full",
        )}
      >
        <div className="flex h-full flex-col relative">
          <div className="absolute inset-0 opacity-10">
            <div className={theme === "dark" ? "gradient-mesh-dark h-full" : "gradient-mesh h-full"} />
          </div>

          <div className="relative flex h-16 items-center justify-between border-b border-sidebar-border px-6">
            <h1 className="text-xl font-bold text-sidebar-foreground">
              Admin <span className="text-sidebar-primary">Panel</span>
            </h1>
            <Button variant="ghost" size="icon" className="text-sidebar-foreground" onClick={onClose}>
              <X className="h-5 w-5" />
            </Button>
          </div>

          <nav className="relative flex-1 space-y-1 p-4">
            {navItems.map((item) => {
              const isActive = pathname === item.href || (item.href !== "/admin" && pathname.startsWith(item.href))

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={onClose}
                  className={cn(
                    "flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition-all duration-300",
                    isActive
                      ? "bg-sidebar-primary text-sidebar-primary-foreground shadow-lg shadow-sidebar-primary/30"
                      : "text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground",
                  )}
                >
                  <item.icon className="h-5 w-5" />
                  {item.title}
                </Link>
              )
            })}
          </nav>

          <div className="relative border-t border-sidebar-border p-4 space-y-3">
            <Button
              onClick={toggleTheme}
              variant="outline"
              className="w-full justify-start gap-3 bg-sidebar-accent/50 border-sidebar-border hover:bg-sidebar-accent text-sidebar-foreground"
            >
              {theme === "light" ? <Moon className="h-5 w-5" /> : <Sun className="h-5 w-5" />}
              {theme === "light" ? "Dark Mode" : "Light Mode"}
            </Button>

            <div className="rounded-xl bg-gradient-to-br from-sidebar-primary/20 to-sidebar-primary/5 p-3 border border-sidebar-primary/20">
              <p className="text-xs font-medium text-sidebar-foreground">Admin Access</p>
              <p className="mt-1 text-xs text-sidebar-foreground/70">Full system control</p>
            </div>
          </div>
        </div>
      </aside>
    </>
  )
}

"use client"

import type React from "react"
import { useState } from "react"
import { AdminSidebar } from "@/components/admin/layout/admin-sidebar"
import { AdminHeader } from "@/components/admin/layout/admin-header"
import { ThemeProvider } from "@/components/admin/providers/theme-provider"

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const [sidebarOpen, setSidebarOpen] = useState(false)

  return (
    <ThemeProvider>
      <div className="flex h-screen bg-background relative overflow-hidden">
        {/* Animated background */}
        <div className="fixed inset-0 -z-10">
          <div className="absolute inset-0 dark:gradient-mesh-dark gradient-mesh" />
        </div>

        <AdminSidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

        <div className="flex flex-1 flex-col overflow-hidden md:ml-16">
          <AdminHeader onMenuClick={() => setSidebarOpen(true)} />
          <main className="flex-1 overflow-y-auto p-4 md:p-6">{children}</main>
        </div>
      </div>
    </ThemeProvider>
  )
}

"use client"

import { ReactNode } from "react"
import { Sidebar } from "./sidebar"
import { DashboardHeader } from "./header"
import { cn } from "@/lib/utils"

interface DashboardLayoutProps {
  children: ReactNode
  title?: string
  className?: string
}

export function DashboardLayout({ children, title, className }: DashboardLayoutProps) {
  return (
    <div className="flex h-screen overflow-hidden bg-background">
      {/* Desktop Sidebar */}
      <div className="hidden lg:block">
        <Sidebar />
      </div>

      {/* Main Content */}
      <div className="flex flex-1 flex-col overflow-hidden">
        {/* Header */}
        <DashboardHeader title={title} />

        {/* Content Area */}
        <main className={cn("flex-1 overflow-auto p-6", className)}>
          <div className="mx-auto max-w-7xl">
            {children}
          </div>
        </main>
      </div>
    </div>
  )
}
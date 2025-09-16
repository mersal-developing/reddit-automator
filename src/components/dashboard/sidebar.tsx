"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  LayoutDashboard,
  FileText,
  Target,
  BarChart3,
  Settings,
  Users,
  Zap,
  TrendingUp,
  LogOut
} from "lucide-react"

const sidebarItems = [
  {
    title: "Dashboard",
    href: "/dashboard",
    icon: LayoutDashboard,
    description: "Overview and statistics"
  },
  {
    title: "Templates",
    href: "/dashboard/templates",
    icon: FileText,
    description: "Viral post templates",
    badge: "500+"
  },
  {
    title: "Lead Generation",
    href: "/dashboard/leads",
    icon: Target,
    description: "AI-powered prospecting",
    badge: "New"
  },
  {
    title: "Analytics",
    href: "/dashboard/analytics",
    icon: BarChart3,
    description: "Performance insights"
  },
  {
    title: "Communities",
    href: "/dashboard/communities",
    icon: Users,
    description: "Subreddit management"
  },
  {
    title: "Automation",
    href: "/dashboard/automation",
    icon: Zap,
    description: "Scheduled posts & workflows"
  },
  {
    title: "Growth Tools",
    href: "/dashboard/growth",
    icon: TrendingUp,
    description: "Advanced growth features"
  },
  {
    title: "Settings",
    href: "/dashboard/settings",
    icon: Settings,
    description: "Account & preferences"
  }
]

interface SidebarProps {
  className?: string
}

export function Sidebar({ className }: SidebarProps) {
  const pathname = usePathname()

  return (
    <div className={cn("flex h-full w-64 flex-col border-r bg-background", className)}>
      {/* Logo */}
      <div className="flex h-16 items-center border-b px-6">
        <Link href="/dashboard" className="flex items-center space-x-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-r from-purple-600 to-pink-600">
            <TrendingUp className="h-5 w-5 text-white" />
          </div>
          <span className="text-xl font-bold">RedditGrow</span>
        </Link>
      </div>

      {/* Navigation */}
      <nav className="flex-1 space-y-2 p-4">
        {sidebarItems.map((item) => {
          const isActive = pathname === item.href
          const Icon = item.icon

          return (
            <Link key={item.href} href={item.href}>
              <Button
                variant={isActive ? "secondary" : "ghost"}
                className={cn(
                  "w-full justify-start h-auto p-3",
                  isActive && "bg-secondary text-secondary-foreground"
                )}
              >
                <Icon className="mr-3 h-5 w-5" />
                <div className="flex flex-1 flex-col items-start text-left">
                  <div className="flex w-full items-center justify-between">
                    <span className="font-medium">{item.title}</span>
                    {item.badge && (
                      <Badge
                        variant={item.badge === "New" ? "destructive" : "secondary"}
                        className="ml-2 text-xs"
                      >
                        {item.badge}
                      </Badge>
                    )}
                  </div>
                  <span className="text-xs text-muted-foreground">
                    {item.description}
                  </span>
                </div>
              </Button>
            </Link>
          )
        })}
      </nav>

      {/* User section */}
      <div className="border-t p-4">
        <div className="flex items-center space-x-3 rounded-lg bg-muted p-3">
          <div className="h-8 w-8 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 flex items-center justify-center">
            <span className="text-sm font-medium text-white">JD</span>
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium truncate">John Doe</p>
            <p className="text-xs text-muted-foreground truncate">john@example.com</p>
          </div>
        </div>

        <Button variant="ghost" className="w-full justify-start mt-2" size="sm">
          <LogOut className="mr-2 h-4 w-4" />
          Sign Out
        </Button>
      </div>
    </div>
  )
}
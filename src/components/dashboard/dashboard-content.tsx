import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Plus, TrendingUp, Clock } from "lucide-react"
import Link from "next/link"

export function DashboardContent() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>Recent Activity</CardTitle>
              <CardDescription>Your latest posts and engagements</CardDescription>
            </div>
            <Button size="sm" asChild>
              <Link href="/posts">View All</Link>
            </Button>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          {[1, 2, 3].map((i) => (
            <div key={i} className="flex items-center space-x-4 p-3 rounded-lg border">
              <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                <TrendingUp className="h-4 w-4 text-primary" />
              </div>
              <div className="flex-1">
                <h4 className="text-sm font-medium">Post in r/entrepreneur</h4>
                <p className="text-xs text-muted-foreground">Generated 23 upvotes and 5 comments</p>
              </div>
              <div className="flex items-center text-xs text-muted-foreground">
                <Clock className="h-3 w-3 mr-1" />
                2h ago
              </div>
            </div>
          ))}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>Quick Actions</CardTitle>
              <CardDescription>Get started with common tasks</CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-3">
          <Button className="w-full justify-start" variant="outline" asChild>
            <Link href="/templates">
              <Plus className="mr-2 h-4 w-4" />
              Create New Post
            </Link>
          </Button>
          <Button className="w-full justify-start" variant="outline" asChild>
            <Link href="/leads">
              <Plus className="mr-2 h-4 w-4" />
              Find New Leads
            </Link>
          </Button>
          <Button className="w-full justify-start" variant="outline" asChild>
            <Link href="/communities">
              <Plus className="mr-2 h-4 w-4" />
              Join Community
            </Link>
          </Button>
          <Button className="w-full justify-start" variant="outline" asChild>
            <Link href="/analytics">
              <Plus className="mr-2 h-4 w-4" />
              View Analytics
            </Link>
          </Button>
        </CardContent>
      </Card>
    </div>
  )
}
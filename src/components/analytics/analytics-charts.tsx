"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, PieChart, Pie, Cell } from "recharts"

const engagementData = [
  { name: 'Jan', upvotes: 120, comments: 80, shares: 40 },
  { name: 'Feb', upvotes: 190, comments: 120, shares: 60 },
  { name: 'Mar', upvotes: 300, comments: 180, shares: 90 },
  { name: 'Apr', upvotes: 250, comments: 150, shares: 75 },
  { name: 'May', upvotes: 420, comments: 240, shares: 120 },
  { name: 'Jun', upvotes: 380, comments: 220, shares: 110 },
]

const communityData = [
  { name: 'r/entrepreneur', leads: 45 },
  { name: 'r/startups', leads: 38 },
  { name: 'r/SaaS', leads: 32 },
  { name: 'r/marketing', leads: 28 },
  { name: 'r/business', leads: 25 },
]

const pieData = [
  { name: 'Direct Messages', value: 35, color: '#8884d8' },
  { name: 'Post Engagement', value: 45, color: '#82ca9d' },
  { name: 'Comment Replies', value: 20, color: '#ffc658' },
]

export function AnalyticsCharts() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <Card className="lg:col-span-2">
        <CardHeader>
          <CardTitle>Engagement Over Time</CardTitle>
          <CardDescription>
            Track your upvotes, comments, and shares across all posts
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={engagementData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Line type="monotone" dataKey="upvotes" stroke="#8884d8" strokeWidth={2} />
                <Line type="monotone" dataKey="comments" stroke="#82ca9d" strokeWidth={2} />
                <Line type="monotone" dataKey="shares" stroke="#ffc658" strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Top Communities</CardTitle>
          <CardDescription>
            Communities generating the most leads
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={communityData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" angle={-45} textAnchor="end" height={80} />
                <YAxis />
                <Tooltip />
                <Bar dataKey="leads" fill="#8884d8" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Lead Sources</CardTitle>
          <CardDescription>
            How leads are discovering you
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
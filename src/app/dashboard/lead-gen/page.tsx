'use client'

import { useState } from 'react'
import { DashboardLayout } from '@/components/dashboard/layout'
import { LeadCard } from '@/components/lead-gen/lead-card'
import { LeadFiltersComponent } from '@/components/lead-gen/lead-filters'
import { ExportModal } from '@/components/lead-gen/export-modal'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { useLeads } from '@/hooks/use-leads'
import { ExportConfig } from '@/types/lead'
import {
  Users, UserPlus, CheckCircle, TrendingUp, Download,
  Target, Clock, AlertCircle, Zap, Settings, RefreshCw
} from 'lucide-react'

export default function LeadGenPage() {
  const {
    leads,
    filters,
    setFilters,
    leadStats,
    availableSubreddits,
    updateLeadStatus,
    updateLeadPriority,
    addLeadNote,
    contactLead,
    exportLeads
  } = useLeads()

  const [isExportOpen, setIsExportOpen] = useState(false)
  const [activeTab, setActiveTab] = useState('leads')

  const handleExport = (config: ExportConfig) => {
    exportLeads(config)
  }

  const getStatusColor = (status: string) => {
    const colors = {
      new: 'text-blue-600 bg-blue-100',
      contacted: 'text-yellow-600 bg-yellow-100',
      qualified: 'text-purple-600 bg-purple-100',
      converted: 'text-green-600 bg-green-100',
      rejected: 'text-red-600 bg-red-100'
    }
    return colors[status as keyof typeof colors] || 'text-gray-600 bg-gray-100'
  }

  return (
    <DashboardLayout title="AI Lead Generation">
      <div className="space-y-6">
        {/* Stats Overview */}
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Leads</CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{leadStats.total_leads}</div>
              <div className="flex items-center gap-2 text-xs text-muted-foreground">
                <Badge variant="secondary" className="text-xs">
                  {leadStats.new_leads} new
                </Badge>
                <span>•</span>
                <span>Avg score: {Math.round(leadStats.avg_lead_score)}</span>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Contacted</CardTitle>
              <UserPlus className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{leadStats.contacted_leads}</div>
              <p className="text-xs text-muted-foreground">
                {leadStats.qualified_leads} qualified from contact
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Conversions</CardTitle>
              <CheckCircle className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{leadStats.converted_leads}</div>
              <p className="text-xs text-muted-foreground">
                {leadStats.conversion_rate.toFixed(1)}% conversion rate
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">High Priority</CardTitle>
              <AlertCircle className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-red-600">
                {leadStats.leads_by_priority.high}
              </div>
              <p className="text-xs text-muted-foreground">
                Require immediate attention
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Top Subreddits */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Top Performing Subreddits</CardTitle>
            <CardDescription>
              Subreddits generating the highest quality leads
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-3">
              {leadStats.top_subreddits.map((sub, index) => (
                <div key={sub.subreddit} className="flex items-center gap-2">
                  <Badge variant={index === 0 ? "default" : "secondary"}>
                    {sub.subreddit}
                  </Badge>
                  <div className="text-sm text-muted-foreground">
                    {sub.count} leads • {Math.round(sub.avg_score)} avg score
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Main Content */}
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold tracking-tight">Lead Management</h2>
            <p className="text-muted-foreground">
              Monitor and manage AI-discovered Reddit leads
            </p>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm">
              <RefreshCw className="w-4 h-4 mr-2" />
              Scan Now
            </Button>
            <Button variant="outline" size="sm">
              <Settings className="w-4 h-4 mr-2" />
              Monitor Rules
            </Button>
            <Button onClick={() => setIsExportOpen(true)}>
              <Download className="w-4 h-4 mr-2" />
              Export ({leads.length})
            </Button>
          </div>
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList>
            <TabsTrigger value="leads" className="flex items-center gap-2">
              <Target className="w-4 h-4" />
              Leads ({leads.length})
            </TabsTrigger>
            <TabsTrigger value="new" className="flex items-center gap-2">
              <Zap className="w-4 h-4" />
              New ({leadStats.new_leads})
            </TabsTrigger>
            <TabsTrigger value="high-priority" className="flex items-center gap-2">
              <AlertCircle className="w-4 h-4" />
              High Priority ({leadStats.leads_by_priority.high})
            </TabsTrigger>
            <TabsTrigger value="contacted" className="flex items-center gap-2">
              <Clock className="w-4 h-4" />
              Contacted ({leadStats.contacted_leads})
            </TabsTrigger>
          </TabsList>

          <div className="grid gap-6 lg:grid-cols-4 mt-6">
            {/* Filters Sidebar */}
            <div className="lg:col-span-1">
              <LeadFiltersComponent
                filters={filters}
                onFiltersChange={setFilters}
                availableSubreddits={availableSubreddits}
              />
            </div>

            {/* Leads Grid */}
            <div className="lg:col-span-3">
              <TabsContent value="leads" className="mt-0">
                {leads.length === 0 ? (
                  <Card className="text-center py-12">
                    <CardHeader>
                      <CardTitle>No leads found</CardTitle>
                      <CardDescription>
                        Adjust your filters or check back later for new leads.
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <Button
                        variant="outline"
                        onClick={() => setFilters({
                          status: [],
                          priority: [],
                          subreddits: [],
                          date_range: {},
                          score_range: { min: 0, max: 100 },
                          search: '',
                          sort_by: 'score',
                          sort_order: 'desc'
                        })}
                      >
                        Clear Filters
                      </Button>
                    </CardContent>
                  </Card>
                ) : (
                  <div className="space-y-6">
                    <div className="flex items-center justify-between">
                      <p className="text-sm text-muted-foreground">
                        Showing {leads.length} lead{leads.length !== 1 ? 's' : ''}
                      </p>
                      <div className="flex items-center gap-2">
                        <span className="text-sm text-muted-foreground">Sorted by:</span>
                        <Badge variant="outline" className="capitalize">
                          {filters.sort_by} ({filters.sort_order})
                        </Badge>
                      </div>
                    </div>

                    <div className="grid gap-4">
                      {leads.map((lead) => (
                        <LeadCard
                          key={lead.id}
                          lead={lead}
                          onUpdateStatus={updateLeadStatus}
                          onUpdatePriority={updateLeadPriority}
                          onAddNote={addLeadNote}
                          onContact={contactLead}
                        />
                      ))}
                    </div>
                  </div>
                )}
              </TabsContent>

              <TabsContent value="new" className="mt-0">
                <div className="grid gap-4">
                  {leads.filter(l => l.status === 'new').map((lead) => (
                    <LeadCard
                      key={lead.id}
                      lead={lead}
                      onUpdateStatus={updateLeadStatus}
                      onUpdatePriority={updateLeadPriority}
                      onAddNote={addLeadNote}
                      onContact={contactLead}
                    />
                  ))}
                  {leads.filter(l => l.status === 'new').length === 0 && (
                    <Card className="text-center py-8">
                      <CardContent>
                        <p className="text-muted-foreground">No new leads available</p>
                      </CardContent>
                    </Card>
                  )}
                </div>
              </TabsContent>

              <TabsContent value="high-priority" className="mt-0">
                <div className="grid gap-4">
                  {leads.filter(l => l.priority === 'high').map((lead) => (
                    <LeadCard
                      key={lead.id}
                      lead={lead}
                      onUpdateStatus={updateLeadStatus}
                      onUpdatePriority={updateLeadPriority}
                      onAddNote={addLeadNote}
                      onContact={contactLead}
                    />
                  ))}
                  {leads.filter(l => l.priority === 'high').length === 0 && (
                    <Card className="text-center py-8">
                      <CardContent>
                        <p className="text-muted-foreground">No high-priority leads</p>
                      </CardContent>
                    </Card>
                  )}
                </div>
              </TabsContent>

              <TabsContent value="contacted" className="mt-0">
                <div className="grid gap-4">
                  {leads.filter(l => l.status === 'contacted' || l.status === 'qualified').map((lead) => (
                    <LeadCard
                      key={lead.id}
                      lead={lead}
                      onUpdateStatus={updateLeadStatus}
                      onUpdatePriority={updateLeadPriority}
                      onAddNote={addLeadNote}
                      onContact={contactLead}
                    />
                  ))}
                  {leads.filter(l => l.status === 'contacted' || l.status === 'qualified').length === 0 && (
                    <Card className="text-center py-8">
                      <CardContent>
                        <p className="text-muted-foreground">No contacted leads</p>
                      </CardContent>
                    </Card>
                  )}
                </div>
              </TabsContent>
            </div>
          </div>
        </Tabs>

        {/* Export Modal */}
        <ExportModal
          isOpen={isExportOpen}
          onClose={() => setIsExportOpen(false)}
          currentFilters={filters}
          totalLeads={leads.length}
          onExport={handleExport}
        />
      </div>
    </DashboardLayout>
  )
}
'use client'

import { useState } from 'react'
import { AnalyticsFilters } from '@/types/analytics'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Label } from '@/components/ui/label'
import { Switch } from '@/components/ui/switch'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { DatePickerWithRange } from '@/components/ui/date-range-picker'
import { Calendar, Filter, X, Download, RefreshCw } from 'lucide-react'
import { DateRange } from 'react-day-picker'

interface AnalyticsFiltersProps {
  filters: AnalyticsFilters
  onFiltersChange: (filters: AnalyticsFilters) => void
  availableSubreddits: string[]
  availableCampaigns: string[]
  onRefresh?: () => void
  onExport?: () => void
}

const DATE_PRESETS = [
  { value: '7d', label: 'Last 7 days' },
  { value: '30d', label: 'Last 30 days' },
  { value: '90d', label: 'Last 90 days' },
  { value: '1y', label: 'Last year' },
  { value: 'custom', label: 'Custom range' }
]

const METRIC_OPTIONS = [
  { value: 'upvotes', label: 'Upvotes' },
  { value: 'comments', label: 'Comments' },
  { value: 'engagement_rate', label: 'Engagement Rate' },
  { value: 'clicks', label: 'Clicks' },
  { value: 'conversions', label: 'Conversions' },
  { value: 'revenue', label: 'Revenue' },
  { value: 'leads', label: 'Leads' },
  { value: 'traffic', label: 'Traffic' }
]

export function AnalyticsFiltersComponent({
  filters,
  onFiltersChange,
  availableSubreddits,
  availableCampaigns,
  onRefresh,
  onExport
}: AnalyticsFiltersProps) {
  const [showAdvanced, setShowAdvanced] = useState(false)

  const updateFilters = (updates: Partial<AnalyticsFilters>) => {
    onFiltersChange({ ...filters, ...updates })
  }

  const handleDatePresetChange = (preset: string) => {
    const end = new Date()
    let start = new Date()

    switch (preset) {
      case '7d':
        start.setDate(end.getDate() - 7)
        break
      case '30d':
        start.setDate(end.getDate() - 30)
        break
      case '90d':
        start.setDate(end.getDate() - 90)
        break
      case '1y':
        start.setFullYear(end.getFullYear() - 1)
        break
      default:
        // Custom - don't update dates
        return updateFilters({
          date_range: { ...filters.date_range, preset: preset as any }
        })
    }

    updateFilters({
      date_range: {
        start: start.toISOString().split('T')[0],
        end: end.toISOString().split('T')[0],
        preset: preset as any
      }
    })
  }

  const handleCustomDateChange = (dateRange: DateRange | undefined) => {
    updateFilters({
      date_range: {
        start: dateRange?.from?.toISOString().split('T')[0] || filters.date_range.start,
        end: dateRange?.to?.toISOString().split('T')[0] || filters.date_range.end,
        preset: 'custom'
      }
    })
  }

  const toggleSubreddit = (subreddit: string) => {
    const newSubreddits = filters.subreddits.includes(subreddit)
      ? filters.subreddits.filter(s => s !== subreddit)
      : [...filters.subreddits, subreddit]
    updateFilters({ subreddits: newSubreddits })
  }

  const toggleCampaign = (campaign: string) => {
    const newCampaigns = filters.campaigns.includes(campaign)
      ? filters.campaigns.filter(c => c !== campaign)
      : [...filters.campaigns, campaign]
    updateFilters({ campaigns: newCampaigns })
  }

  const toggleMetric = (metric: string) => {
    const newMetrics = filters.metrics.includes(metric)
      ? filters.metrics.filter(m => m !== metric)
      : [...filters.metrics, metric]
    updateFilters({ metrics: newMetrics })
  }

  const clearAllFilters = () => {
    updateFilters({
      date_range: { start: '', end: '', preset: '30d' },
      subreddits: [],
      campaigns: [],
      metrics: [],
      granularity: 'day',
      compare_period: false
    })
    handleDatePresetChange('30d')
  }

  const hasActiveFilters = filters.subreddits.length > 0 ||
                          filters.campaigns.length > 0 ||
                          filters.metrics.length > 0 ||
                          filters.compare_period

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center gap-2">
            <Filter className="w-4 h-4" />
            Filters & Settings
          </CardTitle>
          <div className="flex items-center gap-2">
            {onRefresh && (
              <Button variant="ghost" size="sm" onClick={onRefresh}>
                <RefreshCw className="w-4 h-4" />
              </Button>
            )}
            {onExport && (
              <Button variant="ghost" size="sm" onClick={onExport}>
                <Download className="w-4 h-4" />
              </Button>
            )}
            {hasActiveFilters && (
              <Button variant="ghost" size="sm" onClick={clearAllFilters}>
                <X className="w-4 h-4" />
              </Button>
            )}
          </div>
        </div>
      </CardHeader>

      <CardContent className="space-y-6">
        {/* Date Range */}
        <div className="space-y-3">
          <Label className="text-sm font-medium flex items-center gap-2">
            <Calendar className="w-4 h-4" />
            Date Range
          </Label>

          <div className="grid grid-cols-2 gap-2">
            {DATE_PRESETS.map((preset) => (
              <Button
                key={preset.value}
                variant={filters.date_range.preset === preset.value ? "default" : "outline"}
                size="sm"
                onClick={() => handleDatePresetChange(preset.value)}
                className="text-xs"
              >
                {preset.label}
              </Button>
            ))}
          </div>

          {filters.date_range.preset === 'custom' && (
            <DatePickerWithRange
              date={{
                from: filters.date_range.start ? new Date(filters.date_range.start) : undefined,
                to: filters.date_range.end ? new Date(filters.date_range.end) : undefined,
              }}
              onDateChange={handleCustomDateChange}
            />
          )}
        </div>

        {/* Granularity */}
        <div className="space-y-2">
          <Label className="text-sm font-medium">Granularity</Label>
          <Select
            value={filters.granularity}
            onValueChange={(value: any) => updateFilters({ granularity: value })}
          >
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="day">Daily</SelectItem>
              <SelectItem value="week">Weekly</SelectItem>
              <SelectItem value="month">Monthly</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Compare Period */}
        <div className="flex items-center justify-between">
          <div className="space-y-1">
            <Label className="text-sm font-medium">Compare Previous Period</Label>
            <p className="text-xs text-muted-foreground">
              Show comparison with the same period before
            </p>
          </div>
          <Switch
            checked={filters.compare_period}
            onCheckedChange={(checked) => updateFilters({ compare_period: checked })}
          />
        </div>

        {/* Advanced Filters Toggle */}
        <div className="pt-4 border-t">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setShowAdvanced(!showAdvanced)}
            className="w-full"
          >
            {showAdvanced ? 'Hide' : 'Show'} Advanced Filters
          </Button>
        </div>

        {showAdvanced && (
          <div className="space-y-6">
            {/* Subreddit Filter */}
            <div className="space-y-2">
              <Label className="text-sm font-medium">
                Subreddits ({filters.subreddits.length} selected)
              </Label>
              <div className="flex flex-wrap gap-2 max-h-32 overflow-y-auto">
                {availableSubreddits.map((subreddit) => (
                  <Badge
                    key={subreddit}
                    variant={filters.subreddits.includes(subreddit) ? "default" : "outline"}
                    className="cursor-pointer hover:bg-primary/10 text-xs"
                    onClick={() => toggleSubreddit(subreddit)}
                  >
                    {subreddit}
                  </Badge>
                ))}
              </div>
            </div>

            {/* Campaign Filter */}
            <div className="space-y-2">
              <Label className="text-sm font-medium">
                Campaigns ({filters.campaigns.length} selected)
              </Label>
              <div className="flex flex-wrap gap-2">
                {availableCampaigns.map((campaign) => (
                  <Badge
                    key={campaign}
                    variant={filters.campaigns.includes(campaign) ? "default" : "outline"}
                    className="cursor-pointer hover:bg-primary/10 text-xs"
                    onClick={() => toggleCampaign(campaign)}
                  >
                    {campaign}
                  </Badge>
                ))}
              </div>
            </div>

            {/* Metrics Filter */}
            <div className="space-y-2">
              <Label className="text-sm font-medium">
                Focus Metrics ({filters.metrics.length} selected)
              </Label>
              <div className="grid grid-cols-2 gap-2">
                {METRIC_OPTIONS.map((metric) => (
                  <Button
                    key={metric.value}
                    variant={filters.metrics.includes(metric.value) ? "default" : "outline"}
                    size="sm"
                    onClick={() => toggleMetric(metric.value)}
                    className="text-xs"
                  >
                    {metric.label}
                  </Button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Active Filters Summary */}
        {hasActiveFilters && (
          <div className="pt-4 border-t">
            <div className="text-sm font-medium mb-2">Active Filters:</div>
            <div className="flex flex-wrap gap-2">
              {filters.subreddits.map((subreddit) => (
                <Badge key={subreddit} variant="default" className="text-xs">
                  {subreddit}
                  <Button
                    variant="ghost"
                    size="sm"
                    className="ml-1 h-auto p-0 hover:bg-transparent"
                    onClick={() => toggleSubreddit(subreddit)}
                  >
                    ×
                  </Button>
                </Badge>
              ))}
              {filters.campaigns.map((campaign) => (
                <Badge key={campaign} variant="default" className="text-xs">
                  {campaign}
                  <Button
                    variant="ghost"
                    size="sm"
                    className="ml-1 h-auto p-0 hover:bg-transparent"
                    onClick={() => toggleCampaign(campaign)}
                  >
                    ×
                  </Button>
                </Badge>
              ))}
              {filters.compare_period && (
                <Badge variant="default" className="text-xs">
                  Compare Period
                  <Button
                    variant="ghost"
                    size="sm"
                    className="ml-1 h-auto p-0 hover:bg-transparent"
                    onClick={() => updateFilters({ compare_period: false })}
                  >
                    ×
                  </Button>
                </Badge>
              )}
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
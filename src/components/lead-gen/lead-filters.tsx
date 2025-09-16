'use client'

import { LeadFilters } from '@/types/lead'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Label } from '@/components/ui/label'
import { Slider } from '@/components/ui/slider'
import { DatePickerWithRange } from '@/components/ui/date-range-picker'
import { Search, Filter, X, Calendar, TrendingUp, Users, Tag } from 'lucide-react'
import { DateRange } from 'react-day-picker'

interface LeadFiltersProps {
  filters: LeadFilters
  onFiltersChange: (filters: LeadFilters) => void
  availableSubreddits: string[]
}

const statusOptions = [
  { value: 'new', label: 'New', color: 'bg-blue-100 text-blue-800' },
  { value: 'contacted', label: 'Contacted', color: 'bg-yellow-100 text-yellow-800' },
  { value: 'qualified', label: 'Qualified', color: 'bg-purple-100 text-purple-800' },
  { value: 'converted', label: 'Converted', color: 'bg-green-100 text-green-800' },
  { value: 'rejected', label: 'Rejected', color: 'bg-red-100 text-red-800' }
]

const priorityOptions = [
  { value: 'high', label: 'High Priority', color: 'bg-red-100 text-red-800' },
  { value: 'medium', label: 'Medium Priority', color: 'bg-yellow-100 text-yellow-800' },
  { value: 'low', label: 'Low Priority', color: 'bg-gray-100 text-gray-800' }
]

export function LeadFiltersComponent({ filters, onFiltersChange, availableSubreddits }: LeadFiltersProps) {
  const updateFilters = (updates: Partial<LeadFilters>) => {
    onFiltersChange({ ...filters, ...updates })
  }

  const toggleStatus = (status: string) => {
    const newStatus = filters.status.includes(status)
      ? filters.status.filter(s => s !== status)
      : [...filters.status, status]
    updateFilters({ status: newStatus })
  }

  const togglePriority = (priority: string) => {
    const newPriority = filters.priority.includes(priority)
      ? filters.priority.filter(p => p !== priority)
      : [...filters.priority, priority]
    updateFilters({ priority: newPriority })
  }

  const toggleSubreddit = (subreddit: string) => {
    const newSubreddits = filters.subreddits.includes(subreddit)
      ? filters.subreddits.filter(s => s !== subreddit)
      : [...filters.subreddits, subreddit]
    updateFilters({ subreddits: newSubreddits })
  }

  const clearAllFilters = () => {
    updateFilters({
      status: [],
      priority: [],
      subreddits: [],
      date_range: {},
      score_range: { min: 0, max: 100 },
      search: '',
      sort_by: 'score',
      sort_order: 'desc'
    })
  }

  const hasActiveFilters = filters.status.length > 0 ||
                          filters.priority.length > 0 ||
                          filters.subreddits.length > 0 ||
                          filters.search.length > 0 ||
                          filters.date_range.start ||
                          filters.date_range.end

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Filter className="w-4 h-4" />
            <CardTitle className="text-base">Filters</CardTitle>
          </div>
          {hasActiveFilters && (
            <Button variant="ghost" size="sm" onClick={clearAllFilters}>
              <X className="w-4 h-4 mr-2" />
              Clear All
            </Button>
          )}
        </div>
      </CardHeader>

      <CardContent className="space-y-6">
        {/* Search */}
        <div className="space-y-2">
          <Label className="text-sm font-medium">Search</Label>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
            <Input
              placeholder="Search by post title, content, or username..."
              value={filters.search}
              onChange={(e) => updateFilters({ search: e.target.value })}
              className="pl-10"
            />
          </div>
        </div>

        {/* Sort */}
        <div className="grid gap-3 md:grid-cols-2">
          <div className="space-y-2">
            <Label className="text-sm font-medium">Sort By</Label>
            <Select
              value={filters.sort_by}
              onValueChange={(value: any) => updateFilters({ sort_by: value })}
            >
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="score">Lead Score</SelectItem>
                <SelectItem value="date">Date Discovered</SelectItem>
                <SelectItem value="engagement">Post Engagement</SelectItem>
                <SelectItem value="relevance">Relevance</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label className="text-sm font-medium">Order</Label>
            <Select
              value={filters.sort_order}
              onValueChange={(value: any) => updateFilters({ sort_order: value })}
            >
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="desc">Highest First</SelectItem>
                <SelectItem value="asc">Lowest First</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Lead Score Range */}
        <div className="space-y-2">
          <Label className="text-sm font-medium">
            Lead Score Range: {filters.score_range.min || 0} - {filters.score_range.max || 100}
          </Label>
          <div className="px-2">
            <Slider
              min={0}
              max={100}
              step={5}
              value={[filters.score_range.min || 0, filters.score_range.max || 100]}
              onValueChange={([min, max]) => updateFilters({
                score_range: { min, max }
              })}
              className="w-full"
            />
          </div>
        </div>

        {/* Status Filter */}
        <div className="space-y-2">
          <Label className="text-sm font-medium flex items-center gap-2">
            <Users className="w-4 h-4" />
            Status
          </Label>
          <div className="flex flex-wrap gap-2">
            {statusOptions.map((status) => (
              <Button
                key={status.value}
                variant={filters.status.includes(status.value) ? "default" : "outline"}
                size="sm"
                onClick={() => toggleStatus(status.value)}
                className="h-8"
              >
                {status.label}
              </Button>
            ))}
          </div>
        </div>

        {/* Priority Filter */}
        <div className="space-y-2">
          <Label className="text-sm font-medium flex items-center gap-2">
            <TrendingUp className="w-4 h-4" />
            Priority
          </Label>
          <div className="flex flex-wrap gap-2">
            {priorityOptions.map((priority) => (
              <Button
                key={priority.value}
                variant={filters.priority.includes(priority.value) ? "default" : "outline"}
                size="sm"
                onClick={() => togglePriority(priority.value)}
                className="h-8"
              >
                {priority.label}
              </Button>
            ))}
          </div>
        </div>

        {/* Subreddit Filter */}
        <div className="space-y-2">
          <Label className="text-sm font-medium flex items-center gap-2">
            <Tag className="w-4 h-4" />
            Subreddits
          </Label>
          <div className="flex flex-wrap gap-2 max-h-32 overflow-y-auto">
            {availableSubreddits.slice(0, 10).map((subreddit) => (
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

        {/* Date Range */}
        <div className="space-y-2">
          <Label className="text-sm font-medium flex items-center gap-2">
            <Calendar className="w-4 h-4" />
            Date Range
          </Label>
          <DatePickerWithRange
            date={{
              from: filters.date_range.start ? new Date(filters.date_range.start) : undefined,
              to: filters.date_range.end ? new Date(filters.date_range.end) : undefined,
            }}
            onDateChange={(dateRange: DateRange | undefined) => {
              updateFilters({
                date_range: {
                  start: dateRange?.from?.toISOString(),
                  end: dateRange?.to?.toISOString()
                }
              })
            }}
          />
        </div>

        {/* Active Filter Summary */}
        {hasActiveFilters && (
          <div className="pt-4 border-t">
            <div className="text-sm font-medium mb-2">Active Filters:</div>
            <div className="flex flex-wrap gap-2">
              {filters.status.map((status) => (
                <Badge key={status} variant="default" className="text-xs">
                  Status: {status}
                  <Button
                    variant="ghost"
                    size="sm"
                    className="ml-1 h-auto p-0 hover:bg-transparent"
                    onClick={() => toggleStatus(status)}
                  >
                    ×
                  </Button>
                </Badge>
              ))}
              {filters.priority.map((priority) => (
                <Badge key={priority} variant="default" className="text-xs">
                  Priority: {priority}
                  <Button
                    variant="ghost"
                    size="sm"
                    className="ml-1 h-auto p-0 hover:bg-transparent"
                    onClick={() => togglePriority(priority)}
                  >
                    ×
                  </Button>
                </Badge>
              ))}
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
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
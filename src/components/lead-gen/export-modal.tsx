'use client'

import { useState } from 'react'
import { ExportConfig, LeadFilters } from '@/types/lead'
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { Label } from '@/components/ui/label'
import { Checkbox } from '@/components/ui/checkbox'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { LeadExportService } from '@/lib/lead-export'
import { Download, FileText, FileSpreadsheet, Code } from 'lucide-react'

interface ExportModalProps {
  isOpen: boolean
  onClose: () => void
  currentFilters: LeadFilters
  totalLeads: number
  onExport: (config: ExportConfig) => void
}

export function ExportModal({
  isOpen,
  onClose,
  currentFilters,
  totalLeads,
  onExport
}: ExportModalProps) {
  const [exportConfig, setExportConfig] = useState<ExportConfig>({
    format: 'csv',
    fields: [
      'username',
      'post_title',
      'subreddit',
      'lead_score',
      'status',
      'priority',
      'discovered_at',
      'reddit_url'
    ],
    filters: currentFilters,
    include_ai_suggestions: false,
    include_post_content: false
  })

  const availableFields = LeadExportService.getAvailableFields()

  const handleFieldToggle = (fieldValue: string, checked: boolean) => {
    setExportConfig(prev => ({
      ...prev,
      fields: checked
        ? [...prev.fields, fieldValue]
        : prev.fields.filter(f => f !== fieldValue)
    }))
  }

  const handleExport = () => {
    onExport(exportConfig)
    onClose()
  }

  const getFormatIcon = (format: ExportConfig['format']) => {
    switch (format) {
      case 'csv':
        return <FileSpreadsheet className="w-4 h-4" />
      case 'xlsx':
        return <FileSpreadsheet className="w-4 h-4" />
      case 'json':
        return <Code className="w-4 h-4" />
      default:
        return <FileText className="w-4 h-4" />
    }
  }

  const hasActiveFilters = currentFilters.status.length > 0 ||
                          currentFilters.priority.length > 0 ||
                          currentFilters.subreddits.length > 0 ||
                          currentFilters.search.length > 0 ||
                          currentFilters.date_range.start ||
                          currentFilters.date_range.end

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Download className="w-5 h-5" />
            Export Leads
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-6">
          {/* Export Summary */}
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Export Summary</CardTitle>
              <CardDescription>
                {totalLeads} leads will be exported
                {hasActiveFilters && " (filtered results)"}
              </CardDescription>
            </CardHeader>
            {hasActiveFilters && (
              <CardContent>
                <div className="space-y-2">
                  <div className="text-sm font-medium">Active Filters:</div>
                  <div className="flex flex-wrap gap-2">
                    {currentFilters.status.map((status) => (
                      <Badge key={status} variant="secondary" className="text-xs">
                        Status: {status}
                      </Badge>
                    ))}
                    {currentFilters.priority.map((priority) => (
                      <Badge key={priority} variant="secondary" className="text-xs">
                        Priority: {priority}
                      </Badge>
                    ))}
                    {currentFilters.subreddits.map((subreddit) => (
                      <Badge key={subreddit} variant="secondary" className="text-xs">
                        {subreddit}
                      </Badge>
                    ))}
                    {currentFilters.search && (
                      <Badge variant="secondary" className="text-xs">
                        Search: "{currentFilters.search}"
                      </Badge>
                    )}
                  </div>
                </div>
              </CardContent>
            )}
          </Card>

          {/* Format Selection */}
          <div className="space-y-3">
            <Label className="text-sm font-medium">Export Format</Label>
            <div className="grid grid-cols-3 gap-3">
              {[
                { value: 'csv', label: 'CSV', description: 'Comma-separated values' },
                { value: 'xlsx', label: 'Excel', description: 'Microsoft Excel format' },
                { value: 'json', label: 'JSON', description: 'JavaScript Object Notation' }
              ].map((format) => (
                <Card
                  key={format.value}
                  className={`cursor-pointer transition-all duration-200 ${
                    exportConfig.format === format.value
                      ? 'ring-2 ring-primary bg-primary/5'
                      : 'hover:bg-muted/50'
                  }`}
                  onClick={() => setExportConfig(prev => ({ ...prev, format: format.value as ExportConfig['format'] }))}
                >
                  <CardContent className="pt-4">
                    <div className="text-center space-y-2">
                      {getFormatIcon(format.value as ExportConfig['format'])}
                      <div>
                        <div className="font-medium">{format.label}</div>
                        <div className="text-xs text-muted-foreground">{format.description}</div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Field Selection */}
          <div className="space-y-3">
            <Label className="text-sm font-medium">
              Fields to Include ({exportConfig.fields.length} selected)
            </Label>
            <div className="grid gap-2 max-h-48 overflow-y-auto border rounded-md p-3">
              {availableFields.map((field) => (
                <div key={field.value} className="flex items-center space-x-2">
                  <Checkbox
                    id={field.value}
                    checked={exportConfig.fields.includes(field.value)}
                    onCheckedChange={(checked) => handleFieldToggle(field.value, !!checked)}
                  />
                  <Label
                    htmlFor={field.value}
                    className="text-sm font-normal cursor-pointer"
                  >
                    {field.label}
                  </Label>
                </div>
              ))}
            </div>

            {/* Quick Select Buttons */}
            <div className="flex gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setExportConfig(prev => ({
                  ...prev,
                  fields: availableFields.map(f => f.value)
                }))}
              >
                Select All
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => setExportConfig(prev => ({
                  ...prev,
                  fields: ['username', 'post_title', 'lead_score', 'status', 'reddit_url']
                }))}
              >
                Essential Fields
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => setExportConfig(prev => ({ ...prev, fields: [] }))}
              >
                Clear All
              </Button>
            </div>
          </div>

          {/* Additional Options */}
          <div className="space-y-4">
            <Label className="text-sm font-medium">Additional Options</Label>

            <div className="space-y-3">
              <div className="flex items-center space-x-2">
                <Checkbox
                  id="include-post-content"
                  checked={exportConfig.include_post_content}
                  onCheckedChange={(checked) =>
                    setExportConfig(prev => ({ ...prev, include_post_content: !!checked }))
                  }
                />
                <Label htmlFor="include-post-content" className="text-sm font-normal">
                  Include full post content
                  <span className="text-muted-foreground ml-1">(may increase file size significantly)</span>
                </Label>
              </div>

              <div className="flex items-center space-x-2">
                <Checkbox
                  id="include-ai-suggestions"
                  checked={exportConfig.include_ai_suggestions}
                  onCheckedChange={(checked) =>
                    setExportConfig(prev => ({ ...prev, include_ai_suggestions: !!checked }))
                  }
                />
                <Label htmlFor="include-ai-suggestions" className="text-sm font-normal">
                  Include AI response suggestions
                  <span className="text-muted-foreground ml-1">(adds multiple columns per lead)</span>
                </Label>
              </div>
            </div>
          </div>

          {/* Export Preview */}
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Export Preview</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-sm space-y-2">
                <div className="flex justify-between">
                  <span>Format:</span>
                  <span className="font-medium capitalize">{exportConfig.format.toUpperCase()}</span>
                </div>
                <div className="flex justify-between">
                  <span>Fields:</span>
                  <span className="font-medium">{exportConfig.fields.length} columns</span>
                </div>
                <div className="flex justify-between">
                  <span>Leads:</span>
                  <span className="font-medium">{totalLeads} rows</span>
                </div>
                <div className="flex justify-between">
                  <span>Post Content:</span>
                  <span className="font-medium">{exportConfig.include_post_content ? 'Included' : 'Not included'}</span>
                </div>
                <div className="flex justify-between">
                  <span>AI Suggestions:</span>
                  <span className="font-medium">{exportConfig.include_ai_suggestions ? 'Included' : 'Not included'}</span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Action Buttons */}
          <div className="flex justify-end space-x-2 pt-4 border-t">
            <Button variant="outline" onClick={onClose}>
              Cancel
            </Button>
            <Button
              onClick={handleExport}
              disabled={exportConfig.fields.length === 0}
            >
              <Download className="w-4 h-4 mr-2" />
              Export {totalLeads} Leads
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
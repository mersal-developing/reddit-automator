import { Lead, ExportConfig, LeadFilters } from '@/types/lead'

export class LeadExportService {
  static async exportLeads(leads: Lead[], config: ExportConfig): Promise<void> {
    const filteredLeads = this.filterLeads(leads, config.filters)
    const processedData = this.processLeadsForExport(filteredLeads, config)

    switch (config.format) {
      case 'csv':
        this.downloadCSV(processedData, 'leads.csv')
        break
      case 'json':
        this.downloadJSON(processedData, 'leads.json')
        break
      case 'xlsx':
        // For XLSX, we'll fall back to CSV for now
        // In a real implementation, you'd use a library like xlsx or exceljs
        this.downloadCSV(processedData, 'leads.csv')
        break
    }
  }

  private static filterLeads(leads: Lead[], filters: LeadFilters): Lead[] {
    return leads.filter(lead => {
      // Status filter
      if (filters.status.length > 0 && !filters.status.includes(lead.status)) {
        return false
      }

      // Priority filter
      if (filters.priority.length > 0 && !filters.priority.includes(lead.priority)) {
        return false
      }

      // Subreddit filter
      if (filters.subreddits.length > 0 && !filters.subreddits.includes(lead.post.subreddit)) {
        return false
      }

      // Search filter
      if (filters.search) {
        const searchTerm = filters.search.toLowerCase()
        const searchable = [
          lead.post.title,
          lead.post.content,
          lead.user.username,
          lead.notes
        ].join(' ').toLowerCase()

        if (!searchable.includes(searchTerm)) {
          return false
        }
      }

      // Score range filter
      if (filters.score_range.min !== undefined && lead.lead_score.overall_score < filters.score_range.min) {
        return false
      }
      if (filters.score_range.max !== undefined && lead.lead_score.overall_score > filters.score_range.max) {
        return false
      }

      // Date range filter
      if (filters.date_range.start || filters.date_range.end) {
        const leadDate = new Date(lead.discovered_at)
        if (filters.date_range.start && leadDate < new Date(filters.date_range.start)) {
          return false
        }
        if (filters.date_range.end && leadDate > new Date(filters.date_range.end)) {
          return false
        }
      }

      return true
    })
  }

  private static processLeadsForExport(leads: Lead[], config: ExportConfig): any[] {
    return leads.map(lead => {
      const baseData: any = {}

      // Add selected fields
      config.fields.forEach(field => {
        switch (field) {
          case 'id':
            baseData['Lead ID'] = lead.id
            break
          case 'username':
            baseData['Username'] = lead.user.username
            break
          case 'post_title':
            baseData['Post Title'] = lead.post.title
            break
          case 'subreddit':
            baseData['Subreddit'] = lead.post.subreddit
            break
          case 'lead_score':
            baseData['Lead Score'] = lead.lead_score.overall_score
            break
          case 'relevance_score':
            baseData['Relevance Score'] = lead.lead_score.relevance_score
            break
          case 'intent_score':
            baseData['Intent Score'] = lead.lead_score.intent_score
            break
          case 'engagement_score':
            baseData['Engagement Score'] = lead.lead_score.engagement_score
            break
          case 'user_quality_score':
            baseData['User Quality Score'] = lead.lead_score.user_quality_score
            break
          case 'status':
            baseData['Status'] = lead.status
            break
          case 'priority':
            baseData['Priority'] = lead.priority
            break
          case 'post_score':
            baseData['Post Score'] = lead.post.score
            break
          case 'post_comments':
            baseData['Comments'] = lead.post.num_comments
            break
          case 'user_karma':
            baseData['User Karma'] = lead.user.comment_karma + lead.user.link_karma
            break
          case 'discovered_at':
            baseData['Discovered At'] = new Date(lead.discovered_at).toLocaleDateString()
            break
          case 'reddit_url':
            baseData['Reddit URL'] = lead.post.url
            break
          case 'matched_keywords':
            baseData['Matched Keywords'] = lead.post.matched_keywords.join(', ')
            break
          case 'tags':
            baseData['Tags'] = lead.tags.join(', ')
            break
          case 'notes':
            baseData['Notes'] = lead.notes || ''
            break
        }
      })

      // Add post content if requested
      if (config.include_post_content) {
        baseData['Post Content'] = lead.post.content
      }

      // Add AI suggestions if requested
      if (config.include_ai_suggestions) {
        lead.ai_suggestions.forEach((suggestion, index) => {
          baseData[`AI Suggestion ${index + 1} (${suggestion.response_type})`] = suggestion.content
          baseData[`AI Suggestion ${index + 1} Confidence`] = `${Math.round(suggestion.confidence_score * 100)}%`
        })
      }

      return baseData
    })
  }

  private static downloadCSV(data: any[], filename: string): void {
    if (data.length === 0) return

    const headers = Object.keys(data[0])
    const csvContent = [
      headers.join(','),
      ...data.map(row =>
        headers.map(header => {
          const value = row[header] || ''
          // Escape quotes and wrap in quotes if contains comma, quote, or newline
          return typeof value === 'string' && (value.includes(',') || value.includes('"') || value.includes('\n'))
            ? `"${value.replace(/"/g, '""')}"`
            : value
        }).join(',')
      )
    ].join('\n')

    this.downloadFile(csvContent, filename, 'text/csv')
  }

  private static downloadJSON(data: any[], filename: string): void {
    const jsonContent = JSON.stringify(data, null, 2)
    this.downloadFile(jsonContent, filename, 'application/json')
  }

  private static downloadFile(content: string, filename: string, mimeType: string): void {
    const blob = new Blob([content], { type: mimeType })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')

    link.href = url
    link.download = filename
    document.body.appendChild(link)
    link.click()

    document.body.removeChild(link)
    URL.revokeObjectURL(url)
  }

  static getAvailableFields(): Array<{ value: string; label: string }> {
    return [
      { value: 'id', label: 'Lead ID' },
      { value: 'username', label: 'Username' },
      { value: 'post_title', label: 'Post Title' },
      { value: 'subreddit', label: 'Subreddit' },
      { value: 'lead_score', label: 'Lead Score' },
      { value: 'relevance_score', label: 'Relevance Score' },
      { value: 'intent_score', label: 'Intent Score' },
      { value: 'engagement_score', label: 'Engagement Score' },
      { value: 'user_quality_score', label: 'User Quality Score' },
      { value: 'status', label: 'Status' },
      { value: 'priority', label: 'Priority' },
      { value: 'post_score', label: 'Post Score' },
      { value: 'post_comments', label: 'Comments' },
      { value: 'user_karma', label: 'User Karma' },
      { value: 'discovered_at', label: 'Discovered At' },
      { value: 'reddit_url', label: 'Reddit URL' },
      { value: 'matched_keywords', label: 'Matched Keywords' },
      { value: 'tags', label: 'Tags' },
      { value: 'notes', label: 'Notes' }
    ]
  }
}
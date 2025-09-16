'use client'

import { useState, useMemo } from 'react'
import { Lead, LeadFilters, LeadStats, ExportConfig } from '@/types/lead'
import { sampleLeads, sampleLeadStats } from '@/data/leads'
import { LeadExportService } from '@/lib/lead-export'

export function useLeads() {
  const [leads, setLeads] = useState<Lead[]>(sampleLeads)
  const [filters, setFilters] = useState<LeadFilters>({
    status: [],
    priority: [],
    subreddits: [],
    date_range: {},
    score_range: { min: 0, max: 100 },
    search: '',
    sort_by: 'score',
    sort_order: 'desc'
  })

  const filteredLeads = useMemo(() => {
    let filtered = leads.filter(lead => {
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
          lead.notes || ''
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

    // Apply sorting
    filtered.sort((a, b) => {
      let valueA: any, valueB: any

      switch (filters.sort_by) {
        case 'score':
          valueA = a.lead_score.overall_score
          valueB = b.lead_score.overall_score
          break
        case 'date':
          valueA = new Date(a.discovered_at).getTime()
          valueB = new Date(b.discovered_at).getTime()
          break
        case 'engagement':
          valueA = a.post.score + a.post.num_comments
          valueB = b.post.score + b.post.num_comments
          break
        case 'relevance':
          valueA = a.lead_score.relevance_score
          valueB = b.lead_score.relevance_score
          break
        default:
          return 0
      }

      if (filters.sort_order === 'asc') {
        return valueA - valueB
      } else {
        return valueB - valueA
      }
    })

    return filtered
  }, [leads, filters])

  const availableSubreddits = useMemo(() => {
    const subreddits = new Set(leads.map(lead => lead.post.subreddit))
    return Array.from(subreddits).sort()
  }, [leads])

  const leadStats = useMemo((): LeadStats => {
    const stats = {
      total_leads: leads.length,
      new_leads: leads.filter(l => l.status === 'new').length,
      contacted_leads: leads.filter(l => l.status === 'contacted').length,
      qualified_leads: leads.filter(l => l.status === 'qualified').length,
      converted_leads: leads.filter(l => l.status === 'converted').length,
      conversion_rate: 0,
      avg_lead_score: 0,
      top_subreddits: [] as Array<{ subreddit: string; count: number; avg_score: number }>,
      leads_by_priority: {
        high: leads.filter(l => l.priority === 'high').length,
        medium: leads.filter(l => l.priority === 'medium').length,
        low: leads.filter(l => l.priority === 'low').length
      }
    }

    stats.conversion_rate = stats.total_leads > 0 ? (stats.converted_leads / stats.total_leads) * 100 : 0
    stats.avg_lead_score = leads.length > 0
      ? leads.reduce((sum, lead) => sum + lead.lead_score.overall_score, 0) / leads.length
      : 0

    // Calculate top subreddits
    const subredditStats = availableSubreddits.map(subreddit => {
      const subredditLeads = leads.filter(l => l.post.subreddit === subreddit)
      return {
        subreddit,
        count: subredditLeads.length,
        avg_score: subredditLeads.reduce((sum, lead) => sum + lead.lead_score.overall_score, 0) / subredditLeads.length
      }
    }).sort((a, b) => b.count - a.count).slice(0, 5)

    stats.top_subreddits = subredditStats

    return stats
  }, [leads, availableSubreddits])

  const updateLeadStatus = (id: string, status: Lead['status']) => {
    setLeads(prev => prev.map(lead =>
      lead.id === id
        ? {
            ...lead,
            status,
            last_updated: new Date().toISOString(),
            contacted_at: status === 'contacted' ? new Date().toISOString() : lead.contacted_at,
            converted_at: status === 'converted' ? new Date().toISOString() : lead.converted_at
          }
        : lead
    ))
  }

  const updateLeadPriority = (id: string, priority: Lead['priority']) => {
    setLeads(prev => prev.map(lead =>
      lead.id === id
        ? { ...lead, priority, last_updated: new Date().toISOString() }
        : lead
    ))
  }

  const addLeadNote = (id: string, note: string) => {
    setLeads(prev => prev.map(lead =>
      lead.id === id
        ? { ...lead, notes: lead.notes ? `${lead.notes}\n\n${note}` : note, last_updated: new Date().toISOString() }
        : lead
    ))
  }

  const contactLead = (id: string, message: string) => {
    // In a real app, this would send the message via Reddit API
    console.log(`Contacting lead ${id} with message:`, message)
    updateLeadStatus(id, 'contacted')
  }

  const exportLeads = (config: ExportConfig) => {
    LeadExportService.exportLeads(filteredLeads, {
      ...config,
      filters // Use current filters
    })
  }

  return {
    leads: filteredLeads,
    allLeads: leads,
    filters,
    setFilters,
    leadStats,
    availableSubreddits,
    updateLeadStatus,
    updateLeadPriority,
    addLeadNote,
    contactLead,
    exportLeads
  }
}
'use client'

import { useState, useMemo } from 'react'
import { RedditTemplate, TemplateFilters } from '@/types/template'
import { sampleTemplates } from '@/data/templates'

export function useTemplates() {
  const [templates, setTemplates] = useState<RedditTemplate[]>(sampleTemplates)
  const [favorites, setFavorites] = useState<Set<string>>(new Set())
  const [filters, setFilters] = useState<TemplateFilters>({
    categories: [],
    difficulty: [],
    tags: [],
    search: '',
    showFavoritesOnly: false,
    sortBy: 'popularity'
  })

  const toggleFavorite = (id: string) => {
    const newFavorites = new Set(favorites)
    if (newFavorites.has(id)) {
      newFavorites.delete(id)
    } else {
      newFavorites.add(id)
    }
    setFavorites(newFavorites)

    // Update templates with favorite status
    setTemplates(prev => prev.map(template => ({
      ...template,
      isFavorited: template.id === id ? !template.isFavorited : template.isFavorited
    })))
  }

  const filteredTemplates = useMemo(() => {
    let filtered = templates.map(template => ({
      ...template,
      isFavorited: favorites.has(template.id)
    }))

    // Apply search filter
    if (filters.search) {
      const searchTerm = filters.search.toLowerCase()
      filtered = filtered.filter(template =>
        template.title.toLowerCase().includes(searchTerm) ||
        template.description.toLowerCase().includes(searchTerm) ||
        template.tags.some(tag => tag.toLowerCase().includes(searchTerm))
      )
    }

    // Apply category filter
    if (filters.categories.length > 0) {
      filtered = filtered.filter(template =>
        filters.categories.includes(template.category)
      )
    }

    // Apply difficulty filter
    if (filters.difficulty.length > 0) {
      filtered = filtered.filter(template =>
        filters.difficulty.includes(template.difficulty)
      )
    }

    // Apply tags filter
    if (filters.tags.length > 0) {
      filtered = filtered.filter(template =>
        filters.tags.some(tag => template.tags.includes(tag))
      )
    }

    // Apply favorites filter
    if (filters.showFavoritesOnly) {
      filtered = filtered.filter(template => template.isFavorited)
    }

    // Apply sorting
    switch (filters.sortBy) {
      case 'engagement':
        filtered.sort((a, b) => b.estimatedEngagement - a.estimatedEngagement)
        break
      case 'created':
        filtered.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
        break
      case 'alphabetical':
        filtered.sort((a, b) => a.title.localeCompare(b.title))
        break
      case 'popularity':
      default:
        filtered.sort((a, b) => (b.isPopular ? 1 : 0) - (a.isPopular ? 1 : 0))
        break
    }

    return filtered
  }, [templates, favorites, filters])

  const availableTags = useMemo(() => {
    const tagSet = new Set<string>()
    templates.forEach(template => {
      template.tags.forEach(tag => tagSet.add(tag))
    })
    return Array.from(tagSet).sort()
  }, [templates])

  const templateStats = useMemo(() => ({
    total: templates.length,
    favorites: favorites.size,
    categories: {
      ama: templates.filter(t => t.category === 'ama').length,
      'product-launch': templates.filter(t => t.category === 'product-launch').length,
      story: templates.filter(t => t.category === 'story').length,
      question: templates.filter(t => t.category === 'question').length
    }
  }), [templates, favorites])

  return {
    templates: filteredTemplates,
    allTemplates: templates,
    filters,
    setFilters,
    favorites,
    toggleFavorite,
    availableTags,
    templateStats
  }
}
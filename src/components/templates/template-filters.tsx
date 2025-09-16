'use client'

import { TemplateFilters, TemplateCategory } from '@/types/template'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Search, Filter, X, Heart } from 'lucide-react'
import { cn } from '@/lib/utils'

interface TemplateFiltersProps {
  filters: TemplateFilters
  onFiltersChange: (filters: TemplateFilters) => void
  availableTags: string[]
}

const categories: { value: TemplateCategory; label: string }[] = [
  { value: 'ama', label: 'AMA' },
  { value: 'product-launch', label: 'Product Launch' },
  { value: 'story', label: 'Story' },
  { value: 'question', label: 'Question' }
]

const difficulties = [
  { value: 'beginner', label: 'Beginner' },
  { value: 'intermediate', label: 'Intermediate' },
  { value: 'advanced', label: 'Advanced' }
]

export function TemplateFiltersComponent({ filters, onFiltersChange, availableTags }: TemplateFiltersProps) {
  const updateFilters = (updates: Partial<TemplateFilters>) => {
    onFiltersChange({ ...filters, ...updates })
  }

  const toggleCategory = (category: TemplateCategory) => {
    const newCategories = filters.categories.includes(category)
      ? filters.categories.filter(c => c !== category)
      : [...filters.categories, category]
    updateFilters({ categories: newCategories })
  }

  const toggleDifficulty = (difficulty: 'beginner' | 'intermediate' | 'advanced') => {
    const newDifficulties = filters.difficulty.includes(difficulty)
      ? filters.difficulty.filter(d => d !== difficulty)
      : [...filters.difficulty, difficulty]
    updateFilters({ difficulty: newDifficulties })
  }

  const toggleTag = (tag: string) => {
    const newTags = filters.tags.includes(tag)
      ? filters.tags.filter(t => t !== tag)
      : [...filters.tags, tag]
    updateFilters({ tags: newTags })
  }

  const clearAllFilters = () => {
    updateFilters({
      categories: [],
      difficulty: [],
      tags: [],
      search: '',
      showFavoritesOnly: false
    })
  }

  const hasActiveFilters = filters.categories.length > 0 ||
                          filters.difficulty.length > 0 ||
                          filters.tags.length > 0 ||
                          filters.search.length > 0 ||
                          filters.showFavoritesOnly

  return (
    <div className="space-y-4 p-4 bg-card rounded-lg border">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Filter className="w-4 h-4" />
          <h3 className="font-medium">Filters</h3>
        </div>
        {hasActiveFilters && (
          <Button variant="ghost" size="sm" onClick={clearAllFilters}>
            <X className="w-4 h-4 mr-2" />
            Clear All
          </Button>
        )}
      </div>

      <div className="grid gap-4">
        {/* Search */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
          <Input
            placeholder="Search templates..."
            value={filters.search}
            onChange={(e) => updateFilters({ search: e.target.value })}
            className="pl-10"
          />
        </div>

        {/* Sort By */}
        <div className="space-y-2">
          <label className="text-sm font-medium">Sort By</label>
          <Select value={filters.sortBy} onValueChange={(value: any) => updateFilters({ sortBy: value })}>
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="popularity">Popularity</SelectItem>
              <SelectItem value="engagement">Engagement Rate</SelectItem>
              <SelectItem value="created">Date Created</SelectItem>
              <SelectItem value="alphabetical">Alphabetical</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Favorites Toggle */}
        <div className="flex items-center justify-between">
          <label className="text-sm font-medium">Show Favorites Only</label>
          <Button
            variant={filters.showFavoritesOnly ? "default" : "outline"}
            size="sm"
            onClick={() => updateFilters({ showFavoritesOnly: !filters.showFavoritesOnly })}
          >
            <Heart className={cn("w-4 h-4 mr-2", filters.showFavoritesOnly && "fill-current")} />
            {filters.showFavoritesOnly ? "On" : "Off"}
          </Button>
        </div>

        {/* Categories */}
        <div className="space-y-2">
          <label className="text-sm font-medium">Categories</label>
          <div className="flex flex-wrap gap-2">
            {categories.map((category) => (
              <Button
                key={category.value}
                variant={filters.categories.includes(category.value) ? "default" : "outline"}
                size="sm"
                onClick={() => toggleCategory(category.value)}
              >
                {category.label}
              </Button>
            ))}
          </div>
        </div>

        {/* Difficulty */}
        <div className="space-y-2">
          <label className="text-sm font-medium">Difficulty</label>
          <div className="flex flex-wrap gap-2">
            {difficulties.map((difficulty) => (
              <Button
                key={difficulty.value}
                variant={filters.difficulty.includes(difficulty.value as any) ? "default" : "outline"}
                size="sm"
                onClick={() => toggleDifficulty(difficulty.value as any)}
              >
                {difficulty.label}
              </Button>
            ))}
          </div>
        </div>

        {/* Tags */}
        <div className="space-y-2">
          <label className="text-sm font-medium">Tags</label>
          <div className="flex flex-wrap gap-2 max-h-32 overflow-y-auto">
            {availableTags.slice(0, 20).map((tag) => (
              <Badge
                key={tag}
                variant={filters.tags.includes(tag) ? "default" : "outline"}
                className="cursor-pointer hover:bg-primary/10"
                onClick={() => toggleTag(tag)}
              >
                #{tag}
              </Badge>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
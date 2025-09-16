export type TemplateCategory = 'ama' | 'product-launch' | 'story' | 'question'

export interface EngagementTip {
  id: string
  tip: string
  category: 'timing' | 'content' | 'community' | 'follow-up'
}

export interface ContentFramework {
  hook: string
  body: string[]
  callToAction: string
  structure: string[]
}

export interface RedditTemplate {
  id: string
  title: string
  category: TemplateCategory
  description: string
  titleStructure: string
  contentFramework: ContentFramework
  engagementTips: EngagementTip[]
  tags: string[]
  difficulty: 'beginner' | 'intermediate' | 'advanced'
  estimatedEngagement: number
  createdAt: string
  updatedAt: string
  isFavorited?: boolean
  isPopular?: boolean
}

export interface TemplateFilters {
  categories: TemplateCategory[]
  difficulty: ('beginner' | 'intermediate' | 'advanced')[]
  tags: string[]
  search: string
  showFavoritesOnly: boolean
  sortBy: 'created' | 'engagement' | 'popularity' | 'alphabetical'
}
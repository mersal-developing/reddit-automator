'use client'

import { RedditTemplate } from '@/types/template'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Heart, Star, TrendingUp, Clock, Eye } from 'lucide-react'
import { cn } from '@/lib/utils'

interface TemplateCardProps {
  template: RedditTemplate
  onFavorite?: (id: string) => void
  onPreview?: (template: RedditTemplate) => void
  onUseTemplate?: (template: RedditTemplate) => void
}

const categoryColors = {
  ama: 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200',
  'product-launch': 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200',
  story: 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200',
  question: 'bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200'
}

const difficultyColors = {
  beginner: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200',
  intermediate: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200',
  advanced: 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200'
}

export function TemplateCard({ template, onFavorite, onPreview, onUseTemplate }: TemplateCardProps) {
  return (
    <Card className="group hover:shadow-md transition-shadow duration-200">
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-2">
              <Badge className={cn('text-xs', categoryColors[template.category])}>
                {template.category.replace('-', ' ').toUpperCase()}
              </Badge>
              <Badge variant="outline" className={cn('text-xs', difficultyColors[template.difficulty])}>
                {template.difficulty}
              </Badge>
              {template.isPopular && (
                <Badge variant="outline" className="text-xs">
                  <TrendingUp className="w-3 h-3 mr-1" />
                  Popular
                </Badge>
              )}
            </div>
            <CardTitle className="text-lg leading-tight">{template.title}</CardTitle>
          </div>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => onFavorite?.(template.id)}
            className="opacity-0 group-hover:opacity-100 transition-opacity"
          >
            <Heart
              className={cn(
                'w-4 h-4',
                template.isFavorited ? 'fill-red-500 text-red-500' : 'text-gray-500'
              )}
            />
          </Button>
        </div>
        <CardDescription className="text-sm">
          {template.description}
        </CardDescription>
      </CardHeader>
      <CardContent className="pt-0">
        <div className="space-y-3">
          <div className="flex items-center gap-4 text-sm text-muted-foreground">
            <div className="flex items-center gap-1">
              <Star className="w-4 h-4" />
              <span>{template.estimatedEngagement}% engagement</span>
            </div>
            <div className="flex items-center gap-1">
              <Clock className="w-4 h-4" />
              <span>{new Date(template.createdAt).toLocaleDateString()}</span>
            </div>
          </div>

          <div className="flex flex-wrap gap-1">
            {template.tags.slice(0, 3).map((tag) => (
              <Badge key={tag} variant="secondary" className="text-xs">
                #{tag}
              </Badge>
            ))}
            {template.tags.length > 3 && (
              <Badge variant="secondary" className="text-xs">
                +{template.tags.length - 3} more
              </Badge>
            )}
          </div>

          <div className="flex gap-2 pt-2">
            <Button
              variant="outline"
              size="sm"
              className="flex-1"
              onClick={() => onPreview?.(template)}
            >
              <Eye className="w-4 h-4 mr-2" />
              Preview
            </Button>
            <Button
              size="sm"
              className="flex-1"
              onClick={() => onUseTemplate?.(template)}
            >
              Use Template
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
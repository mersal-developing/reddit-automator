'use client'

import { RedditTemplate } from '@/types/template'
import { TemplateCard } from './template-card'

interface TemplateGridProps {
  templates: RedditTemplate[]
  onFavorite?: (id: string) => void
  onPreview?: (template: RedditTemplate) => void
  onUseTemplate?: (template: RedditTemplate) => void
}

export function TemplateGrid({ templates, onFavorite, onPreview, onUseTemplate }: TemplateGridProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {templates.map((template) => (
        <TemplateCard
          key={template.id}
          template={template}
          onFavorite={onFavorite}
          onPreview={onPreview}
          onUseTemplate={onUseTemplate}
        />
      ))}
    </div>
  )
}
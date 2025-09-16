'use client'

import { useState } from 'react'
import { RedditTemplate } from '@/types/template'
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Textarea } from '@/components/ui/textarea'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Separator } from '@/components/ui/separator'
import { Heart, Copy, Edit, Eye, Star, Clock, TrendingUp } from 'lucide-react'
import { cn } from '@/lib/utils'

interface TemplatePreviewModalProps {
  template: RedditTemplate | null
  isOpen: boolean
  onClose: () => void
  onFavorite?: (id: string) => void
  onUseTemplate?: (template: RedditTemplate, customizations?: any) => void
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

export function TemplatePreviewModal({ template, isOpen, onClose, onFavorite, onUseTemplate }: TemplatePreviewModalProps) {
  const [customTitle, setCustomTitle] = useState('')
  const [customContent, setCustomContent] = useState('')
  const [isEditing, setIsEditing] = useState(false)

  if (!template) return null

  const handleUseTemplate = () => {
    onUseTemplate?.(template, {
      customTitle: customTitle || template.titleStructure,
      customContent: customContent || template.contentFramework.hook
    })
    onClose()
  }

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text)
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-hidden">
        <DialogHeader>
          <div className="flex items-start justify-between">
            <div className="space-y-2">
              <DialogTitle className="text-xl">{template.title}</DialogTitle>
              <div className="flex items-center gap-2">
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
            </div>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => onFavorite?.(template.id)}
            >
              <Heart
                className={cn(
                  'w-4 h-4',
                  template.isFavorited ? 'fill-red-500 text-red-500' : 'text-gray-500'
                )}
              />
            </Button>
          </div>
        </DialogHeader>

        <Tabs defaultValue="preview" className="flex-1 overflow-hidden">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="preview" className="flex items-center gap-2">
              <Eye className="w-4 h-4" />
              Preview
            </TabsTrigger>
            <TabsTrigger value="customize" className="flex items-center gap-2">
              <Edit className="w-4 h-4" />
              Customize
            </TabsTrigger>
            <TabsTrigger value="tips" className="flex items-center gap-2">
              <Star className="w-4 h-4" />
              Tips
            </TabsTrigger>
          </TabsList>

          <div className="mt-4 overflow-y-auto max-h-[calc(90vh-12rem)]">
            <TabsContent value="preview" className="space-y-6">
              <div className="grid gap-6">
                <div className="flex items-center gap-4 text-sm text-muted-foreground">
                  <div className="flex items-center gap-1">
                    <Star className="w-4 h-4" />
                    <span>{template.estimatedEngagement}% estimated engagement</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Clock className="w-4 h-4" />
                    <span>Created {new Date(template.createdAt).toLocaleDateString()}</span>
                  </div>
                </div>

                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Title Structure</CardTitle>
                    <CardDescription>Framework for creating compelling titles</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="bg-muted p-4 rounded-lg relative">
                      <p className="font-mono text-sm">{template.titleStructure}</p>
                      <Button
                        variant="ghost"
                        size="sm"
                        className="absolute top-2 right-2"
                        onClick={() => copyToClipboard(template.titleStructure)}
                      >
                        <Copy className="w-4 h-4" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Content Framework</CardTitle>
                    <CardDescription>Structured approach to content creation</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <Label className="text-sm font-medium text-muted-foreground">Hook</Label>
                      <div className="bg-muted p-3 rounded-lg relative mt-1">
                        <p className="text-sm">{template.contentFramework.hook}</p>
                        <Button
                          variant="ghost"
                          size="sm"
                          className="absolute top-2 right-2"
                          onClick={() => copyToClipboard(template.contentFramework.hook)}
                        >
                          <Copy className="w-3 h-3" />
                        </Button>
                      </div>
                    </div>

                    <div>
                      <Label className="text-sm font-medium text-muted-foreground">Body Structure</Label>
                      <div className="bg-muted p-3 rounded-lg mt-1">
                        <ul className="list-disc list-inside space-y-1 text-sm">
                          {template.contentFramework.body.map((item, index) => (
                            <li key={index}>{item}</li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <div>
                      <Label className="text-sm font-medium text-muted-foreground">Call to Action</Label>
                      <div className="bg-muted p-3 rounded-lg relative mt-1">
                        <p className="text-sm">{template.contentFramework.callToAction}</p>
                        <Button
                          variant="ghost"
                          size="sm"
                          className="absolute top-2 right-2"
                          onClick={() => copyToClipboard(template.contentFramework.callToAction)}
                        >
                          <Copy className="w-3 h-3" />
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <div className="flex flex-wrap gap-2">
                  {template.tags.map((tag) => (
                    <Badge key={tag} variant="secondary">
                      #{tag}
                    </Badge>
                  ))}
                </div>
              </div>
            </TabsContent>

            <TabsContent value="customize" className="space-y-6">
              <div className="grid gap-6">
                <div>
                  <Label htmlFor="custom-title">Custom Title</Label>
                  <Input
                    id="custom-title"
                    placeholder={template.titleStructure}
                    value={customTitle}
                    onChange={(e) => setCustomTitle(e.target.value)}
                    className="mt-2"
                  />
                  <p className="text-xs text-muted-foreground mt-1">
                    Customize the title based on the structure above
                  </p>
                </div>

                <div>
                  <Label htmlFor="custom-content">Custom Content</Label>
                  <Textarea
                    id="custom-content"
                    placeholder={`${template.contentFramework.hook}\n\n[Your content based on the framework...]\n\n${template.contentFramework.callToAction}`}
                    value={customContent}
                    onChange={(e) => setCustomContent(e.target.value)}
                    className="mt-2 min-h-[200px]"
                  />
                  <p className="text-xs text-muted-foreground mt-1">
                    Use the content framework as a guide for your post
                  </p>
                </div>

                <Card>
                  <CardHeader>
                    <CardTitle className="text-base">Quick Reference</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2 text-sm">
                      <p><strong>Structure:</strong></p>
                      <ul className="list-disc list-inside space-y-1 text-muted-foreground">
                        {template.contentFramework.structure.map((item, index) => (
                          <li key={index}>{item}</li>
                        ))}
                      </ul>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            <TabsContent value="tips" className="space-y-4">
              <div className="grid gap-4">
                {Object.entries(
                  template.engagementTips.reduce((acc, tip) => {
                    if (!acc[tip.category]) acc[tip.category] = []
                    acc[tip.category].push(tip)
                    return acc
                  }, {} as Record<string, typeof template.engagementTips>)
                ).map(([category, tips]) => (
                  <Card key={category}>
                    <CardHeader>
                      <CardTitle className="text-base capitalize">{category} Tips</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <ul className="space-y-2">
                        {tips.map((tip) => (
                          <li key={tip.id} className="flex items-start gap-2 text-sm">
                            <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0" />
                            <span>{tip.tip}</span>
                          </li>
                        ))}
                      </ul>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>
          </div>
        </Tabs>

        <Separator />

        <div className="flex items-center justify-between">
          <div className="text-sm text-muted-foreground">
            {template.description}
          </div>
          <div className="flex gap-2">
            <Button variant="outline" onClick={onClose}>
              Close
            </Button>
            <Button onClick={handleUseTemplate}>
              Use Template
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
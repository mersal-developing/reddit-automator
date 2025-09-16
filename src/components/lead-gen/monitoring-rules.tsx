'use client'

import { useState } from 'react'
import { MonitoringRule } from '@/types/lead'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Badge } from '@/components/ui/badge'
import { Switch } from '@/components/ui/switch'
import { Label } from '@/components/ui/label'
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { Plus, Edit, Trash2, Play, Pause, Target, Settings } from 'lucide-react'
import { cn } from '@/lib/utils'

interface MonitoringRulesProps {
  rules: MonitoringRule[]
  onCreateRule?: (rule: Partial<MonitoringRule>) => void
  onUpdateRule?: (id: string, updates: Partial<MonitoringRule>) => void
  onDeleteRule?: (id: string) => void
  onToggleRule?: (id: string, active: boolean) => void
}

export function MonitoringRules({
  rules,
  onCreateRule,
  onUpdateRule,
  onDeleteRule,
  onToggleRule
}: MonitoringRulesProps) {
  const [isCreateOpen, setIsCreateOpen] = useState(false)
  const [editingRule, setEditingRule] = useState<MonitoringRule | null>(null)
  const [newRule, setNewRule] = useState<Partial<MonitoringRule>>({
    name: '',
    description: '',
    subreddits: [],
    keywords: {
      required: [],
      optional: [],
      negative: []
    },
    filters: {
      min_score: 5,
      min_comments: 3,
      max_age_hours: 48,
      verified_users_only: false,
      exclude_self_posts: false
    },
    ai_scoring_prompt: '',
    is_active: true
  })

  const handleCreateRule = () => {
    if (newRule.name && newRule.subreddits && newRule.keywords) {
      onCreateRule?.(newRule)
      setIsCreateOpen(false)
      setNewRule({
        name: '',
        description: '',
        subreddits: [],
        keywords: { required: [], optional: [], negative: [] },
        filters: {
          min_score: 5,
          min_comments: 3,
          max_age_hours: 48,
          verified_users_only: false,
          exclude_self_posts: false
        },
        ai_scoring_prompt: '',
        is_active: true
      })
    }
  }

  const addKeyword = (type: 'required' | 'optional' | 'negative', keyword: string) => {
    if (keyword.trim()) {
      setNewRule(prev => ({
        ...prev,
        keywords: {
          ...prev.keywords!,
          [type]: [...(prev.keywords?.[type] || []), keyword.trim()]
        }
      }))
    }
  }

  const addSubreddit = (subreddit: string) => {
    if (subreddit.trim()) {
      setNewRule(prev => ({
        ...prev,
        subreddits: [...(prev.subreddits || []), subreddit.trim()]
      }))
    }
  }

  const removeKeyword = (type: 'required' | 'optional' | 'negative', index: number) => {
    setNewRule(prev => ({
      ...prev,
      keywords: {
        ...prev.keywords!,
        [type]: prev.keywords?.[type].filter((_, i) => i !== index) || []
      }
    }))
  }

  const removeSubreddit = (index: number) => {
    setNewRule(prev => ({
      ...prev,
      subreddits: prev.subreddits?.filter((_, i) => i !== index) || []
    }))
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">Monitoring Rules</h2>
          <p className="text-muted-foreground">
            Configure automatic monitoring of subreddits for potential leads
          </p>
        </div>
        <Button onClick={() => setIsCreateOpen(true)}>
          <Plus className="w-4 h-4 mr-2" />
          Create Rule
        </Button>
      </div>

      <div className="grid gap-4">
        {rules.map((rule) => (
          <Card key={rule.id} className={cn(
            "transition-all duration-200",
            !rule.is_active && "opacity-60"
          )}>
            <CardHeader>
              <div className="flex items-start justify-between">
                <div className="space-y-1">
                  <div className="flex items-center gap-3">
                    <CardTitle className="text-lg">{rule.name}</CardTitle>
                    <Badge variant={rule.is_active ? "default" : "secondary"}>
                      {rule.is_active ? "Active" : "Paused"}
                    </Badge>
                  </div>
                  <CardDescription>{rule.description}</CardDescription>
                </div>
                <div className="flex items-center gap-2">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => onToggleRule?.(rule.id, !rule.is_active)}
                  >
                    {rule.is_active ? (
                      <Pause className="w-4 h-4" />
                    ) : (
                      <Play className="w-4 h-4" />
                    )}
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setEditingRule(rule)}
                  >
                    <Edit className="w-4 h-4" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => onDeleteRule?.(rule.id)}
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid gap-4 md:grid-cols-2">
                <div>
                  <Label className="text-sm font-medium">Subreddits</Label>
                  <div className="flex flex-wrap gap-1 mt-1">
                    {rule.subreddits.map((subreddit, index) => (
                      <Badge key={index} variant="outline" className="text-xs">
                        {subreddit}
                      </Badge>
                    ))}
                  </div>
                </div>
                <div>
                  <Label className="text-sm font-medium">Keywords</Label>
                  <div className="flex flex-wrap gap-1 mt-1">
                    {rule.keywords.required.slice(0, 3).map((keyword, index) => (
                      <Badge key={index} variant="default" className="text-xs">
                        {keyword}
                      </Badge>
                    ))}
                    {rule.keywords.required.length > 3 && (
                      <Badge variant="secondary" className="text-xs">
                        +{rule.keywords.required.length - 3} more
                      </Badge>
                    )}
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between text-sm text-muted-foreground">
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-1">
                    <Target className="w-4 h-4" />
                    <span>{rule.total_leads_found} leads found</span>
                  </div>
                  <div>
                    Last run: {new Date(rule.last_run).toLocaleDateString()}
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <span>Min score: {rule.filters.min_score}</span>
                  <span>•</span>
                  <span>Max age: {rule.filters.max_age_hours}h</span>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Create Rule Dialog */}
      <Dialog open={isCreateOpen} onOpenChange={setIsCreateOpen}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Create Monitoring Rule</DialogTitle>
          </DialogHeader>

          <div className="space-y-6">
            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="rule-name">Rule Name</Label>
                <Input
                  id="rule-name"
                  placeholder="e.g., SaaS Marketing Tools"
                  value={newRule.name}
                  onChange={(e) => setNewRule(prev => ({ ...prev, name: e.target.value }))}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="rule-description">Description</Label>
                <Input
                  id="rule-description"
                  placeholder="Brief description of what this rule monitors"
                  value={newRule.description}
                  onChange={(e) => setNewRule(prev => ({ ...prev, description: e.target.value }))}
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label>Subreddits to Monitor</Label>
              <div className="flex flex-wrap gap-2 mb-2">
                {newRule.subreddits?.map((subreddit, index) => (
                  <Badge key={index} variant="outline">
                    {subreddit}
                    <Button
                      variant="ghost"
                      size="sm"
                      className="ml-2 h-auto p-0"
                      onClick={() => removeSubreddit(index)}
                    >
                      ×
                    </Button>
                  </Badge>
                ))}
              </div>
              <Input
                placeholder="Enter subreddit (e.g., r/entrepreneur) and press Enter"
                onKeyPress={(e) => {
                  if (e.key === 'Enter') {
                    addSubreddit(e.currentTarget.value)
                    e.currentTarget.value = ''
                  }
                }}
              />
            </div>

            <div className="space-y-4">
              <Label>Keywords</Label>

              {/* Required Keywords */}
              <div className="space-y-2">
                <Label className="text-sm text-muted-foreground">Required Keywords (must contain)</Label>
                <div className="flex flex-wrap gap-2 mb-2">
                  {newRule.keywords?.required.map((keyword, index) => (
                    <Badge key={index} variant="default">
                      {keyword}
                      <Button
                        variant="ghost"
                        size="sm"
                        className="ml-2 h-auto p-0"
                        onClick={() => removeKeyword('required', index)}
                      >
                        ×
                      </Button>
                    </Badge>
                  ))}
                </div>
                <Input
                  placeholder="Add required keyword and press Enter"
                  onKeyPress={(e) => {
                    if (e.key === 'Enter') {
                      addKeyword('required', e.currentTarget.value)
                      e.currentTarget.value = ''
                    }
                  }}
                />
              </div>

              {/* Optional Keywords */}
              <div className="space-y-2">
                <Label className="text-sm text-muted-foreground">Optional Keywords (boost score)</Label>
                <div className="flex flex-wrap gap-2 mb-2">
                  {newRule.keywords?.optional.map((keyword, index) => (
                    <Badge key={index} variant="secondary">
                      {keyword}
                      <Button
                        variant="ghost"
                        size="sm"
                        className="ml-2 h-auto p-0"
                        onClick={() => removeKeyword('optional', index)}
                      >
                        ×
                      </Button>
                    </Badge>
                  ))}
                </div>
                <Input
                  placeholder="Add optional keyword and press Enter"
                  onKeyPress={(e) => {
                    if (e.key === 'Enter') {
                      addKeyword('optional', e.currentTarget.value)
                      e.currentTarget.value = ''
                    }
                  }}
                />
              </div>

              {/* Negative Keywords */}
              <div className="space-y-2">
                <Label className="text-sm text-muted-foreground">Negative Keywords (exclude)</Label>
                <div className="flex flex-wrap gap-2 mb-2">
                  {newRule.keywords?.negative.map((keyword, index) => (
                    <Badge key={index} variant="destructive">
                      {keyword}
                      <Button
                        variant="ghost"
                        size="sm"
                        className="ml-2 h-auto p-0"
                        onClick={() => removeKeyword('negative', index)}
                      >
                        ×
                      </Button>
                    </Badge>
                  ))}
                </div>
                <Input
                  placeholder="Add negative keyword and press Enter"
                  onKeyPress={(e) => {
                    if (e.key === 'Enter') {
                      addKeyword('negative', e.currentTarget.value)
                      e.currentTarget.value = ''
                    }
                  }}
                />
              </div>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="min-score">Minimum Score</Label>
                <Input
                  id="min-score"
                  type="number"
                  value={newRule.filters?.min_score || 5}
                  onChange={(e) => setNewRule(prev => ({
                    ...prev,
                    filters: { ...prev.filters!, min_score: parseInt(e.target.value) }
                  }))}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="max-age">Max Age (hours)</Label>
                <Input
                  id="max-age"
                  type="number"
                  value={newRule.filters?.max_age_hours || 48}
                  onChange={(e) => setNewRule(prev => ({
                    ...prev,
                    filters: { ...prev.filters!, max_age_hours: parseInt(e.target.value) }
                  }))}
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="ai-prompt">AI Scoring Prompt</Label>
              <Textarea
                id="ai-prompt"
                placeholder="Describe what makes a good lead for AI scoring..."
                value={newRule.ai_scoring_prompt}
                onChange={(e) => setNewRule(prev => ({ ...prev, ai_scoring_prompt: e.target.value }))}
                className="min-h-[80px]"
              />
            </div>

            <div className="flex items-center space-x-2">
              <Switch
                id="active"
                checked={newRule.is_active}
                onCheckedChange={(checked) => setNewRule(prev => ({ ...prev, is_active: checked }))}
              />
              <Label htmlFor="active">Activate rule immediately</Label>
            </div>

            <div className="flex justify-end space-x-2">
              <Button variant="outline" onClick={() => setIsCreateOpen(false)}>
                Cancel
              </Button>
              <Button onClick={handleCreateRule}>
                Create Rule
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  )
}
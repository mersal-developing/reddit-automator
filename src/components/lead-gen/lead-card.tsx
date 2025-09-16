'use client'

import { useState } from 'react'
import { Lead } from '@/types/lead'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Textarea } from '@/components/ui/textarea'
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import {
  ExternalLink, MessageCircle, User, Calendar, TrendingUp,
  Star, Eye, Copy, CheckCircle, X, AlertCircle
} from 'lucide-react'
import { cn } from '@/lib/utils'

interface LeadCardProps {
  lead: Lead
  onUpdateStatus?: (id: string, status: Lead['status']) => void
  onUpdatePriority?: (id: string, priority: Lead['priority']) => void
  onAddNote?: (id: string, note: string) => void
  onContact?: (id: string, message: string) => void
}

const statusColors = {
  new: 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200',
  contacted: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200',
  qualified: 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200',
  converted: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200',
  rejected: 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200'
}

const priorityColors = {
  high: 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200',
  medium: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200',
  low: 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200'
}

export function LeadCard({ lead, onUpdateStatus, onUpdatePriority, onAddNote, onContact }: LeadCardProps) {
  const [isDetailOpen, setIsDetailOpen] = useState(false)
  const [newNote, setNewNote] = useState('')
  const [selectedSuggestion, setSelectedSuggestion] = useState(lead.ai_suggestions[0]?.id || '')

  const handleStatusUpdate = (newStatus: Lead['status']) => {
    onUpdateStatus?.(lead.id, newStatus)
  }

  const handleContact = () => {
    const suggestion = lead.ai_suggestions.find(s => s.id === selectedSuggestion)
    if (suggestion) {
      onContact?.(lead.id, suggestion.content)
      onUpdateStatus?.(lead.id, 'contacted')
    }
  }

  const getScoreColor = (score: number) => {
    if (score >= 80) return 'text-green-600'
    if (score >= 60) return 'text-yellow-600'
    return 'text-red-600'
  }

  const formatTimeAgo = (dateString: string) => {
    const date = new Date(dateString)
    const now = new Date()
    const diffInHours = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60))

    if (diffInHours < 1) return 'Just now'
    if (diffInHours < 24) return `${diffInHours}h ago`
    const diffInDays = Math.floor(diffInHours / 24)
    if (diffInDays < 7) return `${diffInDays}d ago`
    return date.toLocaleDateString()
  }

  return (
    <>
      <Card className="hover:shadow-md transition-shadow duration-200">
        <CardHeader className="pb-3">
          <div className="flex items-start justify-between">
            <div className="space-y-1">
              <CardTitle className="text-lg line-clamp-2">{lead.post.title}</CardTitle>
              <div className="flex items-center gap-2">
                <Badge className={cn('text-xs', statusColors[lead.status])}>
                  {lead.status}
                </Badge>
                <Badge className={cn('text-xs', priorityColors[lead.priority])}>
                  {lead.priority} priority
                </Badge>
                <Badge variant="outline" className="text-xs">
                  {lead.post.subreddit}
                </Badge>
              </div>
            </div>
            <div className="text-right">
              <div className={cn('text-2xl font-bold', getScoreColor(lead.lead_score.overall_score))}>
                {lead.lead_score.overall_score}
              </div>
              <div className="text-xs text-muted-foreground">Lead Score</div>
            </div>
          </div>
        </CardHeader>

        <CardContent className="space-y-4">
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-sm">
              <User className="w-4 h-4" />
              <span className="font-medium">u/{lead.user.username}</span>
              <span className="text-muted-foreground">
                • {(lead.user.comment_karma + lead.user.link_karma).toLocaleString()} karma
              </span>
            </div>
            <div className="flex items-center gap-4 text-sm text-muted-foreground">
              <div className="flex items-center gap-1">
                <TrendingUp className="w-4 h-4" />
                <span>{lead.post.score} upvotes</span>
              </div>
              <div className="flex items-center gap-1">
                <MessageCircle className="w-4 h-4" />
                <span>{lead.post.num_comments} comments</span>
              </div>
              <div className="flex items-center gap-1">
                <Calendar className="w-4 h-4" />
                <span>{formatTimeAgo(lead.post.created_utc)}</span>
              </div>
            </div>
          </div>

          <div className="space-y-2">
            <p className="text-sm line-clamp-3">{lead.post.content}</p>
            <div className="flex flex-wrap gap-1">
              {lead.post.matched_keywords.slice(0, 3).map((keyword, index) => (
                <Badge key={index} variant="secondary" className="text-xs">
                  {keyword}
                </Badge>
              ))}
              {lead.post.matched_keywords.length > 3 && (
                <Badge variant="secondary" className="text-xs">
                  +{lead.post.matched_keywords.length - 3} more
                </Badge>
              )}
            </div>
          </div>

          <div className="grid grid-cols-4 gap-2 text-center">
            <div>
              <div className="text-sm font-medium">{lead.lead_score.relevance_score}</div>
              <div className="text-xs text-muted-foreground">Relevance</div>
            </div>
            <div>
              <div className="text-sm font-medium">{lead.lead_score.intent_score}</div>
              <div className="text-xs text-muted-foreground">Intent</div>
            </div>
            <div>
              <div className="text-sm font-medium">{lead.lead_score.engagement_score}</div>
              <div className="text-xs text-muted-foreground">Engagement</div>
            </div>
            <div>
              <div className="text-sm font-medium">{lead.lead_score.user_quality_score}</div>
              <div className="text-xs text-muted-foreground">Quality</div>
            </div>
          </div>

          <div className="flex gap-2">
            <Button variant="outline" size="sm" onClick={() => setIsDetailOpen(true)}>
              <Eye className="w-4 h-4 mr-2" />
              View Details
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => window.open(lead.post.url, '_blank')}
            >
              <ExternalLink className="w-4 h-4 mr-2" />
              Reddit Post
            </Button>
            {lead.status === 'new' && (
              <Button size="sm" onClick={handleContact}>
                <MessageCircle className="w-4 h-4 mr-2" />
                Contact
              </Button>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Detail Modal */}
      <Dialog open={isDetailOpen} onOpenChange={setIsDetailOpen}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-hidden">
          <DialogHeader>
            <DialogTitle className="flex items-center justify-between">
              <span className="line-clamp-1">{lead.post.title}</span>
              <div className="flex items-center gap-2">
                <Badge className={cn('text-xs', statusColors[lead.status])}>
                  {lead.status}
                </Badge>
                <Badge className={cn('text-xs', priorityColors[lead.priority])}>
                  {lead.priority}
                </Badge>
              </div>
            </DialogTitle>
          </DialogHeader>

          <Tabs defaultValue="overview" className="flex-1 overflow-hidden">
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="overview">Overview</TabsTrigger>
              <TabsTrigger value="post">Post Details</TabsTrigger>
              <TabsTrigger value="suggestions">AI Suggestions</TabsTrigger>
              <TabsTrigger value="actions">Actions</TabsTrigger>
            </TabsList>

            <div className="mt-4 overflow-y-auto max-h-[calc(90vh-12rem)]">
              <TabsContent value="overview" className="space-y-6">
                <div className="grid gap-6 md:grid-cols-2">
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-base">User Profile</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      <div className="flex items-center gap-2">
                        <User className="w-4 h-4" />
                        <span className="font-medium">u/{lead.user.username}</span>
                        {lead.user.is_verified && (
                          <Badge variant="secondary" className="text-xs">Verified</Badge>
                        )}
                      </div>
                      <div className="grid grid-cols-2 gap-4 text-sm">
                        <div>
                          <div className="font-medium">{lead.user.comment_karma.toLocaleString()}</div>
                          <div className="text-muted-foreground">Comment Karma</div>
                        </div>
                        <div>
                          <div className="font-medium">{lead.user.link_karma.toLocaleString()}</div>
                          <div className="text-muted-foreground">Link Karma</div>
                        </div>
                      </div>
                      <div>
                        <div className="text-sm font-medium mb-1">Active in:</div>
                        <div className="flex flex-wrap gap-1">
                          {lead.user.subreddit_activity.map((sub, index) => (
                            <Badge key={index} variant="outline" className="text-xs">
                              {sub}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle className="text-base">Lead Scores</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      <div className="text-center">
                        <div className={cn('text-3xl font-bold', getScoreColor(lead.lead_score.overall_score))}>
                          {lead.lead_score.overall_score}
                        </div>
                        <div className="text-sm text-muted-foreground">Overall Score</div>
                      </div>
                      <div className="grid grid-cols-2 gap-3 text-sm">
                        <div>
                          <div className="flex justify-between">
                            <span>Relevance</span>
                            <span className="font-medium">{lead.lead_score.relevance_score}</span>
                          </div>
                        </div>
                        <div>
                          <div className="flex justify-between">
                            <span>Intent</span>
                            <span className="font-medium">{lead.lead_score.intent_score}</span>
                          </div>
                        </div>
                        <div>
                          <div className="flex justify-between">
                            <span>Engagement</span>
                            <span className="font-medium">{lead.lead_score.engagement_score}</span>
                          </div>
                        </div>
                        <div>
                          <div className="flex justify-between">
                            <span>User Quality</span>
                            <span className="font-medium">{lead.lead_score.user_quality_score}</span>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </TabsContent>

              <TabsContent value="post" className="space-y-4">
                <Card>
                  <CardHeader>
                    <CardTitle>{lead.post.title}</CardTitle>
                    <CardDescription>
                      Posted in {lead.post.subreddit} • {formatTimeAgo(lead.post.created_utc)} •
                      {lead.post.score} upvotes • {lead.post.num_comments} comments
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="bg-muted p-4 rounded-lg">
                        <p className="whitespace-pre-wrap">{lead.post.content}</p>
                      </div>

                      <div>
                        <div className="text-sm font-medium mb-2">Matched Keywords:</div>
                        <div className="flex flex-wrap gap-2">
                          {lead.post.matched_keywords.map((keyword, index) => (
                            <Badge key={index} variant="default">
                              {keyword}
                            </Badge>
                          ))}
                        </div>
                      </div>

                      <Button
                        variant="outline"
                        onClick={() => window.open(lead.post.url, '_blank')}
                      >
                        <ExternalLink className="w-4 h-4 mr-2" />
                        View on Reddit
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="suggestions" className="space-y-4">
                {lead.ai_suggestions.map((suggestion) => (
                  <Card key={suggestion.id}>
                    <CardHeader>
                      <div className="flex items-center justify-between">
                        <CardTitle className="text-base capitalize">
                          {suggestion.response_type} Response
                        </CardTitle>
                        <div className="flex items-center gap-2">
                          <Badge variant="outline">
                            {Math.round(suggestion.confidence_score * 100)}% confidence
                          </Badge>
                          <Badge variant="secondary">
                            {suggestion.tone}
                          </Badge>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="bg-muted p-4 rounded-lg relative">
                        <p>{suggestion.content}</p>
                        <Button
                          variant="ghost"
                          size="sm"
                          className="absolute top-2 right-2"
                          onClick={() => navigator.clipboard.writeText(suggestion.content)}
                        >
                          <Copy className="w-4 h-4" />
                        </Button>
                      </div>

                      <div>
                        <div className="text-sm font-medium mb-2">Key Points:</div>
                        <ul className="text-sm space-y-1">
                          {suggestion.key_points.map((point, index) => (
                            <li key={index} className="flex items-start gap-2">
                              <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0" />
                              <span>{point}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {suggestion.call_to_action && (
                        <div>
                          <div className="text-sm font-medium mb-1">Call to Action:</div>
                          <p className="text-sm italic">"{suggestion.call_to_action}"</p>
                        </div>
                      )}
                    </CardContent>
                  </Card>
                ))}
              </TabsContent>

              <TabsContent value="actions" className="space-y-6">
                <div className="grid gap-6 md:grid-cols-2">
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-base">Update Status</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      <div className="grid grid-cols-2 gap-2">
                        {(['new', 'contacted', 'qualified', 'converted', 'rejected'] as const).map((status) => (
                          <Button
                            key={status}
                            variant={lead.status === status ? "default" : "outline"}
                            size="sm"
                            onClick={() => handleStatusUpdate(status)}
                            className="capitalize"
                          >
                            {status}
                          </Button>
                        ))}
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle className="text-base">Update Priority</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      <div className="grid grid-cols-3 gap-2">
                        {(['high', 'medium', 'low'] as const).map((priority) => (
                          <Button
                            key={priority}
                            variant={lead.priority === priority ? "default" : "outline"}
                            size="sm"
                            onClick={() => onUpdatePriority?.(lead.id, priority)}
                            className="capitalize"
                          >
                            {priority}
                          </Button>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </div>

                <Card>
                  <CardHeader>
                    <CardTitle className="text-base">Add Note</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <Textarea
                      placeholder="Add notes about this lead..."
                      value={newNote}
                      onChange={(e) => setNewNote(e.target.value)}
                      className="min-h-[100px]"
                    />
                    <Button
                      onClick={() => {
                        onAddNote?.(lead.id, newNote)
                        setNewNote('')
                      }}
                      disabled={!newNote.trim()}
                    >
                      Add Note
                    </Button>
                  </CardContent>
                </Card>

                {lead.notes && (
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-base">Existing Notes</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm">{lead.notes}</p>
                    </CardContent>
                  </Card>
                )}
              </TabsContent>
            </div>
          </Tabs>
        </DialogContent>
      </Dialog>
    </>
  )
}
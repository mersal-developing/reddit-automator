import { RedditTemplate } from '@/types/template'

export const sampleTemplates: RedditTemplate[] = [
  {
    id: '1',
    title: 'CEO AMA Announcement',
    category: 'ama',
    description: 'Perfect template for announcing a CEO AMA session to drive maximum engagement',
    titleStructure: 'I\'m [Name], [Title] at [Company] - AMA about [Topic]!',
    contentFramework: {
      hook: 'Hey Reddit! I\'m excited to be here...',
      body: [
        'Brief personal introduction and credentials',
        'Company background and mission',
        'Why you\'re doing this AMA',
        'What topics you can discuss',
        'Any exciting announcements or insights'
      ],
      callToAction: 'Ask me anything - I\'ll be answering for the next [X] hours!',
      structure: [
        'Attention-grabbing opener',
        'Personal credibility',
        'Value proposition',
        'Clear call to action',
        'Proof/verification'
      ]
    },
    engagementTips: [
      { id: '1', tip: 'Post during peak hours (10-11 AM EST)', category: 'timing' },
      { id: '2', tip: 'Include verification photo with username', category: 'content' },
      { id: '3', tip: 'Research the community rules beforehand', category: 'community' },
      { id: '4', tip: 'Respond quickly to early questions', category: 'follow-up' }
    ],
    tags: ['ama', 'ceo', 'announcement', 'business', 'leadership'],
    difficulty: 'advanced',
    estimatedEngagement: 95,
    createdAt: '2024-01-15',
    updatedAt: '2024-01-15',
    isPopular: true
  },
  {
    id: '2',
    title: 'Product Hunt Launch',
    category: 'product-launch',
    description: 'Launch your product on Reddit with maximum impact and community support',
    titleStructure: 'We just launched [Product Name] on Product Hunt - [Value Proposition]',
    contentFramework: {
      hook: 'After [X] months of building...',
      body: [
        'Problem you\'re solving',
        'Your solution overview',
        'What makes it unique',
        'Early results or beta feedback',
        'What you learned building it'
      ],
      callToAction: 'Would love your feedback and support on Product Hunt!',
      structure: [
        'Story-driven opener',
        'Problem validation',
        'Solution presentation',
        'Social proof',
        'Humble ask for support'
      ]
    },
    engagementTips: [
      { id: '3', tip: 'Launch on Tuesday-Thursday for best results', category: 'timing' },
      { id: '4', tip: 'Include screenshots or GIFs', category: 'content' },
      { id: '5', tip: 'Engage with every comment personally', category: 'follow-up' },
      { id: '6', tip: 'Cross-post to relevant niche communities', category: 'community' }
    ],
    tags: ['product-hunt', 'launch', 'startup', 'feedback', 'saas'],
    difficulty: 'intermediate',
    estimatedEngagement: 78,
    createdAt: '2024-01-14',
    updatedAt: '2024-01-14',
    isPopular: true
  },
  {
    id: '3',
    title: 'Founder Journey Story',
    category: 'story',
    description: 'Share your entrepreneurial journey to inspire and connect with the community',
    titleStructure: 'How I went from [Starting Point] to [Achievement] in [Timeframe]',
    contentFramework: {
      hook: 'X years ago, I was [situation]...',
      body: [
        'Where you started',
        'Key challenges faced',
        'Turning points and lessons',
        'Current status/achievements',
        'What you wish you knew earlier'
      ],
      callToAction: 'Happy to answer questions about the journey!',
      structure: [
        'Relatable beginning',
        'Struggle and obstacles',
        'Key insights/learnings',
        'Transformation/results',
        'Pay-it-forward mentality'
      ]
    },
    engagementTips: [
      { id: '7', tip: 'Be vulnerable and authentic', category: 'content' },
      { id: '8', tip: 'Include specific numbers/metrics', category: 'content' },
      { id: '9', tip: 'Post in entrepreneurship communities', category: 'community' },
      { id: '10', tip: 'Follow up with detailed responses', category: 'follow-up' }
    ],
    tags: ['founder', 'journey', 'entrepreneurship', 'inspiration', 'lessons'],
    difficulty: 'beginner',
    estimatedEngagement: 89,
    createdAt: '2024-01-13',
    updatedAt: '2024-01-13'
  },
  {
    id: '4',
    title: 'Industry Insight Question',
    category: 'question',
    description: 'Ask thought-provoking questions to generate discussion and position yourself as a thought leader',
    titleStructure: 'What\'s your take on [Industry Topic]? [Specific angle]',
    contentFramework: {
      hook: 'I\'ve been thinking about [topic] lately...',
      body: [
        'Context and background',
        'Why this matters now',
        'Different perspectives to consider',
        'Your initial thoughts',
        'What you\'re curious about'
      ],
      callToAction: 'What\'s your experience/opinion on this?',
      structure: [
        'Thought-provoking opener',
        'Relevant context',
        'Multiple viewpoints',
        'Personal insight',
        'Genuine curiosity'
      ]
    },
    engagementTips: [
      { id: '11', tip: 'Ask open-ended, not yes/no questions', category: 'content' },
      { id: '12', tip: 'Show genuine interest in responses', category: 'follow-up' },
      { id: '13', tip: 'Share your own experience first', category: 'content' },
      { id: '14', tip: 'Target active, discussion-heavy subreddits', category: 'community' }
    ],
    tags: ['question', 'discussion', 'industry', 'insights', 'thought-leadership'],
    difficulty: 'beginner',
    estimatedEngagement: 67,
    createdAt: '2024-01-12',
    updatedAt: '2024-01-12'
  },
  {
    id: '5',
    title: 'Technical Deep-dive AMA',
    category: 'ama',
    description: 'Share technical expertise and build authority in your field',
    titleStructure: 'I\'m a [Role] with [X] years experience in [Field] - AMA!',
    contentFramework: {
      hook: 'I\'ve spent the last [X] years working on [specific area]...',
      body: [
        'Your technical background',
        'Notable projects or achievements',
        'Current focus areas',
        'Interesting trends you\'ve observed',
        'What you\'re passionate about discussing'
      ],
      callToAction: 'Ask me anything about [field] - from basics to advanced topics!',
      structure: [
        'Credibility establishment',
        'Experience highlights',
        'Current expertise',
        'Industry insights',
        'Open invitation'
      ]
    },
    engagementTips: [
      { id: '15', tip: 'Prepare for both beginner and advanced questions', category: 'content' },
      { id: '16', tip: 'Use technical subreddits for better engagement', category: 'community' },
      { id: '17', tip: 'Provide code examples when relevant', category: 'content' },
      { id: '18', tip: 'Schedule follow-up posts for complex topics', category: 'follow-up' }
    ],
    tags: ['technical', 'expertise', 'ama', 'programming', 'engineering'],
    difficulty: 'advanced',
    estimatedEngagement: 84,
    createdAt: '2024-01-11',
    updatedAt: '2024-01-11'
  },
  {
    id: '6',
    title: 'Startup Pivot Story',
    category: 'story',
    description: 'Share how and why you pivoted your startup, including lessons learned',
    titleStructure: 'We pivoted our startup [X] times and here\'s what we learned',
    contentFramework: {
      hook: 'Pivoting is never easy, but sometimes it\'s necessary...',
      body: [
        'Original idea and why it wasn\'t working',
        'Signs that led to the pivot decision',
        'How you identified the new direction',
        'Challenges during the transition',
        'Results and key learnings'
      ],
      callToAction: 'Anyone else been through a pivot? Would love to hear your stories!',
      structure: [
        'Relatable problem statement',
        'Data-driven decision making',
        'Strategic thinking process',
        'Execution challenges',
        'Community engagement'
      ]
    },
    engagementTips: [
      { id: '19', tip: 'Include specific metrics and data', category: 'content' },
      { id: '20', tip: 'Be honest about failures and mistakes', category: 'content' },
      { id: '21', tip: 'Post in startup and entrepreneurship subreddits', category: 'community' },
      { id: '22', tip: 'Engage with other pivot stories in comments', category: 'follow-up' }
    ],
    tags: ['pivot', 'startup', 'entrepreneurship', 'lessons-learned', 'strategy'],
    difficulty: 'intermediate',
    estimatedEngagement: 72,
    createdAt: '2024-01-10',
    updatedAt: '2024-01-10'
  }
]
import { supabase } from '@/lib/supabase'

type SubscriptionTier = 'free' | 'pro' | 'enterprise'

export interface UserSubscription {
  tier: SubscriptionTier
  status: string
  stripeCustomerId?: string
  stripeSubscriptionId?: string
}

export interface UserPreferences {
  theme?: 'light' | 'dark' | 'system'
  emailNotifications?: boolean
  pushNotifications?: boolean
  weeklyReport?: boolean
  subredditAlerts?: string[]
  autoPost?: boolean
}

export class UserManager {
  static async getUserById(id: string) {
    try {
      const { data: user, error } = await supabase
        .from('users')
        .select('*')
        .eq('id', id)
        .single()

      if (error) {
        console.error('Error fetching user:', error)
        return null
      }

      return user
    } catch (error) {
      console.error('Error fetching user:', error)
      return null
    }
  }

  static async updateUserSubscription(
    userId: string,
    subscription: Partial<UserSubscription>
  ) {
    try {
      const { data, error } = await supabase
        .from('users')
        .update({
          subscription_tier: subscription.tier,
        })
        .eq('id', userId)
        .select()
        .single()

      if (error) throw error
      return data
    } catch (error) {
      console.error('Error updating user subscription:', error)
      throw new Error('Failed to update subscription')
    }
  }

  static async updateUserPreferences(
    userId: string,
    preferences: UserPreferences
  ) {
    try {
      // For now, we'll store preferences as JSON in a separate field
      // You might want to create a preferences table later
      const { data, error } = await supabase
        .from('users')
        .update({
          // We'd need to add a preferences JSONB column to store this
          // For now, we'll just return the user
        })
        .eq('id', userId)
        .select()
        .single()

      if (error) throw error
      return data
    } catch (error) {
      console.error('Error updating user preferences:', error)
      throw new Error('Failed to update preferences')
    }
  }

  static async getUserStats(userId: string) {
    try {
      // Get counts from different tables
      const [
        { count: templateCount },
        { count: postCount },
        { count: leadCount }
      ] = await Promise.all([
        supabase
          .from('templates')
          .select('*', { count: 'exact', head: true })
          .eq('author_id', userId),
        supabase
          .from('posts')
          .select('*', { count: 'exact', head: true })
          .eq('author_id', userId),
        supabase
          .from('leads')
          .select('*', { count: 'exact', head: true })
      ])

      // Get recent items
      const [
        { data: recentPosts },
        { data: recentLeads }
      ] = await Promise.all([
        supabase
          .from('posts')
          .select('*')
          .eq('author_id', userId)
          .order('created_at', { ascending: false })
          .limit(5),
        supabase
          .from('leads')
          .select('*')
          .order('created_at', { ascending: false })
          .limit(5)
      ])

      return {
        templateCount: templateCount || 0,
        postCount: postCount || 0,
        leadCount: leadCount || 0,
        recentPosts: recentPosts || [],
        recentLeads: recentLeads || []
      }
    } catch (error) {
      console.error('Error fetching user stats:', error)
      return {
        templateCount: 0,
        postCount: 0,
        leadCount: 0,
        recentPosts: [],
        recentLeads: []
      }
    }
  }

  static async canAccessFeature(userId: string, feature: string): Promise<boolean> {
    try {
      const { data: user } = await supabase
        .from('users')
        .select('subscription_tier')
        .eq('id', userId)
        .single()

      if (!user) {
        return false
      }

      const featureAccess = {
        'basic_templates': ['free', 'pro', 'enterprise'],
        'unlimited_templates': ['pro', 'enterprise'],
        'ai_lead_generation': ['pro', 'enterprise'],
        'advanced_analytics': ['pro', 'enterprise'],
        'auto_posting': ['pro', 'enterprise'],
        'priority_support': ['enterprise'],
        'custom_integrations': ['enterprise'],
        'team_collaboration': ['enterprise']
      }

      const allowedTiers = featureAccess[feature as keyof typeof featureAccess]
      return allowedTiers ? allowedTiers.includes(user.subscription_tier || 'free') : false
    } catch (error) {
      console.error('Error checking feature access:', error)
      return false
    }
  }

  static getSubscriptionLimits(tier: SubscriptionTier) {
    const limits = {
      free: {
        templates: 3,
        posts: 10,
        leads: 50,
        subreddits: 2,
        monthlyPosts: 20
      },
      pro: {
        templates: 50,
        posts: 500,
        leads: 1000,
        subreddits: 10,
        monthlyPosts: 200
      },
      enterprise: {
        templates: -1, // unlimited
        posts: -1,
        leads: -1,
        subreddits: -1,
        monthlyPosts: -1
      }
    }

    return limits[tier]
  }

  static async checkUsageLimits(userId: string, type: string): Promise<{ canUse: boolean, limit: number, current: number }> {
    try {
      const user = await this.getUserById(userId)
      if (!user) {
        return { canUse: false, limit: 0, current: 0 }
      }

      const limits = this.getSubscriptionLimits(user.subscription_tier as SubscriptionTier)
      const limit = limits[type as keyof typeof limits]

      if (limit === -1) {
        return { canUse: true, limit: -1, current: 0 }
      }

      // Get current usage
      let current = 0
      switch (type) {
        case 'templates':
          const { count: templateCount } = await supabase
            .from('templates')
            .select('*', { count: 'exact', head: true })
            .eq('author_id', userId)
          current = templateCount || 0
          break
        case 'posts':
          const { count: postCount } = await supabase
            .from('posts')
            .select('*', { count: 'exact', head: true })
            .eq('author_id', userId)
          current = postCount || 0
          break
        case 'leads':
          const { count: leadCount } = await supabase
            .from('leads')
            .select('*', { count: 'exact', head: true })
          current = leadCount || 0
          break
      }

      return {
        canUse: current < limit,
        limit,
        current
      }
    } catch (error) {
      console.error('Error checking usage limits:', error)
      return { canUse: false, limit: 0, current: 0 }
    }
  }
}
import { supabase } from './supabase'
import { Database } from '@/types/supabase'

type Tables = Database['public']['Tables']

// User operations
export const userOperations = {
  async create(userData: Tables['users']['Insert']): Promise<string> {
    const { data, error } = await supabase
      .from('users')
      .insert(userData)
      .select('id')
      .single()

    if (error) throw error
    return data?.id || ''
  },

  async getById(id: string): Promise<Tables['users']['Row'] | null> {
    const { data, error } = await supabase
      .from('users')
      .select('*')
      .eq('id', id)
      .single()

    if (error) return null
    return data
  },

  async update(id: string, updateData: Tables['users']['Update']): Promise<void> {
    const { error } = await supabase
      .from('users')
      .update(updateData)
      .eq('id', id)

    if (error) throw error
  },

  async delete(id: string): Promise<void> {
    const { error } = await supabase
      .from('users')
      .delete()
      .eq('id', id)

    if (error) throw error
  }
}

// Community operations
export const communityOperations = {
  async create(communityData: Tables['communities']['Insert']): Promise<string> {
    const { data, error } = await supabase
      .from('communities')
      .insert(communityData)
      .select('id')
      .single()

    if (error) throw error
    return data?.id || ''
  },

  async getAll(): Promise<Tables['communities']['Row'][]> {
    const { data, error } = await supabase
      .from('communities')
      .select('*')

    if (error) throw error
    return data || []
  },

  async getActive(): Promise<Tables['communities']['Row'][]> {
    const { data, error } = await supabase
      .from('communities')
      .select('*')
      .eq('isActive', true)
      .order('lastActivity', { ascending: false })

    if (error) throw error
    return data || []
  },

  async update(id: string, updateData: Tables['communities']['Update']): Promise<void> {
    const { error } = await supabase
      .from('communities')
      .update(updateData)
      .eq('id', id)

    if (error) throw error
  }
}

// Template operations
export const templateOperations = {
  async create(templateData: Tables['templates']['Insert']): Promise<string> {
    const { data, error } = await supabase
      .from('templates')
      .insert(templateData)
      .select('id')
      .single()

    if (error) throw error
    return data?.id || ''
  },

  async getAll(): Promise<Tables['templates']['Row'][]> {
    const { data, error } = await supabase
      .from('templates')
      .select('*')

    if (error) throw error
    return data || []
  },

  async getByCategory(category: string): Promise<Tables['templates']['Row'][]> {
    const { data, error } = await supabase
      .from('templates')
      .select('*')
      .eq('category', category)
      .order('upvotes', { ascending: false })

    if (error) throw error
    return data || []
  },

  async getPopular(limitCount: number = 10): Promise<Tables['templates']['Row'][]> {
    const { data, error } = await supabase
      .from('templates')
      .select('*')
      .order('upvotes', { ascending: false })
      .limit(limitCount)

    if (error) throw error
    return data || []
  }
}

// Post operations
export const postOperations = {
  async create(postData: Tables['posts']['Insert']): Promise<string> {
    const { data, error } = await supabase
      .from('posts')
      .insert(postData)
      .select('id')
      .single()

    if (error) throw error
    return data?.id || ''
  },

  async getByAuthor(authorId: string): Promise<Tables['posts']['Row'][]> {
    const { data, error } = await supabase
      .from('posts')
      .select('*')
      .eq('author_id', authorId)
      .order('created_at', { ascending: false })

    if (error) throw error
    return data || []
  },

  async getPublished(): Promise<Tables['posts']['Row'][]> {
    const { data, error } = await supabase
      .from('posts')
      .select('*')
      .eq('status', 'published')
      .order('published_at', { ascending: false })

    if (error) throw error
    return data || []
  },

  async update(id: string, updateData: Tables['posts']['Update']): Promise<void> {
    const { error } = await supabase
      .from('posts')
      .update(updateData)
      .eq('id', id)

    if (error) throw error
  }
}

// Lead operations
export const leadOperations = {
  async create(leadData: Tables['leads']['Insert']): Promise<string> {
    const { data, error } = await supabase
      .from('leads')
      .insert(leadData)
      .select('id')
      .single()

    if (error) throw error
    return data?.id || ''
  },

  async getAll(): Promise<Tables['leads']['Row'][]> {
    const { data, error } = await supabase
      .from('leads')
      .select('*')
      .order('created_at', { ascending: false })

    if (error) throw error
    return data || []
  },

  async getByStatus(status: string): Promise<Tables['leads']['Row'][]> {
    const { data, error } = await supabase
      .from('leads')
      .select('*')
      .eq('status', status)
      .order('created_at', { ascending: false })

    if (error) throw error
    return data || []
  },

  async update(id: string, updateData: Tables['leads']['Update']): Promise<void> {
    const { error } = await supabase
      .from('leads')
      .update(updateData)
      .eq('id', id)

    if (error) throw error
  }
}

// Analytics operations
export const analyticsOperations = {
  async create(analyticsData: Tables['analytics']['Insert']): Promise<void> {
    const { error } = await supabase
      .from('analytics')
      .upsert(analyticsData)

    if (error) throw error
  },

  async getByPeriod(startDate: string, endDate: string): Promise<Tables['analytics']['Row'][]> {
    const { data, error } = await supabase
      .from('analytics')
      .select('*')
      .gte('period', startDate)
      .lte('period', endDate)
      .order('period', { ascending: false })

    if (error) throw error
    return data || []
  }
}
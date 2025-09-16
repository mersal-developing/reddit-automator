import { cookies } from 'next/headers';

export interface RedditPost {
  id: string;
  title: string;
  selftext: string;
  author: string;
  subreddit: string;
  created_utc: number;
  score: number;
  num_comments: number;
  url: string;
  permalink: string;
  is_self: boolean;
}

export interface RedditComment {
  id: string;
  author: string;
  body: string;
  created_utc: number;
  score: number;
  permalink: string;
  parent_id: string;
}

export interface RedditUser {
  name: string;
  id: string;
  created_utc: number;
  comment_karma: number;
  link_karma: number;
}

export interface RedditSubreddit {
  display_name: string;
  title: string;
  description: string;
  subscribers: number;
  created_utc: number;
  public_description: string;
}

export interface RedditAuthTokens {
  access_token: string;
  token_type: string;
  expires_in: number;
  scope: string;
  refresh_token?: string;
}

export class RedditAPI {
  private clientId: string;
  private clientSecret: string;
  private userAgent: string;
  private accessToken: string | null = null;
  private baseUrl = 'https://oauth.reddit.com';
  private authUrl = 'https://www.reddit.com/api/v1';

  constructor() {
    this.clientId = process.env.REDDIT_CLIENT_ID!;
    this.clientSecret = process.env.REDDIT_CLIENT_SECRET!;
    this.userAgent = process.env.REDDIT_USER_AGENT!;
  }

  async getApplicationToken(): Promise<string> {
    const auth = Buffer.from(`${this.clientId}:${this.clientSecret}`).toString('base64');

    const response = await fetch(`${this.authUrl}/access_token`, {
      method: 'POST',
      headers: {
        'Authorization': `Basic ${auth}`,
        'User-Agent': this.userAgent,
        'Content-Type': 'application/x-www-form-urlencoded',
      },
      body: 'grant_type=client_credentials',
    });

    if (!response.ok) {
      throw new Error(`Reddit auth failed: ${response.status}`);
    }

    const data: RedditAuthTokens = await response.json();
    this.accessToken = data.access_token;
    return data.access_token;
  }

  async getUserToken(code: string, redirectUri: string): Promise<RedditAuthTokens> {
    const auth = Buffer.from(`${this.clientId}:${this.clientSecret}`).toString('base64');

    const response = await fetch(`${this.authUrl}/access_token`, {
      method: 'POST',
      headers: {
        'Authorization': `Basic ${auth}`,
        'User-Agent': this.userAgent,
        'Content-Type': 'application/x-www-form-urlencoded',
      },
      body: new URLSearchParams({
        grant_type: 'authorization_code',
        code,
        redirect_uri: redirectUri,
      }).toString(),
    });

    if (!response.ok) {
      throw new Error(`Reddit token exchange failed: ${response.status}`);
    }

    const tokens: RedditAuthTokens = await response.json();
    this.accessToken = tokens.access_token;
    return tokens;
  }

  async refreshToken(refreshToken: string): Promise<RedditAuthTokens> {
    const auth = Buffer.from(`${this.clientId}:${this.clientSecret}`).toString('base64');

    const response = await fetch(`${this.authUrl}/access_token`, {
      method: 'POST',
      headers: {
        'Authorization': `Basic ${auth}`,
        'User-Agent': this.userAgent,
        'Content-Type': 'application/x-www-form-urlencoded',
      },
      body: new URLSearchParams({
        grant_type: 'refresh_token',
        refresh_token: refreshToken,
      }).toString(),
    });

    if (!response.ok) {
      throw new Error(`Reddit token refresh failed: ${response.status}`);
    }

    const tokens: RedditAuthTokens = await response.json();
    this.accessToken = tokens.access_token;
    return tokens;
  }

  private async makeRequest(endpoint: string, options: RequestInit = {}): Promise<any> {
    if (!this.accessToken) {
      await this.getApplicationToken();
    }

    const response = await fetch(`${this.baseUrl}${endpoint}`, {
      ...options,
      headers: {
        'Authorization': `Bearer ${this.accessToken}`,
        'User-Agent': this.userAgent,
        'Content-Type': 'application/json',
        ...options.headers,
      },
    });

    if (!response.ok) {
      if (response.status === 401) {
        this.accessToken = null;
        await this.getApplicationToken();
        return this.makeRequest(endpoint, options);
      }
      throw new Error(`Reddit API error: ${response.status}`);
    }

    return response.json();
  }

  async getSubredditPosts(
    subreddit: string,
    sort: 'hot' | 'new' | 'rising' | 'top' = 'hot',
    limit = 25,
    timeframe?: 'hour' | 'day' | 'week' | 'month' | 'year' | 'all'
  ): Promise<RedditPost[]> {
    let endpoint = `/r/${subreddit}/${sort}?limit=${limit}`;
    if (timeframe && sort === 'top') {
      endpoint += `&t=${timeframe}`;
    }

    const data = await this.makeRequest(endpoint);
    return data.data.children.map((child: any) => child.data);
  }

  async searchPosts(
    query: string,
    subreddit?: string,
    sort: 'relevance' | 'hot' | 'top' | 'new' | 'comments' = 'relevance',
    timeframe?: 'hour' | 'day' | 'week' | 'month' | 'year' | 'all',
    limit = 25
  ): Promise<RedditPost[]> {
    let endpoint = `/search?q=${encodeURIComponent(query)}&sort=${sort}&limit=${limit}`;
    if (subreddit) {
      endpoint += `&restrict_sr=true&sr_detail=true`;
      endpoint = `/r/${subreddit}/search?q=${encodeURIComponent(query)}&sort=${sort}&restrict_sr=true&limit=${limit}`;
    }
    if (timeframe) {
      endpoint += `&t=${timeframe}`;
    }

    const data = await this.makeRequest(endpoint);
    return data.data.children.map((child: any) => child.data);
  }

  async getPostComments(postId: string, subreddit: string): Promise<RedditComment[]> {
    const endpoint = `/r/${subreddit}/comments/${postId}`;
    const data = await this.makeRequest(endpoint);

    const comments = data[1]?.data?.children || [];
    return this.flattenComments(comments);
  }

  private flattenComments(comments: any[]): RedditComment[] {
    const flattened: RedditComment[] = [];

    for (const comment of comments) {
      if (comment.kind === 't1' && comment.data.body) {
        flattened.push(comment.data);
        if (comment.data.replies?.data?.children) {
          flattened.push(...this.flattenComments(comment.data.replies.data.children));
        }
      }
    }

    return flattened;
  }

  async getUserProfile(username: string): Promise<RedditUser> {
    const endpoint = `/user/${username}/about`;
    const data = await this.makeRequest(endpoint);
    return data.data;
  }

  async getSubredditInfo(subreddit: string): Promise<RedditSubreddit> {
    const endpoint = `/r/${subreddit}/about`;
    const data = await this.makeRequest(endpoint);
    return data.data;
  }

  async submitPost(
    subreddit: string,
    title: string,
    text?: string,
    url?: string,
    flair_id?: string
  ): Promise<any> {
    const endpoint = '/api/submit';
    const kind = url ? 'link' : 'self';

    const body: any = {
      sr: subreddit,
      title,
      kind,
      api_type: 'json',
    };

    if (text) body.text = text;
    if (url) body.url = url;
    if (flair_id) body.flair_id = flair_id;

    const response = await fetch(`${this.baseUrl}${endpoint}`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${this.accessToken}`,
        'User-Agent': this.userAgent,
        'Content-Type': 'application/x-www-form-urlencoded',
      },
      body: new URLSearchParams(body).toString(),
    });

    return response.json();
  }

  async submitComment(thingId: string, text: string): Promise<any> {
    const endpoint = '/api/comment';

    const response = await fetch(`${this.baseUrl}${endpoint}`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${this.accessToken}`,
        'User-Agent': this.userAgent,
        'Content-Type': 'application/x-www-form-urlencoded',
      },
      body: new URLSearchParams({
        thing_id: thingId,
        text,
        api_type: 'json',
      }).toString(),
    });

    return response.json();
  }

  generateAuthUrl(redirectUri: string, state: string, scopes: string[] = ['identity', 'read', 'submit']): string {
    const params = new URLSearchParams({
      client_id: this.clientId,
      response_type: 'code',
      state,
      redirect_uri: redirectUri,
      duration: 'permanent',
      scope: scopes.join(' '),
    });

    return `https://www.reddit.com/api/v1/authorize?${params.toString()}`;
  }
}

export const reddit = new RedditAPI();
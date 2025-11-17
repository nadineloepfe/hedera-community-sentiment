import { NextResponse } from 'next/server';
import { SocialPost } from '@/lib/types';

const DEMO_MODE = !process.env.TWITTER_BEARER_TOKEN || !process.env.REDDIT_CLIENT_ID;

// Demo data for when API keys are not configured
const getDemoData = (): SocialPost[] => {
  return [
    {
      id: '1',
      text: 'Hedera is revolutionizing the DLT space with its energy efficiency and speed! The Hashgraph consensus is a game changer.',
      source: 'twitter',
      author: '@HederaEnthusiast',
      timestamp: new Date(Date.now() - 3600000).toISOString(),
      url: 'https://twitter.com/demo/status/1'
    },
    {
      id: '2',
      text: 'Just tested HBAR transactions - lightning fast and nearly zero fees. This is what crypto should be!',
      source: 'reddit',
      author: 'u/crypto_trader',
      timestamp: new Date(Date.now() - 7200000).toISOString(),
      url: 'https://reddit.com/r/hedera/comments/demo2'
    },
    {
      id: '3',
      text: 'The Google partnership is huge for Hedera adoption. Real enterprise use cases are coming.',
      source: 'twitter',
      author: '@BlockchainNews',
      timestamp: new Date(Date.now() - 10800000).toISOString(),
      url: 'https://twitter.com/demo/status/3'
    },
    {
      id: '4',
      text: 'HBAR staking rewards are pretty decent. Happy to be part of this ecosystem long term.',
      source: 'reddit',
      author: 'u/hbar_holder',
      timestamp: new Date(Date.now() - 14400000).toISOString(),
      url: 'https://reddit.com/r/hedera/comments/demo4'
    },
    {
      id: '5',
      text: 'Concerned about the token distribution, but the technology itself is solid. Watching closely.',
      source: 'twitter',
      author: '@CryptoAnalyst',
      timestamp: new Date(Date.now() - 18000000).toISOString(),
      url: 'https://twitter.com/demo/status/5'
    },
    {
      id: '6',
      text: 'The Hedera community is growing! More developers joining every day. Excited for the future.',
      source: 'reddit',
      author: 'u/dev_community',
      timestamp: new Date(Date.now() - 21600000).toISOString(),
      url: 'https://reddit.com/r/hedera/comments/demo6'
    },
    {
      id: '7',
      text: 'NFT marketplace on Hedera is smooth. Fast minting and low costs make it perfect for creators.',
      source: 'twitter',
      author: '@NFTCreator',
      timestamp: new Date(Date.now() - 25200000).toISOString(),
      url: 'https://twitter.com/demo/status/7'
    },
    {
      id: '8',
      text: 'Hedera Consensus Service is being adopted by real businesses. This is the validation we need.',
      source: 'reddit',
      author: 'u/enterprise_user',
      timestamp: new Date(Date.now() - 28800000).toISOString(),
      url: 'https://reddit.com/r/hedera/comments/demo8'
    }
  ];
};

// Fetch posts from Twitter
async function fetchTwitterPosts(): Promise<SocialPost[]> {
  const bearerToken = process.env.TWITTER_BEARER_TOKEN;

  if (!bearerToken) {
    return [];
  }

  try {
    const response = await fetch(
      'https://api.twitter.com/2/tweets/search/recent?query=hedera OR hbar&max_results=20&tweet.fields=created_at,author_id',
      {
        headers: {
          'Authorization': `Bearer ${bearerToken}`,
        },
      }
    );

    if (!response.ok) {
      console.error('Twitter API error:', response.statusText);
      return [];
    }

    const data = await response.json();

    return (data.data || []).map((tweet: any) => ({
      id: tweet.id,
      text: tweet.text,
      source: 'twitter' as const,
      author: `@user_${tweet.author_id}`,
      timestamp: tweet.created_at,
      url: `https://twitter.com/i/web/status/${tweet.id}`
    }));
  } catch (error) {
    console.error('Error fetching Twitter posts:', error);
    return [];
  }
}

// Fetch posts from Reddit
async function fetchRedditPosts(): Promise<SocialPost[]> {
  const clientId = process.env.REDDIT_CLIENT_ID;
  const clientSecret = process.env.REDDIT_CLIENT_SECRET;

  if (!clientId || !clientSecret) {
    return [];
  }

  try {
    // Get access token
    const authResponse = await fetch('https://www.reddit.com/api/v1/access_token', {
      method: 'POST',
      headers: {
        'Authorization': `Basic ${Buffer.from(`${clientId}:${clientSecret}`).toString('base64')}`,
        'Content-Type': 'application/x-www-form-urlencoded',
      },
      body: 'grant_type=client_credentials',
    });

    if (!authResponse.ok) {
      console.error('Reddit auth error:', authResponse.statusText);
      return [];
    }

    const authData = await authResponse.json();
    const accessToken = authData.access_token;

    // Search for Hedera posts
    const searchResponse = await fetch(
      'https://oauth.reddit.com/search?q=hedera OR hbar&limit=20&sort=new',
      {
        headers: {
          'Authorization': `Bearer ${accessToken}`,
          'User-Agent': process.env.REDDIT_USER_AGENT || 'HederaSentimentBot/1.0',
        },
      }
    );

    if (!searchResponse.ok) {
      console.error('Reddit search error:', searchResponse.statusText);
      return [];
    }

    const searchData = await searchResponse.json();

    return (searchData.data?.children || []).map((post: any) => ({
      id: post.data.id,
      text: post.data.title + (post.data.selftext ? ` ${post.data.selftext}` : ''),
      source: 'reddit' as const,
      author: `u/${post.data.author}`,
      timestamp: new Date(post.data.created_utc * 1000).toISOString(),
      url: `https://reddit.com${post.data.permalink}`
    }));
  } catch (error) {
    console.error('Error fetching Reddit posts:', error);
    return [];
  }
}

export async function GET() {
  try {
    if (DEMO_MODE) {
      console.log('Running in DEMO mode - using sample data');
      return NextResponse.json({
        posts: getDemoData(),
        demoMode: true
      });
    }

    const [twitterPosts, redditPosts] = await Promise.all([
      fetchTwitterPosts(),
      fetchRedditPosts()
    ]);

    const allPosts = [...twitterPosts, ...redditPosts].sort(
      (a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()
    );

    return NextResponse.json({
      posts: allPosts,
      demoMode: false
    });
  } catch (error) {
    console.error('Error in social API:', error);
    return NextResponse.json(
      { error: 'Failed to fetch social media data' },
      { status: 500 }
    );
  }
}

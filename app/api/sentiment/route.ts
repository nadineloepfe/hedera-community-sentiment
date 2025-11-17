import { NextResponse } from 'next/server';
import OpenAI from 'openai';
import { SentimentData, SocialPost, TalkingPoint } from '@/lib/types';

const DEMO_MODE = !process.env.OPENAI_API_KEY;

// Demo sentiment data
const getDemoSentimentData = (posts: SocialPost[]): SentimentData => {
  return {
    score: 72,
    posts,
    talkingPoints: [
      {
        topic: 'Energy Efficiency & Sustainability',
        summary: 'Community members are praising Hedera\'s low energy consumption and carbon-negative status. The aBFT consensus mechanism is highlighted as a major advantage over traditional blockchains.',
        sentiment: 'positive',
        mentionCount: 15
      },
      {
        topic: 'Enterprise Adoption & Partnerships',
        summary: 'Strong positive sentiment around enterprise partnerships, particularly with Google, IBM, and Boeing on the Governing Council. Real-world use cases are generating excitement.',
        sentiment: 'positive',
        mentionCount: 23
      },
      {
        topic: 'Transaction Speed & Fees',
        summary: 'Users are very satisfied with transaction speed (3-5 seconds) and low fees ($0.0001 per transaction). This is frequently compared favorably to other networks.',
        sentiment: 'positive',
        mentionCount: 18
      },
      {
        topic: 'Token Distribution Concerns',
        summary: 'Some community members express concerns about token distribution and release schedule. Questions about centralization are being discussed.',
        sentiment: 'neutral',
        mentionCount: 8
      },
      {
        topic: 'Developer Experience',
        summary: 'Growing developer community with positive feedback on SDKs and documentation. More developers are building on Hedera, especially in DeFi and NFT spaces.',
        sentiment: 'positive',
        mentionCount: 12
      }
    ],
    lastUpdated: new Date().toISOString()
  };
};

async function analyzeSentimentWithAI(posts: SocialPost[]): Promise<SentimentData> {
  const openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY,
  });

  const postsText = posts.map(p => `[${p.source}] ${p.text}`).join('\n\n');

  const prompt = `Analyze the following social media posts about Hedera (HBAR) cryptocurrency and provide:

1. An overall sentiment score from 0-100 (where 0 is very negative, 50 is neutral, 100 is very positive)
2. The top 5 talking points from the community with:
   - A concise topic title
   - A brief summary
   - Sentiment (positive, negative, or neutral)
   - Estimated mention count

Posts:
${postsText}

Respond in JSON format:
{
  "score": number,
  "talkingPoints": [
    {
      "topic": "string",
      "summary": "string",
      "sentiment": "positive" | "negative" | "neutral",
      "mentionCount": number
    }
  ]
}`;

  try {
    const completion = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        {
          role: "system",
          content: "You are a sentiment analysis expert specializing in cryptocurrency communities. Provide accurate, unbiased analysis based solely on the provided posts."
        },
        {
          role: "user",
          content: prompt
        }
      ],
      response_format: { type: "json_object" },
      temperature: 0.3,
    });

    const analysis = JSON.parse(completion.choices[0].message.content || '{}');

    return {
      score: Math.min(100, Math.max(0, analysis.score || 50)),
      posts,
      talkingPoints: analysis.talkingPoints || [],
      lastUpdated: new Date().toISOString()
    };
  } catch (error) {
    console.error('Error analyzing sentiment with OpenAI:', error);
    throw error;
  }
}

export async function GET() {
  try {
    // Fetch social media posts
    const socialResponse = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000'}/api/social`, {
      cache: 'no-store'
    });

    if (!socialResponse.ok) {
      throw new Error('Failed to fetch social media data');
    }

    const socialData = await socialResponse.json();
    const posts: SocialPost[] = socialData.posts || [];

    if (posts.length === 0) {
      return NextResponse.json(
        { error: 'No posts found to analyze' },
        { status: 404 }
      );
    }

    // Use demo mode if OpenAI key is not configured
    if (DEMO_MODE || socialData.demoMode) {
      console.log('Running in DEMO mode for sentiment analysis');
      return NextResponse.json(getDemoSentimentData(posts));
    }

    // Analyze sentiment with AI
    const sentimentData = await analyzeSentimentWithAI(posts);

    return NextResponse.json(sentimentData);
  } catch (error) {
    console.error('Error in sentiment API:', error);

    // Fallback to demo data on error
    const demoData = getDemoSentimentData([]);
    return NextResponse.json(demoData);
  }
}

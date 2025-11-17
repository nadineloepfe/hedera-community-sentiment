export interface SocialPost {
  id: string;
  text: string;
  source: 'twitter' | 'reddit';
  author: string;
  timestamp: string;
  url: string;
}

export interface TalkingPoint {
  topic: string;
  summary: string;
  sentiment: 'positive' | 'negative' | 'neutral';
  mentionCount: number;
}

export interface SentimentData {
  score: number;
  posts: SocialPost[];
  talkingPoints: TalkingPoint[];
  lastUpdated: string;
}

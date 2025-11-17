# Hedera Community Sentiment

A real-time sentiment analysis web application that monitors Hedera (HBAR) community discussions across X (Twitter) and Reddit, providing an overall sentiment score (0-100) and key talking points.

## Features

- **Real-time Sentiment Score**: AI-powered analysis providing a 0-100 sentiment score
- **Community Talking Points**: Automatically extracted key topics and discussions
- **Multi-Platform Monitoring**: Aggregates data from both X (Twitter) and Reddit
- **Beautiful UI**: Clean, modern interface with gradient design
- **Demo Mode**: Works out of the box with sample data while you configure API keys

## Tech Stack

- **Framework**: Next.js 14 (React)
- **Language**: TypeScript
- **AI**: OpenAI GPT-4o-mini for sentiment analysis
- **APIs**: X (Twitter) API v2, Reddit API
- **Styling**: Custom CSS with responsive design

## Getting Started

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure Environment Variables

Copy the example environment file:

```bash
cp .env.example .env
```

Edit `.env` and add your API keys:

```env
# OpenAI API Key (required for AI sentiment analysis)
OPENAI_API_KEY=your_openai_api_key_here

# X (Twitter) API Credentials
TWITTER_BEARER_TOKEN=your_twitter_bearer_token_here

# Reddit API Credentials
REDDIT_CLIENT_ID=your_reddit_client_id_here
REDDIT_CLIENT_SECRET=your_reddit_client_secret_here
REDDIT_USER_AGENT=HederaSentimentBot/1.0
```

### 3. Run the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Demo Mode

The app works immediately with demo data if API keys are not configured. This allows you to:
- See the UI and functionality
- Test the interface
- Understand the data structure

Once you add API keys, the app will automatically switch to live data.

## Getting API Keys

### OpenAI API Key
1. Go to [OpenAI Platform](https://platform.openai.com/)
2. Sign up or log in
3. Navigate to API Keys section
4. Create a new API key
5. Add credits to your account (pay-as-you-go)

### X (Twitter) API
1. Go to [Twitter Developer Portal](https://developer.twitter.com/)
2. Create a new app
3. Get your Bearer Token from the app settings
4. Add to `.env` as `TWITTER_BEARER_TOKEN`

### Reddit API
1. Go to [Reddit Apps](https://www.reddit.com/prefs/apps)
2. Click "Create App" or "Create Another App"
3. Select "script" as the app type
4. Note your Client ID and Client Secret
5. Add both to `.env`

## How It Works

1. **Data Collection**: The app fetches recent posts mentioning "Hedera" or "HBAR" from X and Reddit
2. **AI Analysis**: OpenAI analyzes the posts to:
   - Calculate an overall sentiment score (0-100)
   - Identify key talking points
   - Categorize sentiment for each topic (positive/negative/neutral)
3. **Real-time Display**: Results are displayed in a beautiful, easy-to-read dashboard
4. **Refresh**: Click the refresh button to get the latest data

## Project Structure

```
hedera-community-sentiment/
├── app/
│   ├── api/
│   │   ├── sentiment/
│   │   │   └── route.ts          # Sentiment analysis endpoint
│   │   └── social/
│   │       └── route.ts          # Social media data fetching
│   ├── globals.css              # Global styles
│   ├── layout.tsx               # Root layout
│   └── page.tsx                 # Main page component
├── lib/
│   └── types.ts                 # TypeScript type definitions
├── .env.example                 # Example environment variables
├── next.config.js               # Next.js configuration
├── package.json                 # Dependencies
└── tsconfig.json                # TypeScript configuration
```

## Building for Production

```bash
npm run build
npm start
```

## Notes

- The app caches no data to ensure you always get the latest sentiment
- Sentiment analysis uses GPT-4o-mini for cost-effective, accurate results
- The sentiment score is calculated based on the tone, language, and context of community posts
- API rate limits apply based on your subscription tier for each service

## Future Enhancements

- Historical sentiment tracking (charts over time)
- Filter by platform (X only, Reddit only)
- Export reports
- Sentiment alerts/notifications
- More social platforms (Discord, Telegram)

## License

MIT

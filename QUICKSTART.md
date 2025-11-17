# Quick Start Guide

## Try it Right Now (Demo Mode)

The app works immediately with demo data:

```bash
npm run dev
```

Then open http://localhost:3000 in your browser.

You'll see a working sentiment dashboard with sample Hedera community data!

## Add Real Data (Optional)

### Step 1: Get an OpenAI API Key (for AI sentiment analysis)

1. Go to https://platform.openai.com/
2. Create an account or sign in
3. Navigate to API Keys
4. Click "Create new secret key"
5. Copy the key

### Step 2: Get Twitter/X API Access (optional)

1. Go to https://developer.twitter.com/
2. Apply for developer access
3. Create a new app
4. Get your Bearer Token

### Step 3: Get Reddit API Access (optional)

1. Go to https://www.reddit.com/prefs/apps
2. Click "Create App"
3. Select "script" type
4. Note your Client ID and Secret

### Step 4: Configure Environment

```bash
cp .env.example .env
```

Edit `.env` and add your keys:

```env
OPENAI_API_KEY=sk-...
TWITTER_BEARER_TOKEN=AAA...
REDDIT_CLIENT_ID=...
REDDIT_CLIENT_SECRET=...
```

### Step 5: Restart the app

```bash
# Stop the dev server (Ctrl+C)
npm run dev
```

Now you'll see real-time sentiment data!

## What You'll See

- **Sentiment Score (0-100)**: AI-calculated overall community sentiment
- **Talking Points**: Key topics being discussed
- **Real-time Data**: Click "Refresh Data" to get the latest

## Troubleshooting

**App won't start?**
- Make sure you ran `npm install`
- Check that port 3000 is available

**No data showing?**
- That's expected if you haven't added API keys
- The demo data should still work

**TypeScript errors?**
- Run `npm install` again
- Make sure you're using Node.js 18 or higher

## Next Steps

- Customize the UI in `app/page.tsx`
- Adjust sentiment analysis in `app/api/sentiment/route.ts`
- Add more data sources in `app/api/social/route.ts`

Enjoy your Hedera Community Sentiment Dashboard!

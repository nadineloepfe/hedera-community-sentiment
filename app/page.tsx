'use client';

import { useState, useEffect } from 'react';
import { SentimentData } from '@/lib/types';

export default function Home() {
  const [data, setData] = useState<SentimentData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchSentiment = async () => {
    setLoading(true);
    setError(null);

    try {
      const response = await fetch('/api/sentiment');

      if (!response.ok) {
        throw new Error('Failed to fetch sentiment data');
      }

      const result = await response.json();
      setData(result);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSentiment();
  }, []);

  const getSentimentColor = (score: number) => {
    if (score >= 70) return '#10b981'; // green
    if (score >= 40) return '#f59e0b'; // yellow
    return '#ef4444'; // red
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleString();
  };

  return (
    <div className="container">
      <header className="header">
        <h1>Hedera Community Sentiment</h1>
        <p>Real-time analysis of community discussions on X and Reddit</p>
      </header>

      <main className="dashboard">
        {loading && (
          <div className="loading">
            <div className="loading-spinner"></div>
            <p>Analyzing community sentiment...</p>
          </div>
        )}

        {error && (
          <div className="error">
            <strong>Error:</strong> {error}
            <br />
            <button className="refresh-button" onClick={fetchSentiment} style={{ marginTop: '1rem' }}>
              Try Again
            </button>
          </div>
        )}

        {!loading && !error && data && (
          <>
            <section className="score-section">
              <div className="score-label">Overall Sentiment Score</div>
              <div className="score-display">
                <div
                  className="score-circle"
                  style={{
                    background: `linear-gradient(135deg, ${getSentimentColor(data.score)} 0%, ${getSentimentColor(data.score)}dd 100%)`
                  }}
                >
                  {data.score}
                </div>
              </div>
              <div className="score-subtitle">
                {data.score >= 70 ? 'Very Positive' : data.score >= 40 ? 'Neutral' : 'Negative'}
              </div>
              <button
                className="refresh-button"
                onClick={fetchSentiment}
                disabled={loading}
              >
                Refresh Data
              </button>
            </section>

            <section className="talking-points">
              <h2>Key Community Talking Points</h2>
              {data.talkingPoints.map((point, index) => (
                <div key={index} className="point-card">
                  <div className="point-header">
                    <h3 className="point-topic">{point.topic}</h3>
                    <span className={`sentiment-badge sentiment-${point.sentiment}`}>
                      {point.sentiment}
                    </span>
                  </div>
                  <p className="point-summary">{point.summary}</p>
                  <p className="point-mentions">
                    Mentioned in {point.mentionCount} {point.mentionCount === 1 ? 'post' : 'posts'}
                  </p>
                </div>
              ))}
            </section>

            <div className="last-updated">
              Last updated: {formatDate(data.lastUpdated)}
            </div>
          </>
        )}
      </main>
    </div>
  );
}

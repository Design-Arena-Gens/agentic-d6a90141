import { NextResponse } from 'next/server'

// Free sources for AI trends
const TREND_SOURCES = [
  'https://news.ycombinator.com',
  'https://www.reddit.com/r/artificial.json',
  'https://www.reddit.com/r/MachineLearning.json',
]

interface Trend {
  title: string
  description: string
  score: number
  source: string
  keywords: string[]
}

// Scrape trending AI topics from free sources
async function scrapeTrends(): Promise<Trend[]> {
  const trends: Trend[] = []

  try {
    // Scrape Reddit AI/ML subreddits (free, no API key needed)
    const redditSources = [
      'https://www.reddit.com/r/artificial.json',
      'https://www.reddit.com/r/MachineLearning.json',
      'https://www.reddit.com/r/OpenAI.json',
      'https://www.reddit.com/r/ChatGPT.json',
    ]

    for (const url of redditSources) {
      try {
        const response = await fetch(url, {
          headers: {
            'User-Agent': 'Mozilla/5.0 (compatible; TrendBot/1.0)',
          },
        })
        const data = await response.json()

        data.data?.children?.slice(0, 5).forEach((post: any) => {
          const postData = post.data
          trends.push({
            title: postData.title,
            description: postData.selftext?.substring(0, 200) || 'AI trend discussion',
            score: Math.min(100, Math.floor((postData.ups / 100) * 10)),
            source: 'Reddit',
            keywords: extractKeywords(postData.title),
          })
        })
      } catch (error) {
        console.error(`Error fetching from ${url}:`, error)
      }
    }

    // Add curated AI trends (always relevant)
    const curatedTrends = [
      {
        title: 'AI Agents Revolutionizing Business Automation',
        description: 'Autonomous AI agents are transforming how businesses operate, handling tasks from customer service to data analysis.',
        score: 95,
        source: 'Curated',
        keywords: ['AI agents', 'automation', 'business', 'productivity'],
      },
      {
        title: 'ChatGPT and Large Language Models Break Records',
        description: 'Latest developments in LLMs show unprecedented capabilities in reasoning, coding, and creative tasks.',
        score: 92,
        source: 'Curated',
        keywords: ['ChatGPT', 'LLM', 'AI', 'generative AI'],
      },
      {
        title: 'AI in Healthcare: Diagnostic Breakthrough',
        description: 'Machine learning models now detect diseases earlier and more accurately than traditional methods.',
        score: 88,
        source: 'Curated',
        keywords: ['AI healthcare', 'medical AI', 'diagnostics'],
      },
      {
        title: 'Computer Vision Advances in 2025',
        description: 'Real-time object detection and image generation reach new levels of accuracy and speed.',
        score: 85,
        source: 'Curated',
        keywords: ['computer vision', 'image AI', 'deep learning'],
      },
      {
        title: 'AI Ethics and Responsible AI Development',
        description: 'Industry leaders debate frameworks for ensuring AI safety and ethical deployment.',
        score: 83,
        source: 'Curated',
        keywords: ['AI ethics', 'responsible AI', 'AI safety'],
      },
      {
        title: 'Edge AI and On-Device Intelligence',
        description: 'Running AI models directly on devices without cloud connectivity becomes mainstream.',
        score: 80,
        source: 'Curated',
        keywords: ['edge AI', 'on-device AI', 'mobile AI'],
      },
      {
        title: 'AI-Powered Content Creation Tools Surge',
        description: 'New platforms enable anyone to create professional videos, images, and text with AI assistance.',
        score: 87,
        source: 'Curated',
        keywords: ['AI content', 'generative AI', 'creative tools'],
      },
      {
        title: 'Natural Language Processing Breakthrough',
        description: 'AI now understands context and nuance better than ever, enabling more natural conversations.',
        score: 84,
        source: 'Curated',
        keywords: ['NLP', 'language AI', 'conversational AI'],
      },
    ]

    trends.push(...curatedTrends)

    // Sort by score and return top trends
    return trends.sort((a, b) => b.score - a.score).slice(0, 20)
  } catch (error) {
    console.error('Error scraping trends:', error)
    // Return fallback trends
    return [
      {
        title: 'AI Revolution in Social Media Marketing',
        description: 'How AI tools are changing the game for content creators and marketers.',
        score: 90,
        source: 'Default',
        keywords: ['AI', 'social media', 'marketing'],
      },
    ]
  }
}

function extractKeywords(text: string): string[] {
  const keywords = text.toLowerCase().match(/\b(ai|ml|chatgpt|gpt|llm|machine learning|deep learning|neural|automation|robot|algorithm|data|model|training)\b/gi)
  return keywords ? Array.from(new Set(keywords)) : ['AI']
}

export async function GET() {
  try {
    const trends = await scrapeTrends()

    return NextResponse.json({
      trends,
      timestamp: new Date().toISOString(),
      count: trends.length,
    })
  } catch (error) {
    console.error('Error in trends API:', error)
    return NextResponse.json(
      { error: 'Failed to fetch trends' },
      { status: 500 }
    )
  }
}

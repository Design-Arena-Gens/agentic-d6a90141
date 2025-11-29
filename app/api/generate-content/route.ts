import { NextResponse } from 'next/server'

interface ContentRequest {
  trend: {
    title: string
    description: string
    keywords: string[]
  }
}

// Generate platform-optimized content without paid APIs
function generatePlatformContent(trend: any) {
  const { title, description, keywords = [] } = trend
  const keywordStr = keywords.join(' ')

  // Content generation using free template-based approach
  const templates = {
    youtube: {
      title: `🔥 ${title} | Complete Guide 2025`,
      description: `${description}\n\n🎯 In this video:\n- Latest updates on ${keywords[0] || 'AI'}\n- Real-world applications\n- Future predictions\n\n💡 Get FREE AI Automation Setup: [Link in Bio]\n\n#AI #Technology #Innovation #${keywords[0] || 'Tech'}`,
      duration: '10-15 min',
      format: 'Tutorial/Explanation',
    },
    instagram: {
      caption: `${title} 🚀\n\n${description.substring(0, 100)}...\n\n💬 What's your take on this?\n\n🔥 Want to automate YOUR business with AI? DM us "AUTOMATE"\n\n#AI #ArtificialIntelligence #Technology #Innovation #TechTrends #${keywords[0]?.replace(/\s/g, '') || 'AI'} #Automation #FutureTech`,
      hashtags: '#AI #MachineLearning #Tech #Innovation #Automation',
      type: 'Carousel/Reel',
    },
    tiktok: {
      script: `Hook: "${title}!" 🤯\n\nBody: ${description.substring(0, 80)}... This changes EVERYTHING!\n\nCTA: Follow for more AI updates! 🚀\n\nComment "AUTOMATE" for free setup guide`,
      hashtags: '#AI #Tech #Innovation #LearnOnTikTok #TechTok #FYP',
      duration: '15-30 seconds',
    },
    linkedin: {
      post: `${title}\n\n${description}\n\n🔑 Key Takeaways:\n• ${keywords[0] || 'AI'} is reshaping industries\n• Early adopters gain competitive advantage\n• Automation drives efficiency\n\n💼 At our company, we help businesses implement AI automation with ZERO upfront investment. Interested in learning how?\n\nComment "AUTOMATION" below or DM me.\n\n#AI #BusinessAutomation #Innovation #Technology #DigitalTransformation`,
      type: 'Professional insight',
    },
    facebook: {
      post: `🔥 ${title}\n\n${description}\n\n${keywords[0] || 'AI'} is revolutionizing how we work and live. Are you ready for the change?\n\n👉 Want to implement AI automation in YOUR business with zero investment? \n\nComment "INTERESTED" below or message us directly!\n\n🔔 Follow our page for daily AI updates and tips!\n\n#AI #Technology #Innovation #Automation #Business`,
      imageIdea: 'Eye-catching AI-themed graphic',
    },
    twitter: {
      thread: [
        `🚨 ${title.substring(0, 100)}`,
        `${description.substring(0, 250)}`,
        `Why this matters:\n• ${keywords[0] || 'AI'} adoption accelerating\n• New opportunities emerging\n• Game-changing potential`,
        `Want to leverage AI for YOUR business?\n\n🎁 Free AI automation setup\n💰 Zero investment required\n🚀 DM "AUTOMATE" to get started`,
      ].join('\n\n'),
      hashtags: '#AI #Tech #Innovation',
    },
    pinterest: {
      title: title,
      description: `${description}\n\nDiscover how ${keywords[0] || 'AI'} can transform your business! Click to learn more about FREE AI automation solutions.`,
      boardSuggestion: 'AI & Technology Trends',
      pinType: 'Idea Pin / Infographic',
    },
    google: {
      blogTitle: `${title}: Complete Guide for 2025`,
      metaDescription: description.substring(0, 155),
      outline: `
1. Introduction to ${keywords[0] || 'AI'}
2. Current Trends and Developments
3. Real-World Applications
4. Implementation Strategies
5. Future Outlook
6. How We Can Help (AI Automation Services)
      `.trim(),
      keywords: keywords.join(', '),
    },
  }

  return {
    topic: title,
    content: templates,
    timestamp: new Date().toISOString(),
    platformCount: Object.keys(templates).length,
  }
}

export async function POST(request: Request) {
  try {
    const body: ContentRequest = await request.json()
    const { trend } = body

    if (!trend || !trend.title) {
      return NextResponse.json(
        { error: 'Invalid trend data' },
        { status: 400 }
      )
    }

    const content = generatePlatformContent(trend)

    return NextResponse.json(content)
  } catch (error) {
    console.error('Error generating content:', error)
    return NextResponse.json(
      { error: 'Failed to generate content' },
      { status: 500 }
    )
  }
}

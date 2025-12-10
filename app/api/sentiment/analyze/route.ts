import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const { text, transcript } = await request.json();

    if (!text && !transcript) {
      return NextResponse.json(
        { error: 'Text or transcript is required' },
        { status: 400 }
      );
    }

    const contentToAnalyze = text || transcript.join(' ');

    // Sentiment analysis
    // In production, use OpenAI, Azure Cognitive Services, or custom ML model

    console.log('Analyzing sentiment for content length:', contentToAnalyze.length);

    // Simple rule-based sentiment analysis for demo
    const positiveWords = ['great', 'excellent', 'happy', 'satisfied', 'wonderful', 'fantastic', 'love', 'perfect', 'thank', 'appreciate'];
    const negativeWords = ['bad', 'terrible', 'angry', 'frustrated', 'hate', 'disappointed', 'awful', 'worst', 'complaint', 'issue'];

    const lowerContent = contentToAnalyze.toLowerCase();

    let positiveCount = 0;
    let negativeCount = 0;

    positiveWords.forEach(word => {
      const matches = lowerContent.match(new RegExp(word, 'g'));
      if (matches) positiveCount += matches.length;
    });

    negativeWords.forEach(word => {
      const matches = lowerContent.match(new RegExp(word, 'g'));
      if (matches) negativeCount += matches.length;
    });

    let sentiment: 'positive' | 'neutral' | 'negative';
    let score: number;

    if (positiveCount > negativeCount) {
      sentiment = 'positive';
      score = Math.min(0.5 + (positiveCount * 0.1), 0.95);
    } else if (negativeCount > positiveCount) {
      sentiment = 'negative';
      score = Math.max(0.5 - (negativeCount * 0.1), 0.05);
    } else {
      sentiment = 'neutral';
      score = 0.5;
    }

    // Example OpenAI integration (commented out)
    /*
    const OpenAI = require('openai');
    const openai = new OpenAI({
      apiKey: process.env.OPENAI_API_KEY,
    });

    const completion = await openai.chat.completions.create({
      model: "gpt-4",
      messages: [
        {
          role: "system",
          content: "Analyze the sentiment of the following text. Respond with JSON: {sentiment: 'positive'|'neutral'|'negative', score: 0-1, emotions: [...], reasoning: '...'}"
        },
        {
          role: "user",
          content: contentToAnalyze
        }
      ],
    });

    const sentimentResult = JSON.parse(completion.choices[0].message.content);
    */

    return NextResponse.json({
      success: true,
      sentiment: {
        overall: sentiment,
        score: score,
        confidence: 0.85,
        emotions: sentiment === 'positive' ? ['satisfied', 'pleased'] :
                 sentiment === 'negative' ? ['frustrated', 'concerned'] :
                 ['neutral', 'calm'],
        breakdown: {
          positiveIndicators: positiveCount,
          negativeIndicators: negativeCount,
        },
        timestamp: new Date().toISOString(),
      }
    });

  } catch (error) {
    console.error('Error analyzing sentiment:', error);
    return NextResponse.json(
      { error: 'Failed to analyze sentiment' },
      { status: 500 }
    );
  }
}

import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const { transcript, callMetadata } = await request.json();

    if (!transcript || !Array.isArray(transcript)) {
      return NextResponse.json(
        { error: 'Valid transcript array is required' },
        { status: 400 }
      );
    }

    console.log('Generating summary for transcript with', transcript.length, 'lines');

    // In production, use OpenAI or other AI service for intelligent summarization
    // This demo uses rule-based extraction

    const fullTranscript = transcript.join('\n');

    // Extract key highlights using keyword matching
    const keyPhrases = [
      'interested in',
      'need help',
      'problem with',
      'would like to',
      'can you',
      'pricing',
      'cost',
      'contract',
      'follow up',
      'schedule',
      'cancel',
      'refund',
      'upgrade',
      'downgrade',
    ];

    const highlights: string[] = [];
    const lowerTranscript = fullTranscript.toLowerCase();

    keyPhrases.forEach(phrase => {
      if (lowerTranscript.includes(phrase)) {
        // Find the sentence containing this phrase
        const sentences = fullTranscript.split(/[.!?]/);
        const matchingSentence = sentences.find(s => s.toLowerCase().includes(phrase));
        if (matchingSentence && !highlights.includes(matchingSentence.trim())) {
          highlights.push(matchingSentence.trim());
        }
      }
    });

    // Generate summary
    const summary = generateSummary(transcript, highlights);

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
          content: "You are a call summarization expert. Provide a concise summary of the call, extract 3-5 key highlights, and identify any action items. Format as JSON."
        },
        {
          role: "user",
          content: `Call Transcript:\n${fullTranscript}\n\nMetadata: ${JSON.stringify(callMetadata)}`
        }
      ],
    });

    const aiResult = JSON.parse(completion.choices[0].message.content);
    */

    return NextResponse.json({
      success: true,
      summary: {
        briefSummary: summary,
        keyHighlights: highlights.slice(0, 5),
        actionItems: extractActionItems(transcript),
        topics: extractTopics(fullTranscript),
        duration: callMetadata?.duration || 0,
        sentiment: callMetadata?.sentiment || 'neutral',
        timestamp: new Date().toISOString(),
      }
    });

  } catch (error) {
    console.error('Error generating summary:', error);
    return NextResponse.json(
      { error: 'Failed to generate summary' },
      { status: 500 }
    );
  }
}

function generateSummary(transcript: string[], highlights: string[]): string {
  const hasIssue = transcript.some(line =>
    line.toLowerCase().includes('issue') ||
    line.toLowerCase().includes('problem')
  );

  const hasSale = transcript.some(line =>
    line.toLowerCase().includes('interested') ||
    line.toLowerCase().includes('purchase') ||
    line.toLowerCase().includes('pricing')
  );

  if (hasIssue) {
    return 'Customer contacted support regarding an issue. The problem was addressed and resolution steps were provided.';
  } else if (hasSale) {
    return 'Sales inquiry call. Customer expressed interest in products/services. Pricing and details were discussed.';
  } else {
    return 'General inquiry call. Customer questions were answered and necessary information was provided.';
  }
}

function extractActionItems(transcript: string[]): string[] {
  const actionKeywords = ['will send', 'follow up', 'schedule', 'callback', 'email', 'need to'];
  const actions: string[] = [];

  transcript.forEach(line => {
    const lower = line.toLowerCase();
    if (actionKeywords.some(keyword => lower.includes(keyword))) {
      actions.push(line.replace(/^(Agent:|Caller:)\s*/i, ''));
    }
  });

  return actions.slice(0, 3);
}

function extractTopics(text: string): string[] {
  const topics = new Set<string>();

  const topicMap: { [key: string]: string } = {
    'account': 'Account Management',
    'billing': 'Billing',
    'payment': 'Payment',
    'support': 'Technical Support',
    'pricing': 'Pricing',
    'feature': 'Features',
    'upgrade': 'Upgrade',
    'cancel': 'Cancellation',
    'refund': 'Refund',
    'contract': 'Contract',
  };

  const lower = text.toLowerCase();

  Object.entries(topicMap).forEach(([keyword, topic]) => {
    if (lower.includes(keyword)) {
      topics.add(topic);
    }
  });

  return Array.from(topics);
}

import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    // Generate TwiML response for Twilio Voice
    const twiml = `<?xml version="1.0" encoding="UTF-8"?>
<Response>
  <Say voice="Polly.Joanna">
    Hello! Thank you for calling. This is an AI-powered voice assistant. Your call is being recorded for quality and security purposes. How can I assist you today?
  </Say>
  <Record
    action="${process.env.NEXT_PUBLIC_APP_URL}/api/voice/recording"
    method="POST"
    transcribe="true"
    transcribeCallback="${process.env.NEXT_PUBLIC_APP_URL}/api/voice/transcription"
    maxLength="300"
    playBeep="true"
  />
</Response>`;

    return new NextResponse(twiml, {
      status: 200,
      headers: {
        'Content-Type': 'text/xml',
      },
    });

  } catch (error) {
    console.error('Error generating TwiML:', error);
    return new NextResponse('Error generating voice response', { status: 500 });
  }
}

export async function GET(request: NextRequest) {
  // Handle GET requests for voice callbacks
  const twiml = `<?xml version="1.0" encoding="UTF-8"?>
<Response>
  <Say voice="Polly.Joanna">
    Welcome to our AI voice system. Please hold while we connect you.
  </Say>
  <Dial>
    <Number>${process.env.TWILIO_PHONE_NUMBER}</Number>
  </Dial>
</Response>`;

  return new NextResponse(twiml, {
    status: 200,
    headers: {
      'Content-Type': 'text/xml',
    },
  });
}

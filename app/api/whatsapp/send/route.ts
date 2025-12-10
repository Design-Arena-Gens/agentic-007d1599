import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const { phoneNumber, message } = await request.json();

    if (!phoneNumber || !message) {
      return NextResponse.json(
        { error: 'Phone number and message are required' },
        { status: 400 }
      );
    }

    console.log('Sending WhatsApp message to:', phoneNumber);

    // WhatsApp Business API integration
    // In production, use WhatsApp Business API or services like:
    // - Twilio WhatsApp API
    // - Meta WhatsApp Business Platform
    // - MessageBird
    // - Vonage

    // Example Twilio WhatsApp integration (commented out)
    /*
    const twilio = require('twilio');
    const accountSid = process.env.TWILIO_ACCOUNT_SID;
    const authToken = process.env.TWILIO_AUTH_TOKEN;
    const client = twilio(accountSid, authToken);

    const whatsappMessage = await client.messages.create({
      body: message,
      from: `whatsapp:${process.env.TWILIO_PHONE_NUMBER}`,
      to: `whatsapp:${phoneNumber}`
    });

    return NextResponse.json({
      success: true,
      messageSid: whatsappMessage.sid,
      status: whatsappMessage.status,
    });
    */

    // Example Meta WhatsApp Business API integration (commented out)
    /*
    const response = await fetch(
      `https://graph.facebook.com/v18.0/${process.env.WHATSAPP_PHONE_NUMBER_ID}/messages`,
      {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${process.env.WHATSAPP_API_KEY}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          messaging_product: 'whatsapp',
          recipient_type: 'individual',
          to: phoneNumber.replace(/\D/g, ''),
          type: 'text',
          text: {
            preview_url: false,
            body: message
          }
        }),
      }
    );

    const result = await response.json();

    if (!response.ok) {
      throw new Error(result.error?.message || 'Failed to send WhatsApp message');
    }

    return NextResponse.json({
      success: true,
      messageId: result.messages[0].id,
      status: 'sent',
    });
    */

    // Simulated response for demo
    return NextResponse.json({
      success: true,
      messageId: 'wamid.' + Math.random().toString(36).substring(2, 15),
      status: 'sent',
      phoneNumber: phoneNumber,
      timestamp: new Date().toISOString(),
      message: message.substring(0, 100) + (message.length > 100 ? '...' : ''),
    });

  } catch (error: any) {
    console.error('Error sending WhatsApp message:', error);
    return NextResponse.json(
      { error: error.message || 'Failed to send WhatsApp message' },
      { status: 500 }
    );
  }
}

export async function GET(request: NextRequest) {
  try {
    // Webhook verification for WhatsApp Business API
    const { searchParams } = new URL(request.url);
    const mode = searchParams.get('hub.mode');
    const token = searchParams.get('hub.verify_token');
    const challenge = searchParams.get('hub.challenge');

    // Verify webhook (replace with your actual verify token)
    const VERIFY_TOKEN = process.env.WHATSAPP_VERIFY_TOKEN || 'your_verify_token';

    if (mode === 'subscribe' && token === VERIFY_TOKEN) {
      console.log('WhatsApp webhook verified');
      return new NextResponse(challenge, { status: 200 });
    } else {
      return NextResponse.json(
        { error: 'Verification failed' },
        { status: 403 }
      );
    }

  } catch (error) {
    console.error('Error verifying webhook:', error);
    return NextResponse.json(
      { error: 'Webhook verification failed' },
      { status: 500 }
    );
  }
}

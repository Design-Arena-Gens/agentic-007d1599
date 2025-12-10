# Voice AI System

A comprehensive voice AI platform with inbound/outbound calling, voice biometrics, CRM, sentiment analysis, transcription, and WhatsApp integration.

## Features

- **Voice Calling**: Outbound and inbound call functionality
- **Voice Biometrics**: Real-time voice authentication and verification
- **CRM Integration**: Contact management with call history tracking
- **Sentiment Analysis**: Real-time emotion detection during calls
- **Transcription**: Live call transcription and recording
- **Key Highlights**: AI-powered extraction of important call moments
- **WhatsApp Integration**: Send follow-up messages to callers
- **Analytics Dashboard**: Comprehensive metrics and insights

## Setup

1. Install dependencies:
```bash
npm install
```

2. Configure environment variables (copy `.env.example` to `.env`):
```bash
TWILIO_ACCOUNT_SID=your_twilio_account_sid
TWILIO_AUTH_TOKEN=your_twilio_auth_token
TWILIO_PHONE_NUMBER=your_twilio_phone_number
OPENAI_API_KEY=your_openai_api_key
WHATSAPP_API_KEY=your_whatsapp_business_api_key
```

3. Run development server:
```bash
npm run dev
```

4. Build for production:
```bash
npm run build
```

## Production Integration

### Twilio Setup
1. Create a Twilio account
2. Get a phone number with voice capabilities
3. Configure webhooks to point to your API endpoints

### WhatsApp Setup
1. Set up WhatsApp Business API
2. Use Twilio WhatsApp or Meta Business Platform
3. Configure webhook endpoints

### Voice Biometrics
Integrate with services like:
- Pindrop
- Nuance Voice Biometrics
- Custom ML models

## API Endpoints

- `POST /api/calls/outbound` - Initiate outbound call
- `POST /api/calls/end` - End call and process data
- `POST /api/voice/biometric` - Voice authentication
- `POST /api/sentiment/analyze` - Sentiment analysis
- `POST /api/transcript/summarize` - Generate call summary
- `POST /api/whatsapp/send` - Send WhatsApp message
- `GET/POST /api/crm/contacts` - CRM operations

## Tech Stack

- Next.js 14
- React 18
- TypeScript
- Tailwind CSS
- Twilio Voice SDK
- OpenAI API
- Recharts

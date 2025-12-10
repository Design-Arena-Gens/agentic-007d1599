'use client';

import { useState } from 'react';
import { Phone, Download, MessageCircle, ChevronDown, ChevronUp, Send } from 'lucide-react';

interface CallRecord {
  id: string;
  phoneNumber: string;
  contactName: string;
  type: 'inbound' | 'outbound';
  duration: number;
  timestamp: string;
  sentiment: 'positive' | 'neutral' | 'negative';
  voiceMatch: number;
  transcript: string[];
  keyHighlights: string[];
  summary: string;
}

export default function CallHistory() {
  const [expandedCall, setExpandedCall] = useState<string | null>(null);
  const [whatsappMessage, setWhatsappMessage] = useState<{ [key: string]: string }>({});

  const callHistory: CallRecord[] = [
    {
      id: '1',
      phoneNumber: '+1 (555) 123-4567',
      contactName: 'John Smith',
      type: 'outbound',
      duration: 342,
      timestamp: '2025-12-10 14:32:15',
      sentiment: 'positive',
      voiceMatch: 95.3,
      transcript: [
        'Agent: Hello John, this is a follow-up call regarding your recent inquiry.',
        'John: Hi! Yes, I was interested in learning more about your premium package.',
        'Agent: Absolutely! The premium package includes 24/7 support, advanced analytics, and priority processing.',
        'John: That sounds great. What\'s the pricing like?',
        'Agent: Our premium package is $299 per month with a 20% discount for annual subscriptions.',
        'John: I\'m interested. Can you send me the details via email?',
        'Agent: Of course! I\'ll send that right away. Is there anything else I can help with?',
        'John: No, that\'s all for now. Thanks!',
      ],
      keyHighlights: [
        'Customer expressed interest in premium package',
        'Pricing discussed: $299/month',
        'Requested email with details',
        'High engagement and positive tone throughout'
      ],
      summary: 'Successful sales call with John Smith. Customer showed strong interest in premium package and requested detailed information via email. Follow-up scheduled for contract finalization.'
    },
    {
      id: '2',
      phoneNumber: '+1 (555) 987-6543',
      contactName: 'Sarah Johnson',
      type: 'inbound',
      duration: 218,
      timestamp: '2025-12-10 11:15:43',
      sentiment: 'neutral',
      voiceMatch: 92.1,
      transcript: [
        'Sarah: Hi, I\'m calling about an issue with my account.',
        'Agent: I\'m sorry to hear that. Let me pull up your account. Can you describe the issue?',
        'Sarah: I\'m not receiving email notifications anymore.',
        'Agent: I see. Let me check your notification settings.',
        'Agent: It looks like notifications were accidentally disabled. I\'ve re-enabled them for you.',
        'Sarah: Thank you. Will I start receiving them immediately?',
        'Agent: Yes, you should receive notifications within the next few minutes.',
        'Sarah: Great, thanks for your help.',
      ],
      keyHighlights: [
        'Technical support request - email notifications',
        'Issue resolved: Re-enabled notification settings',
        'Customer satisfied with quick resolution',
        'No escalation needed'
      ],
      summary: 'Technical support call resolved efficiently. Email notification settings were re-enabled. Customer satisfied with resolution time.'
    },
    {
      id: '3',
      phoneNumber: '+1 (555) 456-7890',
      contactName: 'Michael Chen',
      type: 'outbound',
      duration: 165,
      timestamp: '2025-12-09 16:45:22',
      sentiment: 'negative',
      voiceMatch: 88.7,
      transcript: [
        'Agent: Hello Michael, I\'m calling to follow up on your contract renewal.',
        'Michael: I\'m actually not happy with the service lately.',
        'Agent: I\'m sorry to hear that. Can you tell me what concerns you have?',
        'Michael: The response times have been really slow, and I\'ve had several issues.',
        'Agent: I understand your frustration. Let me escalate this to our customer success team.',
        'Michael: I\'d appreciate that. I need to see improvements soon.',
        'Agent: Absolutely. They\'ll reach out within 24 hours. Is there anything immediate I can help with?',
        'Michael: No, I\'ll wait for their call.',
      ],
      keyHighlights: [
        'Customer dissatisfaction with service quality',
        'Main complaint: Slow response times',
        'Escalated to customer success team',
        'Risk of churn - requires immediate attention'
      ],
      summary: 'Renewal call revealed customer dissatisfaction. Issues with response times reported. Case escalated to customer success team for immediate follow-up within 24 hours.'
    }
  ];

  const formatDuration = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const getSentimentColor = (sentiment: string) => {
    switch (sentiment) {
      case 'positive': return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200';
      case 'negative': return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200';
      default: return 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300';
    }
  };

  const sendWhatsAppMessage = async (callRecord: CallRecord) => {
    const message = whatsappMessage[callRecord.id] || `Hi ${callRecord.contactName.split(' ')[0]}, thank you for your recent call. ${callRecord.summary}`;

    try {
      const response = await fetch('/api/whatsapp/send', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          phoneNumber: callRecord.phoneNumber,
          message: message,
        }),
      });

      if (response.ok) {
        alert('WhatsApp message sent successfully!');
        setWhatsappMessage({ ...whatsappMessage, [callRecord.id]: '' });
      } else {
        alert('Failed to send WhatsApp message. Please check your configuration.');
      }
    } catch (error) {
      console.error('Error sending WhatsApp:', error);
      alert('Error sending WhatsApp message.');
    }
  };

  const exportTranscript = (callRecord: CallRecord) => {
    const content = `
Call Record Export
==================

Contact: ${callRecord.contactName}
Phone: ${callRecord.phoneNumber}
Date: ${callRecord.timestamp}
Duration: ${formatDuration(callRecord.duration)}
Type: ${callRecord.type}
Sentiment: ${callRecord.sentiment}
Voice Match: ${callRecord.voiceMatch}%

SUMMARY
-------
${callRecord.summary}

KEY HIGHLIGHTS
--------------
${callRecord.keyHighlights.map((h, i) => `${i + 1}. ${h}`).join('\n')}

TRANSCRIPT
----------
${callRecord.transcript.join('\n')}
    `.trim();

    const blob = new Blob([content], { type: 'text/plain' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `call-${callRecord.id}-${callRecord.contactName.replace(' ', '-')}.txt`;
    a.click();
    window.URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Call History & Transcripts</h2>
        <div className="text-sm text-gray-600 dark:text-gray-400">
          Total Calls: <span className="font-bold">{callHistory.length}</span>
        </div>
      </div>

      <div className="space-y-4">
        {callHistory.map((call) => (
          <div key={call.id} className="card">
            <div className="flex justify-between items-start mb-4">
              <div className="flex-1">
                <div className="flex items-center space-x-3 mb-2">
                  <Phone className={`h-5 w-5 ${call.type === 'inbound' ? 'text-blue-600' : 'text-green-600'}`} />
                  <h3 className="text-lg font-bold text-gray-900 dark:text-white">{call.contactName}</h3>
                  <span className={`text-xs px-2 py-1 rounded ${call.type === 'inbound' ? 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200' : 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'}`}>
                    {call.type}
                  </span>
                  <span className={`text-xs px-2 py-1 rounded ${getSentimentColor(call.sentiment)}`}>
                    {call.sentiment}
                  </span>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm text-gray-600 dark:text-gray-400">
                  <div>
                    <span className="font-medium">Phone:</span> {call.phoneNumber}
                  </div>
                  <div>
                    <span className="font-medium">Duration:</span> {formatDuration(call.duration)}
                  </div>
                  <div>
                    <span className="font-medium">Time:</span> {call.timestamp}
                  </div>
                  <div>
                    <span className="font-medium">Voice Match:</span> {call.voiceMatch}%
                  </div>
                </div>
              </div>

              <div className="flex space-x-2">
                <button
                  onClick={() => exportTranscript(call)}
                  className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors"
                  title="Export Transcript"
                >
                  <Download className="h-5 w-5 text-gray-600 dark:text-gray-400" />
                </button>
                <button
                  onClick={() => setExpandedCall(expandedCall === call.id ? null : call.id)}
                  className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors"
                >
                  {expandedCall === call.id ? (
                    <ChevronUp className="h-5 w-5 text-gray-600 dark:text-gray-400" />
                  ) : (
                    <ChevronDown className="h-5 w-5 text-gray-600 dark:text-gray-400" />
                  )}
                </button>
              </div>
            </div>

            <div className="bg-gray-50 dark:bg-gray-700/50 rounded-lg p-4 mb-4">
              <h4 className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">Summary</h4>
              <p className="text-sm text-gray-700 dark:text-gray-300">{call.summary}</p>
            </div>

            {expandedCall === call.id && (
              <div className="space-y-4 border-t border-gray-200 dark:border-gray-700 pt-4">
                <div className="bg-yellow-50 dark:bg-yellow-900/20 rounded-lg p-4">
                  <h4 className="text-sm font-semibold text-yellow-900 dark:text-yellow-300 mb-3">Key Highlights</h4>
                  <ul className="space-y-2">
                    {call.keyHighlights.map((highlight, index) => (
                      <li key={index} className="text-sm text-yellow-800 dark:text-yellow-400 flex items-start">
                        <span className="mr-2">•</span>
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="bg-gray-50 dark:bg-gray-700/50 rounded-lg p-4">
                  <h4 className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-3">Full Transcript</h4>
                  <div className="space-y-2 max-h-96 overflow-y-auto">
                    {call.transcript.map((line, index) => (
                      <div
                        key={index}
                        className={`text-sm p-2 rounded ${
                          line.startsWith('Agent:')
                            ? 'bg-blue-50 dark:bg-blue-900/20 text-blue-900 dark:text-blue-300'
                            : 'bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-200'
                        }`}
                      >
                        {line}
                      </div>
                    ))}
                  </div>
                </div>

                <div className="bg-green-50 dark:bg-green-900/20 rounded-lg p-4">
                  <div className="flex items-center space-x-2 mb-3">
                    <MessageCircle className="h-5 w-5 text-green-600" />
                    <h4 className="text-sm font-semibold text-green-900 dark:text-green-300">Send WhatsApp Follow-up</h4>
                  </div>
                  <textarea
                    value={whatsappMessage[call.id] || `Hi ${call.contactName.split(' ')[0]}, thank you for your recent call. ${call.summary}`}
                    onChange={(e) => setWhatsappMessage({ ...whatsappMessage, [call.id]: e.target.value })}
                    rows={3}
                    className="w-full px-3 py-2 border border-green-200 dark:border-green-800 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-200 text-sm"
                    placeholder="Enter WhatsApp message..."
                  />
                  <button
                    onClick={() => sendWhatsAppMessage(call)}
                    className="mt-3 bg-green-600 hover:bg-green-700 text-white font-medium py-2 px-4 rounded-lg transition-colors duration-200 flex items-center space-x-2"
                  >
                    <Send className="h-4 w-4" />
                    <span>Send WhatsApp Message</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

'use client';

import { useState, useEffect } from 'react';
import { Phone, PhoneOff, PhoneOutgoing, PhoneIncoming, Mic, MicOff, Volume2, VolumeX } from 'lucide-react';

export default function CallInterface() {
  const [callStatus, setCallStatus] = useState<'idle' | 'outbound' | 'inbound' | 'active'>('idle');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [isMuted, setIsMuted] = useState(false);
  const [isSpeakerOn, setIsSpeakerOn] = useState(true);
  const [callDuration, setCallDuration] = useState(0);
  const [transcript, setTranscript] = useState<string[]>([]);
  const [voiceBiometricMatch, setVoiceBiometricMatch] = useState<number | null>(null);
  const [sentiment, setSentiment] = useState<'positive' | 'neutral' | 'negative'>('neutral');

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (callStatus === 'active') {
      interval = setInterval(() => {
        setCallDuration((prev) => prev + 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [callStatus]);

  const formatDuration = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const initiateOutboundCall = async () => {
    if (!phoneNumber) return;

    setCallStatus('outbound');

    try {
      const response = await fetch('/api/calls/outbound', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ phoneNumber }),
      });

      if (response.ok) {
        setTimeout(() => {
          setCallStatus('active');
          simulateCall();
        }, 2000);
      }
    } catch (error) {
      console.error('Error initiating call:', error);
      setCallStatus('idle');
    }
  };

  const acceptInboundCall = () => {
    setCallStatus('active');
    simulateCall();
  };

  const endCall = async () => {
    try {
      await fetch('/api/calls/end', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          phoneNumber,
          duration: callDuration,
          transcript,
          sentiment,
          voiceBiometricMatch
        }),
      });
    } catch (error) {
      console.error('Error ending call:', error);
    }

    setCallStatus('idle');
    setCallDuration(0);
    setTranscript([]);
    setVoiceBiometricMatch(null);
    setSentiment('neutral');
  };

  const simulateCall = () => {
    setTimeout(() => {
      setVoiceBiometricMatch(92.5);
    }, 3000);

    const sampleTranscript = [
      'Agent: Hello, thank you for calling. How can I help you today?',
      'Caller: Hi, I need assistance with my account.',
      'Agent: I\'d be happy to help. Let me pull up your information.',
    ];

    sampleTranscript.forEach((line, index) => {
      setTimeout(() => {
        setTranscript((prev) => [...prev, line]);
        if (line.includes('help') || line.includes('happy')) {
          setSentiment('positive');
        }
      }, (index + 1) * 4000);
    });
  };

  const simulateInboundCall = () => {
    setCallStatus('inbound');
    setPhoneNumber('+1234567890');
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="card">
          <h2 className="text-2xl font-bold mb-6 text-gray-900 dark:text-white">Call Controls</h2>

          {callStatus === 'idle' && (
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Phone Number
                </label>
                <input
                  type="tel"
                  value={phoneNumber}
                  onChange={(e) => setPhoneNumber(e.target.value)}
                  placeholder="+1 (555) 000-0000"
                  className="input-field"
                />
              </div>

              <div className="flex space-x-4">
                <button
                  onClick={initiateOutboundCall}
                  disabled={!phoneNumber}
                  className="call-button flex-1 flex items-center justify-center space-x-2"
                >
                  <PhoneOutgoing className="h-5 w-5" />
                  <span>Make Outbound Call</span>
                </button>

                <button
                  onClick={simulateInboundCall}
                  className="btn-secondary flex-1 flex items-center justify-center space-x-2"
                >
                  <PhoneIncoming className="h-5 w-5" />
                  <span>Simulate Inbound</span>
                </button>
              </div>
            </div>
          )}

          {callStatus === 'inbound' && (
            <div className="space-y-4">
              <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-blue-600 dark:text-blue-400 font-medium">Incoming Call</p>
                    <p className="text-lg font-bold text-gray-900 dark:text-white">{phoneNumber}</p>
                  </div>
                  <PhoneIncoming className="h-8 w-8 text-blue-600 animate-bounce" />
                </div>
              </div>

              <div className="flex space-x-4">
                <button
                  onClick={acceptInboundCall}
                  className="call-button flex-1 flex items-center justify-center space-x-2"
                >
                  <Phone className="h-5 w-5" />
                  <span>Accept</span>
                </button>

                <button
                  onClick={() => setCallStatus('idle')}
                  className="end-call-button flex-1 flex items-center justify-center space-x-2"
                >
                  <PhoneOff className="h-5 w-5" />
                  <span>Decline</span>
                </button>
              </div>
            </div>
          )}

          {callStatus === 'outbound' && (
            <div className="space-y-4">
              <div className="bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-lg p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-yellow-600 dark:text-yellow-400 font-medium">Calling...</p>
                    <p className="text-lg font-bold text-gray-900 dark:text-white">{phoneNumber}</p>
                  </div>
                  <PhoneOutgoing className="h-8 w-8 text-yellow-600 animate-pulse" />
                </div>
              </div>
            </div>
          )}

          {callStatus === 'active' && (
            <div className="space-y-4">
              <div className="bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg p-4">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <p className="text-sm text-green-600 dark:text-green-400 font-medium">Active Call</p>
                    <p className="text-lg font-bold text-gray-900 dark:text-white">{phoneNumber}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-2xl font-mono font-bold text-gray-900 dark:text-white">
                      {formatDuration(callDuration)}
                    </p>
                  </div>
                </div>

                {voiceBiometricMatch && (
                  <div className="mb-4">
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                        Voice Biometric Match
                      </span>
                      <span className="text-sm font-bold text-green-600">{voiceBiometricMatch}%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div
                        className="bg-green-600 h-2 rounded-full transition-all duration-500"
                        style={{ width: `${voiceBiometricMatch}%` }}
                      ></div>
                    </div>
                  </div>
                )}

                <div className="flex space-x-2">
                  <button
                    onClick={() => setIsMuted(!isMuted)}
                    className={`flex-1 py-3 px-4 rounded-lg font-medium transition-colors ${
                      isMuted
                        ? 'bg-red-100 text-red-700 dark:bg-red-900 dark:text-red-200'
                        : 'bg-gray-100 text-gray-700 dark:bg-gray-700 dark:text-gray-200'
                    }`}
                  >
                    {isMuted ? <MicOff className="h-5 w-5 mx-auto" /> : <Mic className="h-5 w-5 mx-auto" />}
                  </button>

                  <button
                    onClick={() => setIsSpeakerOn(!isSpeakerOn)}
                    className={`flex-1 py-3 px-4 rounded-lg font-medium transition-colors ${
                      !isSpeakerOn
                        ? 'bg-red-100 text-red-700 dark:bg-red-900 dark:text-red-200'
                        : 'bg-gray-100 text-gray-700 dark:bg-gray-700 dark:text-gray-200'
                    }`}
                  >
                    {isSpeakerOn ? <Volume2 className="h-5 w-5 mx-auto" /> : <VolumeX className="h-5 w-5 mx-auto" />}
                  </button>
                </div>
              </div>

              <button
                onClick={endCall}
                className="end-call-button w-full flex items-center justify-center space-x-2"
              >
                <PhoneOff className="h-5 w-5" />
                <span>End Call</span>
              </button>
            </div>
          )}
        </div>

        <div className="card">
          <h2 className="text-2xl font-bold mb-6 text-gray-900 dark:text-white">Live Analytics</h2>

          <div className="space-y-4">
            <div className="bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20 rounded-lg p-4 border border-blue-200 dark:border-blue-800">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Sentiment</span>
                <span className={`status-badge ${
                  sentiment === 'positive' ? 'status-active' :
                  sentiment === 'negative' ? 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200' :
                  'status-inactive'
                }`}>
                  {sentiment.charAt(0).toUpperCase() + sentiment.slice(1)}
                </span>
              </div>
            </div>

            <div className="bg-gray-50 dark:bg-gray-700/50 rounded-lg p-4">
              <h3 className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-3">
                Live Transcript
              </h3>
              <div className="space-y-2 max-h-64 overflow-y-auto">
                {transcript.length === 0 ? (
                  <p className="text-sm text-gray-500 dark:text-gray-400 italic">
                    Transcript will appear here during call...
                  </p>
                ) : (
                  transcript.map((line, index) => (
                    <div key={index} className="text-sm text-gray-800 dark:text-gray-200 pb-2 border-b border-gray-200 dark:border-gray-600 last:border-0">
                      {line}
                    </div>
                  ))
                )}
              </div>
            </div>

            {callStatus === 'active' && (
              <div className="bg-purple-50 dark:bg-purple-900/20 rounded-lg p-4 border border-purple-200 dark:border-purple-800">
                <h3 className="text-sm font-semibold text-purple-900 dark:text-purple-300 mb-2">
                  AI Processing Active
                </h3>
                <ul className="text-xs text-purple-700 dark:text-purple-400 space-y-1">
                  <li>✓ Real-time transcription</li>
                  <li>✓ Voice biometric analysis</li>
                  <li>✓ Sentiment detection</li>
                  <li>✓ Key highlights extraction</li>
                </ul>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

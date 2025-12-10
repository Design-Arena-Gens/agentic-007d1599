'use client';

import { useState } from 'react';
import { Phone, PhoneIncoming, PhoneOutgoing, Users, TrendingUp, MessageSquare, Mic } from 'lucide-react';
import CallInterface from '@/components/CallInterface';
import CRMDashboard from '@/components/CRMDashboard';
import AnalyticsDashboard from '@/components/AnalyticsDashboard';
import CallHistory from '@/components/CallHistory';

export default function Home() {
  const [activeTab, setActiveTab] = useState<'call' | 'crm' | 'analytics' | 'history'>('call');

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800">
      <nav className="bg-white dark:bg-gray-800 shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center">
              <Phone className="h-8 w-8 text-blue-600" />
              <span className="ml-2 text-xl font-bold text-gray-900 dark:text-white">
                Voice AI System
              </span>
            </div>
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2 px-4 py-2 bg-green-100 dark:bg-green-900 rounded-full">
                <div className="h-2 w-2 bg-green-600 rounded-full animate-pulse"></div>
                <span className="text-sm font-medium text-green-800 dark:text-green-200">System Online</span>
              </div>
            </div>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg overflow-hidden">
          <div className="border-b border-gray-200 dark:border-gray-700">
            <nav className="flex -mb-px">
              <button
                onClick={() => setActiveTab('call')}
                className={`py-4 px-6 text-center border-b-2 font-medium text-sm flex items-center space-x-2 ${
                  activeTab === 'call'
                    ? 'border-blue-500 text-blue-600 dark:text-blue-400'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                <Mic className="h-5 w-5" />
                <span>Call Interface</span>
              </button>
              <button
                onClick={() => setActiveTab('crm')}
                className={`py-4 px-6 text-center border-b-2 font-medium text-sm flex items-center space-x-2 ${
                  activeTab === 'crm'
                    ? 'border-blue-500 text-blue-600 dark:text-blue-400'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                <Users className="h-5 w-5" />
                <span>CRM</span>
              </button>
              <button
                onClick={() => setActiveTab('analytics')}
                className={`py-4 px-6 text-center border-b-2 font-medium text-sm flex items-center space-x-2 ${
                  activeTab === 'analytics'
                    ? 'border-blue-500 text-blue-600 dark:text-blue-400'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                <TrendingUp className="h-5 w-5" />
                <span>Analytics</span>
              </button>
              <button
                onClick={() => setActiveTab('history')}
                className={`py-4 px-6 text-center border-b-2 font-medium text-sm flex items-center space-x-2 ${
                  activeTab === 'history'
                    ? 'border-blue-500 text-blue-600 dark:text-blue-400'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                <MessageSquare className="h-5 w-5" />
                <span>Call History</span>
              </button>
            </nav>
          </div>

          <div className="p-6">
            {activeTab === 'call' && <CallInterface />}
            {activeTab === 'crm' && <CRMDashboard />}
            {activeTab === 'analytics' && <AnalyticsDashboard />}
            {activeTab === 'history' && <CallHistory />}
          </div>
        </div>
      </div>
    </div>
  );
}

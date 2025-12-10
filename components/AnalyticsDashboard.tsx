'use client';

import { LineChart, Line, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { TrendingUp, TrendingDown, Phone, Clock, Smile, Frown, Meh } from 'lucide-react';

export default function AnalyticsDashboard() {
  const callVolumeData = [
    { day: 'Mon', inbound: 45, outbound: 32 },
    { day: 'Tue', inbound: 52, outbound: 38 },
    { day: 'Wed', inbound: 48, outbound: 41 },
    { day: 'Thu', inbound: 61, outbound: 45 },
    { day: 'Fri', inbound: 55, outbound: 39 },
    { day: 'Sat', inbound: 28, outbound: 15 },
    { day: 'Sun', inbound: 22, outbound: 12 },
  ];

  const sentimentData = [
    { name: 'Positive', value: 62, color: '#10b981' },
    { name: 'Neutral', value: 28, color: '#6b7280' },
    { name: 'Negative', value: 10, color: '#ef4444' },
  ];

  const avgCallDurationData = [
    { week: 'Week 1', duration: 285 },
    { week: 'Week 2', duration: 312 },
    { week: 'Week 3', duration: 298 },
    { week: 'Week 4', duration: 325 },
  ];

  const voiceBiometricData = [
    { range: '90-100%', count: 145 },
    { range: '80-89%', count: 78 },
    { range: '70-79%', count: 23 },
    { range: '<70%', count: 8 },
  ];

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Analytics Dashboard</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="card">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-gray-600 dark:text-gray-400">Total Calls</span>
            <Phone className="h-5 w-5 text-blue-600" />
          </div>
          <div className="flex items-end justify-between">
            <div>
              <p className="text-3xl font-bold text-gray-900 dark:text-white">1,247</p>
              <p className="text-sm text-green-600 flex items-center mt-1">
                <TrendingUp className="h-4 w-4 mr-1" />
                +12.5% from last week
              </p>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-gray-600 dark:text-gray-400">Avg Duration</span>
            <Clock className="h-5 w-5 text-purple-600" />
          </div>
          <div className="flex items-end justify-between">
            <div>
              <p className="text-3xl font-bold text-gray-900 dark:text-white">5:18</p>
              <p className="text-sm text-green-600 flex items-center mt-1">
                <TrendingUp className="h-4 w-4 mr-1" />
                +8% from last week
              </p>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-gray-600 dark:text-gray-400">Voice Match Rate</span>
            <Smile className="h-5 w-5 text-green-600" />
          </div>
          <div className="flex items-end justify-between">
            <div>
              <p className="text-3xl font-bold text-gray-900 dark:text-white">94.2%</p>
              <p className="text-sm text-green-600 flex items-center mt-1">
                <TrendingUp className="h-4 w-4 mr-1" />
                +2.1% from last week
              </p>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-gray-600 dark:text-gray-400">Positive Sentiment</span>
            <Smile className="h-5 w-5 text-yellow-600" />
          </div>
          <div className="flex items-end justify-between">
            <div>
              <p className="text-3xl font-bold text-gray-900 dark:text-white">62%</p>
              <p className="text-sm text-red-600 flex items-center mt-1">
                <TrendingDown className="h-4 w-4 mr-1" />
                -3% from last week
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="card">
          <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4">Call Volume Trends</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={callVolumeData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="day" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="inbound" fill="#3b82f6" name="Inbound Calls" />
              <Bar dataKey="outbound" fill="#10b981" name="Outbound Calls" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="card">
          <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4">Sentiment Distribution</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={sentimentData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
              >
                {sentimentData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
          <div className="flex justify-center space-x-6 mt-4">
            <div className="flex items-center space-x-2">
              <Smile className="h-5 w-5 text-green-600" />
              <span className="text-sm text-gray-600 dark:text-gray-400">Positive: 62%</span>
            </div>
            <div className="flex items-center space-x-2">
              <Meh className="h-5 w-5 text-gray-600" />
              <span className="text-sm text-gray-600 dark:text-gray-400">Neutral: 28%</span>
            </div>
            <div className="flex items-center space-x-2">
              <Frown className="h-5 w-5 text-red-600" />
              <span className="text-sm text-gray-600 dark:text-gray-400">Negative: 10%</span>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="card">
          <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4">Average Call Duration</h3>
          <ResponsiveContainer width="100%" height={250}>
            <LineChart data={avgCallDurationData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="week" />
              <YAxis />
              <Tooltip formatter={(value) => `${value}s`} />
              <Legend />
              <Line type="monotone" dataKey="duration" stroke="#8b5cf6" strokeWidth={2} name="Duration (seconds)" />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="card">
          <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4">Voice Biometric Match Distribution</h3>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={voiceBiometricData} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis type="number" />
              <YAxis dataKey="range" type="category" />
              <Tooltip />
              <Bar dataKey="count" fill="#06b6d4" name="Number of Calls" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="card">
        <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4">Key Insights</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          <div className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-4 border border-blue-200 dark:border-blue-800">
            <h4 className="font-semibold text-blue-900 dark:text-blue-300 mb-2">Peak Call Time</h4>
            <p className="text-sm text-blue-700 dark:text-blue-400">
              Thursdays show 24% more call volume than average. Consider staffing adjustments.
            </p>
          </div>

          <div className="bg-green-50 dark:bg-green-900/20 rounded-lg p-4 border border-green-200 dark:border-green-800">
            <h4 className="font-semibold text-green-900 dark:text-green-300 mb-2">Voice Authentication</h4>
            <p className="text-sm text-green-700 dark:text-green-400">
              94.2% average match rate indicates strong biometric performance across all calls.
            </p>
          </div>

          <div className="bg-yellow-50 dark:bg-yellow-900/20 rounded-lg p-4 border border-yellow-200 dark:border-yellow-800">
            <h4 className="font-semibold text-yellow-900 dark:text-yellow-300 mb-2">Sentiment Alert</h4>
            <p className="text-sm text-yellow-700 dark:text-yellow-400">
              Negative sentiment increased 3%. Review recent call recordings for training opportunities.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

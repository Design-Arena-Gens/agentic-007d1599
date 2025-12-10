'use client';

import { useState } from 'react';
import { Search, Plus, Edit, Trash2, Phone, Mail, MapPin, Calendar } from 'lucide-react';

interface Contact {
  id: string;
  name: string;
  phone: string;
  email: string;
  company: string;
  lastContact: string;
  status: 'active' | 'inactive';
  voicePrintId?: string;
  totalCalls: number;
  averageSentiment: 'positive' | 'neutral' | 'negative';
  notes: string;
}

export default function CRMDashboard() {
  const [contacts, setContacts] = useState<Contact[]>([
    {
      id: '1',
      name: 'John Smith',
      phone: '+1 (555) 123-4567',
      email: 'john.smith@example.com',
      company: 'Acme Corp',
      lastContact: '2025-12-09',
      status: 'active',
      voicePrintId: 'VP-12345',
      totalCalls: 24,
      averageSentiment: 'positive',
      notes: 'Preferred contact time: 2-4 PM EST'
    },
    {
      id: '2',
      name: 'Sarah Johnson',
      phone: '+1 (555) 987-6543',
      email: 'sarah.j@example.com',
      company: 'TechStart Inc',
      lastContact: '2025-12-08',
      status: 'active',
      voicePrintId: 'VP-12346',
      totalCalls: 15,
      averageSentiment: 'neutral',
      notes: 'Interested in premium features'
    },
    {
      id: '3',
      name: 'Michael Chen',
      phone: '+1 (555) 456-7890',
      email: 'mchen@example.com',
      company: 'Global Solutions',
      lastContact: '2025-11-28',
      status: 'inactive',
      totalCalls: 8,
      averageSentiment: 'positive',
      notes: 'Follow up on contract renewal'
    }
  ]);

  const [searchTerm, setSearchTerm] = useState('');
  const [selectedContact, setSelectedContact] = useState<Contact | null>(null);
  const [isAddingContact, setIsAddingContact] = useState(false);

  const filteredContacts = contacts.filter(contact =>
    contact.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    contact.phone.includes(searchTerm) ||
    contact.company.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getSentimentColor = (sentiment: string) => {
    switch (sentiment) {
      case 'positive': return 'text-green-600 bg-green-100 dark:bg-green-900 dark:text-green-200';
      case 'negative': return 'text-red-600 bg-red-100 dark:bg-red-900 dark:text-red-200';
      default: return 'text-gray-600 bg-gray-100 dark:bg-gray-700 dark:text-gray-300';
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Customer Relationship Management</h2>
        <button
          onClick={() => setIsAddingContact(true)}
          className="btn-primary flex items-center space-x-2"
        >
          <Plus className="h-5 w-5" />
          <span>Add Contact</span>
        </button>
      </div>

      <div className="card">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
          <input
            type="text"
            placeholder="Search contacts by name, phone, or company..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="input-field pl-10"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-4">
          {filteredContacts.map((contact) => (
            <div
              key={contact.id}
              className="card hover:shadow-lg transition-shadow cursor-pointer"
              onClick={() => setSelectedContact(contact)}
            >
              <div className="flex justify-between items-start">
                <div className="flex-1">
                  <div className="flex items-center space-x-3 mb-2">
                    <h3 className="text-lg font-bold text-gray-900 dark:text-white">{contact.name}</h3>
                    <span className={`status-badge ${contact.status === 'active' ? 'status-active' : 'status-inactive'}`}>
                      {contact.status}
                    </span>
                    {contact.voicePrintId && (
                      <span className="text-xs bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200 px-2 py-1 rounded">
                        Voice Verified
                      </span>
                    )}
                  </div>

                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div className="flex items-center space-x-2 text-gray-600 dark:text-gray-400">
                      <Phone className="h-4 w-4" />
                      <span>{contact.phone}</span>
                    </div>
                    <div className="flex items-center space-x-2 text-gray-600 dark:text-gray-400">
                      <Mail className="h-4 w-4" />
                      <span>{contact.email}</span>
                    </div>
                    <div className="flex items-center space-x-2 text-gray-600 dark:text-gray-400">
                      <MapPin className="h-4 w-4" />
                      <span>{contact.company}</span>
                    </div>
                    <div className="flex items-center space-x-2 text-gray-600 dark:text-gray-400">
                      <Calendar className="h-4 w-4" />
                      <span>Last: {contact.lastContact}</span>
                    </div>
                  </div>

                  <div className="mt-3 flex items-center space-x-4 text-sm">
                    <span className="text-gray-600 dark:text-gray-400">
                      <strong>{contact.totalCalls}</strong> calls
                    </span>
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${getSentimentColor(contact.averageSentiment)}`}>
                      {contact.averageSentiment} sentiment
                    </span>
                  </div>
                </div>

                <div className="flex space-x-2">
                  <button className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors">
                    <Edit className="h-4 w-4 text-gray-600 dark:text-gray-400" />
                  </button>
                  <button className="p-2 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors">
                    <Trash2 className="h-4 w-4 text-red-600 dark:text-red-400" />
                  </button>
                </div>
              </div>
            </div>
          ))}

          {filteredContacts.length === 0 && (
            <div className="card text-center py-12">
              <p className="text-gray-500 dark:text-gray-400">No contacts found</p>
            </div>
          )}
        </div>

        <div className="space-y-4">
          {selectedContact ? (
            <div className="card">
              <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4">Contact Details</h3>

              <div className="space-y-4">
                <div>
                  <label className="text-xs font-medium text-gray-500 dark:text-gray-400 uppercase">Name</label>
                  <p className="text-sm font-medium text-gray-900 dark:text-white">{selectedContact.name}</p>
                </div>

                <div>
                  <label className="text-xs font-medium text-gray-500 dark:text-gray-400 uppercase">Phone</label>
                  <p className="text-sm font-medium text-gray-900 dark:text-white">{selectedContact.phone}</p>
                </div>

                <div>
                  <label className="text-xs font-medium text-gray-500 dark:text-gray-400 uppercase">Email</label>
                  <p className="text-sm font-medium text-gray-900 dark:text-white">{selectedContact.email}</p>
                </div>

                <div>
                  <label className="text-xs font-medium text-gray-500 dark:text-gray-400 uppercase">Company</label>
                  <p className="text-sm font-medium text-gray-900 dark:text-white">{selectedContact.company}</p>
                </div>

                {selectedContact.voicePrintId && (
                  <div>
                    <label className="text-xs font-medium text-gray-500 dark:text-gray-400 uppercase">Voice Print ID</label>
                    <p className="text-sm font-mono font-medium text-blue-600 dark:text-blue-400">{selectedContact.voicePrintId}</p>
                  </div>
                )}

                <div>
                  <label className="text-xs font-medium text-gray-500 dark:text-gray-400 uppercase">Notes</label>
                  <p className="text-sm text-gray-700 dark:text-gray-300">{selectedContact.notes}</p>
                </div>

                <div className="pt-4 border-t border-gray-200 dark:border-gray-700">
                  <button className="call-button w-full flex items-center justify-center space-x-2">
                    <Phone className="h-5 w-5" />
                    <span>Call {selectedContact.name.split(' ')[0]}</span>
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <div className="card text-center py-12">
              <p className="text-gray-500 dark:text-gray-400">Select a contact to view details</p>
            </div>
          )}

          <div className="card">
            <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4">Quick Stats</h3>
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600 dark:text-gray-400">Total Contacts</span>
                <span className="text-lg font-bold text-gray-900 dark:text-white">{contacts.length}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600 dark:text-gray-400">Active</span>
                <span className="text-lg font-bold text-green-600">{contacts.filter(c => c.status === 'active').length}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600 dark:text-gray-400">Voice Verified</span>
                <span className="text-lg font-bold text-blue-600">{contacts.filter(c => c.voicePrintId).length}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

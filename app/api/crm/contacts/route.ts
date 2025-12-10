import { NextRequest, NextResponse } from 'next/server';

// In-memory storage for demo (use database in production)
let contacts: any[] = [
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
  }
];

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const search = searchParams.get('search');
    const status = searchParams.get('status');

    let filteredContacts = contacts;

    if (search) {
      const searchLower = search.toLowerCase();
      filteredContacts = filteredContacts.filter(contact =>
        contact.name.toLowerCase().includes(searchLower) ||
        contact.phone.includes(search) ||
        contact.company.toLowerCase().includes(searchLower) ||
        contact.email.toLowerCase().includes(searchLower)
      );
    }

    if (status) {
      filteredContacts = filteredContacts.filter(contact => contact.status === status);
    }

    return NextResponse.json({
      success: true,
      contacts: filteredContacts,
      total: filteredContacts.length,
    });

  } catch (error) {
    console.error('Error fetching contacts:', error);
    return NextResponse.json(
      { error: 'Failed to fetch contacts' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const contactData = await request.json();

    const newContact = {
      id: Date.now().toString(),
      ...contactData,
      totalCalls: 0,
      averageSentiment: 'neutral',
      status: contactData.status || 'active',
      lastContact: new Date().toISOString().split('T')[0],
    };

    contacts.push(newContact);

    return NextResponse.json({
      success: true,
      contact: newContact,
    }, { status: 201 });

  } catch (error) {
    console.error('Error creating contact:', error);
    return NextResponse.json(
      { error: 'Failed to create contact' },
      { status: 500 }
    );
  }
}

export async function PUT(request: NextRequest) {
  try {
    const { id, ...updateData } = await request.json();

    const contactIndex = contacts.findIndex(c => c.id === id);

    if (contactIndex === -1) {
      return NextResponse.json(
        { error: 'Contact not found' },
        { status: 404 }
      );
    }

    contacts[contactIndex] = {
      ...contacts[contactIndex],
      ...updateData,
    };

    return NextResponse.json({
      success: true,
      contact: contacts[contactIndex],
    });

  } catch (error) {
    console.error('Error updating contact:', error);
    return NextResponse.json(
      { error: 'Failed to update contact' },
      { status: 500 }
    );
  }
}

export async function DELETE(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');

    if (!id) {
      return NextResponse.json(
        { error: 'Contact ID is required' },
        { status: 400 }
      );
    }

    const contactIndex = contacts.findIndex(c => c.id === id);

    if (contactIndex === -1) {
      return NextResponse.json(
        { error: 'Contact not found' },
        { status: 404 }
      );
    }

    contacts.splice(contactIndex, 1);

    return NextResponse.json({
      success: true,
      message: 'Contact deleted successfully',
    });

  } catch (error) {
    console.error('Error deleting contact:', error);
    return NextResponse.json(
      { error: 'Failed to delete contact' },
      { status: 500 }
    );
  }
}

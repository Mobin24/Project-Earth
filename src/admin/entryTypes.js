// What each form collects and how the admin panel shows it
export const entryTypes = {
  applications: {
    title: 'Applications',
    empty: 'No applications yet. They appear here when someone fills in the Get involved form.',
    search: ['name', 'email', 'phone', 'affiliation'],
    statuses: ['new', 'contacted', 'accepted', 'rejected'],
    kinds: ['member', 'volunteer', 'sponsor'],
    summary: (row) => [row.kind, row.interest || row.affiliation].filter(Boolean).join(', '),
    fields: [
      ['kind', 'Applied as'],
      ['phone', 'Phone'],
      ['affiliation', 'University or workplace'],
      ['interest', 'Area or organization type'],
      ['notes', 'Their message'],
    ],
    columns: ['created_at', 'kind', 'name', 'email', 'phone', 'affiliation', 'interest', 'notes', 'status', 'staff_note'],
  },
  contact_messages: {
    title: 'Messages',
    empty: 'No messages yet. They appear here when someone uses the contact form.',
    search: ['name', 'email', 'topic', 'message'],
    statuses: ['new', 'replied', 'closed'],
    summary: (row) => row.topic || row.message,
    fields: [
      ['topic', 'Topic'],
      ['message', 'Message'],
    ],
    columns: ['created_at', 'name', 'email', 'topic', 'message', 'status', 'staff_note'],
  },
  subscribers: {
    title: 'Subscribers',
    empty: 'No subscribers yet. They appear here when someone signs up for the newsletter.',
    search: ['email'],
    columns: ['created_at', 'email'],
  },
};

export const formatDate = (value) =>
  new Date(value).toLocaleString('en-GB', { day: 'numeric', month: 'short', year: 'numeric', hour: 'numeric', minute: '2-digit', hour12: true });

export const capitalize = (text) => text.charAt(0).toUpperCase() + text.slice(1);

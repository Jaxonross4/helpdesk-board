export async function GET() {
  const tickets = [
    {
      id: 't-1001',
      title: 'Cannot connect to VPN',
      description: 'User reports intermittent VPN connectivity errors.',
      priority: 'High',
      status: 'Open',
      assignee: 'Unassigned',
      updatedAt: '2025-10-31T14:05:00Z'
    },
    {
      id: 't-1002',
      title: 'Email not syncing on mobile',
      description: 'Outlook mobile app is not syncing new emails.',
      priority: 'Medium',
      status: 'In Progress',
      assignee: 'Alex Johnson',
      updatedAt: '2025-10-31T10:15:00Z'
    },
    {
      id: 't-1003',
      title: 'Printer offline in Room 204',
      description: 'Network printer shows offline to all users.',
      priority: 'Low',
      status: 'Open',
      assignee: 'Unassigned',
      updatedAt: '2025-10-30T09:00:00Z'
    },
    {
      id: 't-1004',
      title: 'Password reset request',
      description: 'User forgot password and needs reset.',
      priority: 'Low',
      status: 'Resolved',
      assignee: 'Helpdesk Bot',
      updatedAt: '2025-10-31T08:00:00Z'
    },
    {
      id: 't-1005',
      title: 'Laptop running slow',
      description: 'Performance issue after last Windows update.',
      priority: 'Medium',
      status: 'On Hold',
      assignee: 'Chris Lee',
      updatedAt: '2025-10-29T12:30:00Z'
    },
    {
      id: 't-1006',
      title: 'Cannot access shared drive',
      description: 'Permission denied on department shared drive.',
      priority: 'High',
      status: 'Open',
      assignee: 'Unassigned',
      updatedAt: '2025-10-31T11:45:00Z'
    },
    {
      id: 't-1007',
      title: 'New hire setup',
      description: 'Create account, email, and laptop for new employee.',
      priority: 'Medium',
      status: 'In Progress',
      assignee: 'Taylor Smith',
      updatedAt: '2025-10-30T15:20:00Z'
    },
    {
      id: 't-1008',
      title: 'Zoom license upgrade',
      description: 'User needs large meeting add-on.',
      priority: 'Low',
      status: 'Open',
      assignee: 'Unassigned',
      updatedAt: '2025-10-28T14:00:00Z'
    },
    {
      id: 't-1009',
      title: 'Security alert on workstation',
      description: 'Antivirus detected suspicious activity.',
      priority: 'Critical',
      status: 'In Progress',
      assignee: 'Security Team',
      updatedAt: '2025-10-31T13:30:00Z'
    },
    {
      id: 't-1010',
      title: 'Wi-Fi unstable on 3rd floor',
      description: 'Multiple users report dropped Wi-Fi.',
      priority: 'High',
      status: 'Open',
      assignee: 'Network Team',
      updatedAt: '2025-10-31T09:50:00Z'
    },
    {
      id: 't-1011',
      title: 'VPN account locked',
      description: 'User entered wrong password too many times.',
      priority: 'Medium',
      status: 'Resolved',
      assignee: 'Helpdesk',
      updatedAt: '2025-10-30T16:10:00Z'
    },
    {
      id: 't-1012',
      title: 'Request for admin rights',
      description: 'User needs temporary admin rights to install software.',
      priority: 'Low',
      status: 'On Hold',
      assignee: 'IT Manager',
      updatedAt: '2025-10-29T07:45:00Z'
    },
    {
      id: 't-1013',
      title: 'Teams calls dropping',
      description: 'Voice quality poor during peak hours.',
      priority: 'Medium',
      status: 'Open',
      assignee: 'Unassigned',
      updatedAt: '2025-10-31T13:00:00Z'
    },
    {
      id: 't-1014',
      title: 'Database access needed',
      description: 'Analyst needs read-only access.',
      priority: 'High',
      status: 'In Progress',
      assignee: 'DBA',
      updatedAt: '2025-10-31T12:10:00Z'
    }
  ];

  return Response.json(tickets);
}


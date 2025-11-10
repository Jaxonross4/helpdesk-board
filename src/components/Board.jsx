'use client';

import { useEffect, useState } from 'react';
import StatusFilter from './StatusFilter';
import PriorityFilter from './PriorityFilter';
import SearchBox from './SearchBox';
import TicketList from './TicketList';
import MyQueueSummary from './MyQueueSummary';
import StatusMessage from './StatusMessage';

export default function Board() {
  const [tickets, setTickets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [priorityFilter, setPriorityFilter] = useState('All');
  const [search, setSearch] = useState('');
  // queue will be like { 't-1001': true }
  const [queue, setQueue] = useState({});

  // 1) fetch tickets on mount
  useEffect(() => {
    async function loadTickets() {
      try {
        const res = await fetch('/api/tickets');
        if (!res.ok) {
          throw new Error('Failed to load tickets');
        }
        const data = await res.json();
        setTickets(data);
        setLoading(false);
      } catch (err) {
        setError('Unable to load tickets.');
        setLoading(false);
      }
    }
    loadTickets();
  }, []);

  // 2) simulate live updates every 8 seconds
  useEffect(() => {
    const intervalId = setInterval(() => {
      setTickets((prev) => {
        if (prev.length === 0) {
          return prev;
        }
        const index = Math.floor(Math.random() * prev.length);
        return prev.map((ticket, i) => {
          if (i !== index) {
            return ticket;
          }

          // make small realistic change
          let newStatus = ticket.status;
          if (ticket.status === 'Open') {
            newStatus = 'In Progress';
          } else if (ticket.status === 'In Progress') {
            newStatus = 'Resolved';
          }

          const priorities = ['Low', 'Medium', 'High', 'Critical'];
          const currentPriorityIndex = priorities.indexOf(ticket.priority);
          const nextPriorityIndex = Math.min(
            currentPriorityIndex + 1,
            priorities.length - 1
          );
          const newPriority = priorities[nextPriorityIndex];

          return {
            ...ticket,
            status: newStatus,
            priority: newPriority,
            updatedAt: new Date().toISOString()
          };
        });
      });
    }, 8000);

    return () => {
      clearInterval(intervalId);
    };
  }, []);

  // derive visible tickets
  const visibleTickets = tickets.filter((ticket) => {
    // status filter
    if (statusFilter !== 'All' && ticket.status !== statusFilter) {
      return false;
    }
    // priority filter
    if (priorityFilter !== 'All' && ticket.priority !== priorityFilter) {
      return false;
    }
    // search filter
    const query = search.toLowerCase();
    if (query) {
      const inTitle = ticket.title.toLowerCase().includes(query);
      const inDesc = ticket.description.toLowerCase().includes(query);
      if (!inTitle && !inDesc) {
        return false;
      }
    }
    return true;
  });

  function handleAddToQueue(ticketId) {
    setQueue((prev) => {
      if (prev[ticketId]) {
        return prev;
      }
      return {
        ...prev,
        [ticketId]: true
      };
    });
  }

  function handleRemoveFromQueue(ticketId) {
    setQueue((prev) => {
      const copy = { ...prev };
      delete copy[ticketId];
      return copy;
    });
  }

  function handleClearQueue() {
    setQueue({});
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
      {/* left side: filters */}
      <div className="md:col-span-1 space-y-4">
        <StatusFilter value={statusFilter} onChange={setStatusFilter} />
        <PriorityFilter value={priorityFilter} onChange={setPriorityFilter} />
        <SearchBox value={search} onChange={setSearch} />
        <MyQueueSummary
          tickets={tickets}
          queue={queue}
          onRemove={handleRemoveFromQueue}
          onClear={handleClearQueue}
        />
      </div>

      {/* right side: list */}
      <div className="md:col-span-3 space-y-4">
        <StatusMessage
          loading={loading}
          error={error}
          isEmpty={!loading && !error && visibleTickets.length === 0}
        />
        {!loading && !error && visibleTickets.length > 0 && (
          <TicketList
            tickets={visibleTickets}
            queue={queue}
            onAddToQueue={handleAddToQueue}
          />
        )}
      </div>
    </div>
  );
}


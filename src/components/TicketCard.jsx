'use client';

export default function TicketCard({ ticket, isQueued, onAddToQueue }) {
  return (
    <div className="border rounded p-3 bg-white flex justify-between gap-4">
      <div>
        <h2 className="font-semibold">{ticket.title}</h2>
        <p className="text-sm text-gray-600">{ticket.description}</p>
        <p className="text-xs mt-1">
          Priority: <span className="font-medium">{ticket.priority}</span> | Status:{' '}
          <span className="font-medium">{ticket.status}</span>
        </p>
        <p className="text-xs">Assignee: {ticket.assignee}</p>
        <p className="text-xs text-gray-500">
          Updated: {new Date(ticket.updatedAt).toLocaleString()}
        </p>
        {isQueued && (
          <p className="text-xs text-green-700 mt-1">Already in your queue.</p>
        )}
      </div>
      <div className="flex items-start">
        <button
          className="bg-blue-600 text-white px-3 py-1 rounded disabled:opacity-50"
          onClick={() => onAddToQueue(ticket.id)}
          disabled={isQueued}
        >
          Add to My Queue
        </button>
      </div>
    </div>
  );
}


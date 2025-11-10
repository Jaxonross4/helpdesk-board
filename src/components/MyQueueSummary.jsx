'use client';

export default function MyQueueSummary({ tickets, queue, onRemove, onClear }) {
  const queuedIds = Object.keys(queue);
  const queuedTickets = tickets.filter((t) => queue[t.id]);

  return (
    <div className="border rounded p-3 bg-slate-50">
      <h2 className="font-semibold mb-2">My Queue ({queuedIds.length})</h2>
      {queuedTickets.length === 0 ? (
        <p className="text-sm text-gray-500">No tickets in queue.</p>
      ) : (
        <ul className="space-y-2 mb-2">
          {queuedTickets.map((t) => (
            <li key={t.id} className="flex justify-between items-center">
              <span className="text-sm">{t.title}</span>
              <button
                className="text-xs text-red-600"
                onClick={() => onRemove(t.id)}
              >
                Remove
              </button>
            </li>
          ))}
        </ul>
      )}

      {queuedTickets.length > 0 && (
        <button
          className="text-xs bg-gray-200 rounded px-2 py-1"
          onClick={onClear}
        >
          Clear Queue
        </button>
      )}
    </div>
  );
}


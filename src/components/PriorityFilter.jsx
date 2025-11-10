'use client';

export default function PriorityFilter({ value, onChange }) {
  return (
    <div>
      <label className="block text-sm font-medium mb-1">Priority</label>
      <select
        className="border rounded px-2 py-1 w-full"
        value={value}
        onChange={(e) => onChange(e.target.value)}
      >
        <option value="All">All</option>
        <option value="Low">Low</option>
        <option value="Medium">Medium</option>
        <option value="High">High</option>
        <option value="Critical">Critical</option>
      </select>
    </div>
  );
}


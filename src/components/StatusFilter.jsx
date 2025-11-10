'use client';

export default function StatusFilter({ value, onChange }) {
  return (
    <div>
      <label className="block text-sm font-medium mb-1">Status</label>
      <select
        className="border rounded px-2 py-1 w-full"
        value={value}
        onChange={(e) => onChange(e.target.value)}
      >
        <option value="All">All</option>
        <option value="Open">Open</option>
        <option value="In Progress">In Progress</option>
        <option value="On Hold">On Hold</option>
        <option value="Resolved">Resolved</option>
      </select>
    </div>
  );
}


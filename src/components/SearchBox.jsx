'use client';

export default function SearchBox({ value, onChange }) {
  return (
    <div>
      <label className="block text-sm font-medium mb-1">Search</label>
      <input
        className="border rounded px-2 py-1 w-full"
        type="text"
        placeholder="Search title or description"
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
    </div>
  );
}

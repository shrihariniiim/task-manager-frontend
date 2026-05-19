// src/components/FilterBar.jsx
import React from "react";

const FILTERS = [
  { label: "All", value: "" },
  { label: "Planned", value: "Planned" },
  { label: "In Progress", value: "In Progress" },
  { label: "Complete", value: "Complete" },
];

export default function FilterBar({ filter, setFilter }) {
  return (
    <div className="flex gap-2 mb-5 flex-wrap">
      {FILTERS.map((f) => (
        <button
          key={f.value}
          onClick={() => setFilter(f.value)}
          className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all duration-200 ${
            filter === f.value
              ? "bg-brand-500 text-white shadow-md shadow-brand-500/20"
              : "bg-slate-800 text-slate-400 hover:text-white hover:bg-slate-700"
          }`}
        >
          {f.label}
        </button>
      ))}
    </div>
  );
}

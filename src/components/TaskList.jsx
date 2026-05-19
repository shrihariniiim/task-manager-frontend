// src/components/TaskList.jsx
import React from "react";
import TaskCard from "./TaskCard";

// Skeleton loader card
const SkeletonCard = () => (
  <div className="glass rounded-2xl p-5 animate-pulse">
    <div className="flex items-start justify-between gap-4">
      <div className="flex-1">
        <div className="h-4 bg-slate-700/60 rounded-lg w-3/4 mb-2" />
        <div className="h-3 bg-slate-700/40 rounded w-1/2" />
      </div>
      <div className="h-8 w-28 bg-slate-700/40 rounded-lg" />
    </div>
  </div>
);

export default function TaskList({ tasks, loading, onStatusChange, onDelete }) {
  // Loading state: show 3 skeleton cards
  if (loading) {
    return (
      <div className="flex flex-col gap-3">
        {[1, 2, 3].map((i) => (
          <SkeletonCard key={i} />
        ))}
      </div>
    );
  }

  // Empty state
  if (tasks.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center animate-fade-in">
        <div className="w-16 h-16 rounded-2xl bg-slate-800 flex items-center justify-center mb-4">
          <svg className="w-8 h-8 text-slate-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
          </svg>
        </div>
        <h3 className="font-display text-lg font-semibold text-white mb-1">No tasks yet</h3>
        <p className="text-slate-500 text-sm max-w-xs">
          Hit "New Task" to add your first task and start tracking progress.
        </p>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-3 animate-fade-in">
      {tasks.map((task, i) => (
        <div
          key={task._id}
          style={{ animationDelay: `${i * 50}ms` }}
          className="animate-slide-up"
        >
          <TaskCard task={task} onStatusChange={onStatusChange} onDelete={onDelete} />
        </div>
      ))}
    </div>
  );
}

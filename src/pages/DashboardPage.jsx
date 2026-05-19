// src/pages/DashboardPage.jsx
import React, { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useTasks } from "../hooks/useTasks";
import Navbar from "../components/Navbar";
import TaskForm from "../components/TaskForm";
import TaskList from "../components/TaskList";
import FilterBar from "../components/FilterBar";

const STATUSES = ["Planned", "In Progress", "Complete"];

export default function DashboardPage() {
  const { user } = useAuth();
  const { tasks, allTasks, loading, filter, setFilter, changeTaskStatus, removeTask, refresh } = useTasks();
  const [showForm, setShowForm] = useState(false);

  // Count tasks per status using ALL tasks (not filtered ones)
  const counts = STATUSES.reduce((acc, s) => {
    acc[s] = allTasks.filter((t) => t.status === s).length;
    return acc;
  }, {});

  return (
    <div className="min-h-screen bg-slate-950 flex flex-col">
      <Navbar user={user} />

      <main className="flex-1 max-w-4xl w-full mx-auto px-4 py-8">
        {/* Page header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8 animate-slide-up">
          <div>
            <h2 className="font-display text-2xl font-bold text-white">
              My Tasks
            </h2>
            <p className="text-slate-400 text-sm mt-0.5">
              {tasks.length} task{tasks.length !== 1 ? "s" : ""} total
            </p>
          </div>
          <button
            onClick={() => setShowForm((v) => !v)}
            className="flex items-center gap-2 px-5 py-2.5 bg-brand-500 hover:bg-brand-600 text-white text-sm font-medium rounded-xl transition-colors duration-200 shadow-lg shadow-brand-500/20"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={showForm ? "M6 18L18 6M6 6l12 12" : "M12 4v16m8-8H4"} />
            </svg>
            {showForm ? "Cancel" : "New Task"}
          </button>
        </div>

        {/* Create task form (collapsible) */}
        {showForm && (
          <div className="mb-6 animate-slide-up">
            <TaskForm
              onSuccess={() => {
                refresh();
                setShowForm(false);
              }}
              onCancel={() => setShowForm(false)}
            />
          </div>
        )}

        {/* Status summary chips */}
        <div className="grid grid-cols-3 gap-3 mb-6 animate-fade-in">
          {STATUSES.map((s) => (
            <StatusChip key={s} status={s} count={counts[s]} />
          ))}
        </div>

        {/* Filter bar */}
        <FilterBar filter={filter} setFilter={setFilter} />

        {/* Task list */}
        <TaskList
          tasks={tasks}
          loading={loading}
          onStatusChange={changeTaskStatus}
          onDelete={removeTask}
        />
      </main>
    </div>
  );
}

// Small chip showing count per status
const STATUS_STYLES = {
  Planned: "border-slate-600 text-slate-300 bg-slate-800/50",
  "In Progress": "border-blue-500/40 text-blue-300 bg-blue-500/10",
  Complete: "border-brand-500/40 text-brand-300 bg-brand-500/10",
};

function StatusChip({ status, count }) {
  return (
    <div className={`rounded-xl border px-4 py-3 flex flex-col gap-0.5 ${STATUS_STYLES[status]}`}>
      <span className="text-xs font-medium opacity-70">{status}</span>
      <span className="font-display text-xl font-bold">{count}</span>
    </div>
  );
}

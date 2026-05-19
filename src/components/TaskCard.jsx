// src/components/TaskCard.jsx
import React, { useState } from "react";
import toast from "react-hot-toast";

const STATUSES = ["Planned", "In Progress", "Complete"];

// Status badge styles
const STATUS_BADGE = {
  Planned: "bg-slate-700 text-slate-300",
  "In Progress": "bg-blue-500/15 text-blue-300 border border-blue-500/30",
  Complete: "bg-brand-500/15 text-brand-300 border border-brand-500/30",
};

// Dot indicator colors
const STATUS_DOT = {
  Planned: "bg-slate-400",
  "In Progress": "bg-blue-400",
  Complete: "bg-brand-400",
};

// Format ISO date string to readable format
const formatDate = (iso) =>
  new Date(iso).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });

export default function TaskCard({ task, onStatusChange, onDelete }) {
  const [updating, setUpdating] = useState(false);
  const [deleting, setDeleting] = useState(false);

  const handleStatusChange = async (e) => {
    const newStatus = e.target.value;
    if (newStatus === task.status) return;

    setUpdating(true);
    try {
      await onStatusChange(task._id, newStatus);
      toast.success(`Status updated to "${newStatus}"`);
    } catch (err) {
      toast.error(err.message || "Failed to update status");
    } finally {
      setUpdating(false);
    }
  };

  const handleDelete = async () => {
    if (!confirm(`Delete task "${task.title}"?`)) return;

    setDeleting(true);
    try {
      await onDelete(task._id);
      toast.success("Task deleted");
    } catch (err) {
      toast.error(err.message || "Failed to delete task");
    } finally {
      setDeleting(false);
    }
  };

  return (
    <div className="glass glass-hover rounded-2xl p-5 transition-all duration-200">
      <div className="flex items-start justify-between gap-4">
        {/* Left: task info */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            {/* Status dot indicator */}
            <span
              className={`flex-shrink-0 w-2 h-2 rounded-full ${STATUS_DOT[task.status]}`}
              title={task.status}
            />
            <h4 className="font-medium text-white text-sm leading-snug truncate">
              {task.title}
            </h4>
          </div>

          {/* Description (if present) */}
          {task.description && (
            <p className="text-slate-400 text-xs leading-relaxed line-clamp-2 ml-4 mb-2">
              {task.description}
            </p>
          )}

          {/* Meta: date */}
          <p className="text-slate-600 text-xs ml-4">
            Created {formatDate(task.createdAt)}
          </p>
        </div>

        {/* Right: status selector and delete button */}
        <div className="flex-shrink-0 flex items-center gap-2">
          <select
            value={task.status}
            onChange={handleStatusChange}
            disabled={updating || deleting}
            aria-label={`Change status for "${task.title}"`}
            className={`text-xs font-medium px-3 py-1.5 rounded-lg border-0 cursor-pointer focus:outline-none focus:ring-1 focus:ring-brand-500 transition-all disabled:opacity-60 disabled:cursor-wait ${STATUS_BADGE[task.status]}`}
          >
            {STATUSES.map((s) => (
              <option key={s} value={s} className="bg-slate-800 text-white">
                {s}
              </option>
            ))}
          </select>

          {/* Delete button */}
          <button
            onClick={handleDelete}
            disabled={deleting || updating}
            aria-label={`Delete task "${task.title}"`}
            className="flex-shrink-0 p-1.5 rounded-lg bg-red-500/10 text-red-400 hover:bg-red-500/20 transition-all disabled:opacity-60 disabled:cursor-wait focus:outline-none focus:ring-1 focus:ring-red-500"
            title="Delete task"
          >
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v6a1 1 0 102 0V8a1 1 0 00-1-1z" clipRule="evenodd" />
            </svg>
          </button>
        </div>
      </div>

      {/* Complete checkmark overlay */}
      {task.status === "Complete" && (
        <div className="mt-3 flex items-center gap-1.5 text-brand-400">
          <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
          </svg>
          <span className="text-xs font-medium">Completed</span>
        </div>
      )}
    </div>
  );
}

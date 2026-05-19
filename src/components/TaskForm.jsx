// src/components/TaskForm.jsx
import React, { useState } from "react";
import { createTask } from "../utils/api";
import toast from "react-hot-toast";

const STATUSES = ["Planned", "In Progress", "Complete"];

export default function TaskForm({ onSuccess, onCancel }) {
  const [form, setForm] = useState({ title: "", description: "", status: "Planned" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (error) setError(""); // Clear error on change
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.title.trim()) {
      setError("Title is required");
      return;
    }

    setLoading(true);
    try {
      const newTask = await createTask(form);
      toast.success("Task created!");
      onSuccess(newTask);
      setForm({ title: "", description: "", status: "Planned" });
    } catch (err) {
      toast.error(err.message || "Failed to create task");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="glass rounded-2xl p-6">
      <h3 className="font-display text-lg font-bold text-white mb-5">New Task</h3>

      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        {/* Title */}
        <div>
          <label className="block text-sm text-slate-400 mb-1.5" htmlFor="title">
            Title <span className="text-red-400">*</span>
          </label>
          <input
            id="title"
            name="title"
            type="text"
            value={form.title}
            onChange={handleChange}
            placeholder="What needs to be done?"
            maxLength={200}
            className={`w-full bg-slate-800/60 border rounded-xl px-4 py-2.5 text-white placeholder-slate-500 text-sm focus:outline-none focus:ring-1 focus:ring-brand-500 transition-colors ${
              error ? "border-red-500/60" : "border-slate-700 focus:border-brand-500/50"
            }`}
          />
          {error && <p className="text-red-400 text-xs mt-1">{error}</p>}
        </div>

        {/* Description */}
        <div>
          <label className="block text-sm text-slate-400 mb-1.5" htmlFor="description">
            Description <span className="text-slate-600">(optional)</span>
          </label>
          <textarea
            id="description"
            name="description"
            value={form.description}
            onChange={handleChange}
            placeholder="Add more details…"
            rows={3}
            maxLength={1000}
            className="w-full bg-slate-800/60 border border-slate-700 focus:border-brand-500/50 rounded-xl px-4 py-2.5 text-white placeholder-slate-500 text-sm focus:outline-none focus:ring-1 focus:ring-brand-500 transition-colors resize-none"
          />
        </div>

        {/* Status */}
        <div>
          <label className="block text-sm text-slate-400 mb-1.5" htmlFor="status">
            Initial status
          </label>
          <select
            id="status"
            name="status"
            value={form.status}
            onChange={handleChange}
            className="w-full bg-slate-800/60 border border-slate-700 focus:border-brand-500/50 rounded-xl px-4 py-2.5 text-white text-sm focus:outline-none focus:ring-1 focus:ring-brand-500 transition-colors"
          >
            {STATUSES.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </div>

        {/* Actions */}
        <div className="flex gap-3 pt-1">
          <button
            type="submit"
            disabled={loading}
            className="flex-1 py-2.5 bg-brand-500 hover:bg-brand-600 text-white text-sm font-medium rounded-xl transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
          >
            {loading ? "Creating…" : "Create Task"}
          </button>
          {onCancel && (
            <button
              type="button"
              onClick={onCancel}
              className="px-5 py-2.5 text-slate-400 hover:text-white text-sm rounded-xl hover:bg-white/5 transition-colors"
            >
              Cancel
            </button>
          )}
        </div>
      </form>
    </div>
  );
}

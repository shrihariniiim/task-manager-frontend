// src/utils/api.js
// Centralised API helper — automatically attaches the Firebase auth token

import { auth } from "./firebase";

const BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

// Get a fresh token before every request (Firebase refreshes automatically)
const getAuthHeaders = async () => {
  const token = await auth.currentUser?.getIdToken();
  return {
    "Content-Type": "application/json",
    Authorization: `Bearer ${token}`,
  };
};

// ── Tasks API ──────────────────────────────────

/**
 * Fetch all tasks for the current user.
 * Optionally filter by status ("Planned" | "In Progress" | "Complete")
 */
export const fetchTasks = async (status = "") => {
  const headers = await getAuthHeaders();
  const query = status ? `?status=${encodeURIComponent(status)}` : "";
  const res = await fetch(`${BASE_URL}/tasks${query}`, { headers });

  if (!res.ok) {
    const err = await res.json();
    throw new Error(err.error || "Failed to fetch tasks");
  }

  return res.json();
};

/**
 * Create a new task.
 * @param {{ title: string, description?: string, status?: string }} data
 */
export const createTask = async (data) => {
  const headers = await getAuthHeaders();
  const res = await fetch(`${BASE_URL}/tasks`, {
    method: "POST",
    headers,
    body: JSON.stringify(data),
  });

  if (!res.ok) {
    const err = await res.json();
    // Return validation error messages if present
    throw new Error(
      err.errors?.[0]?.msg || err.error || "Failed to create task"
    );
  }

  return res.json();
};

/**
 * Update a task's fields (typically just status).
 * @param {string} id - Task MongoDB _id
 * @param {object} updates - Fields to update
 */
export const updateTask = async (id, updates) => {
  const headers = await getAuthHeaders();
  const res = await fetch(`${BASE_URL}/tasks/${id}`, {
    method: "PATCH",
    headers,
    body: JSON.stringify(updates),
  });

  if (!res.ok) {
    const err = await res.json();
    throw new Error(
      err.errors?.[0]?.msg || err.error || "Failed to update task"
    );
  }

  return res.json();
};

/**
 * Delete a task by ID.
 * @param {string} id - Task MongoDB _id
 */
export const deleteTask = async (id) => {
  const headers = await getAuthHeaders();
  const res = await fetch(`${BASE_URL}/tasks/${id}`, {
    method: "DELETE",
    headers,
  });

  if (!res.ok) {
    const err = await res.json();
    throw new Error(err.error || "Failed to delete task");
  }

  return res.json();
};

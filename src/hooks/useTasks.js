// src/hooks/useTasks.js
// Custom hook for task data fetching and state management

import { useState, useEffect, useCallback } from "react";
import { fetchTasks, createTask, updateTask, deleteTask } from "../utils/api";
import toast from "react-hot-toast";

export const useTasks = () => {
  const [allTasks, setAllTasks] = useState([]); // Always ALL tasks for counting
  const [displayedTasks, setDisplayedTasks] = useState([]); // Filtered tasks for display
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState(""); // "" means show all

  // Load tasks — re-runs when filter changes
  const loadTasks = useCallback(async () => {
    setLoading(true);
    try {
      // Always fetch ALL tasks (no filter param)
      const data = await fetchTasks("");
      setAllTasks(data);

      // Then apply filter for display only
      if (filter && ["Planned", "In Progress", "Complete"].includes(filter)) {
        setDisplayedTasks(data.filter((t) => t.status === filter));
      } else {
        setDisplayedTasks(data);
      }
    } catch (err) {
      toast.error(err.message || "Could not load tasks");
    } finally {
      setLoading(false);
    }
  }, [filter]);

  useEffect(() => {
    loadTasks();
  }, [loadTasks]);

  // Add a new task and optimistically update UI
  const addTask = async (taskData) => {
    const newTask = await createTask(taskData);
    // Prepend since backend returns newest-first
    setAllTasks((prev) => [newTask, ...prev]);
    setDisplayedTasks((prev) => [newTask, ...prev]);
    return newTask;
  };

  // Update a task's status and reflect change instantly
  const changeTaskStatus = async (id, status) => {
    const updated = await updateTask(id, { status });
    setAllTasks((prev) =>
      prev.map((t) => (t._id === id ? { ...t, status: updated.status } : t))
    );
    setDisplayedTasks((prev) =>
      prev.map((t) => (t._id === id ? { ...t, status: updated.status } : t))
    );
    return updated;
  };

  // Delete a task and remove from UI
  const removeTask = async (id) => {
    await deleteTask(id);
    setAllTasks((prev) => prev.filter((t) => t._id !== id));
    setDisplayedTasks((prev) => prev.filter((t) => t._id !== id));
  };

  return {
    tasks: displayedTasks, // Use filtered tasks for display
    allTasks, // Use all tasks for counting
    loading,
    filter,
    setFilter,
    addTask,
    changeTaskStatus,
    removeTask,
    refresh: loadTasks,
  };
};

import React, { useState } from "react";
import { useSelector } from "react-redux";
import TaskItem from "./TaskItem";
import TaskForm from "./TaskForm";

function TaskList() {
  const { Tasks } = useSelector((state) => state.tasks);
  const [showForm, setShowForm] = useState(false);
  const [filterPriority, setFilterPriority] = useState("All");

  const filteredTasks =
    filterPriority === "All"
      ? Tasks
      : Tasks.filter((task) => task.priority === filterPriority);

  return (
    <div className="w-full max-w-3xl mx-auto bg-gray-50 p-6 rounded-2xl shadow-md space-y-5">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-3">
        <h2 className="text-2xl font-semibold text-gray-800">
          Tasks ({Tasks.length})
        </h2>

        <div className="flex items-center gap-3">
          {/* Filter */}
          <select
            value={filterPriority}
            onChange={(e) => setFilterPriority(e.target.value)}
            className="border border-gray-300 rounded-lg px-3 py-1.5 text-sm focus:ring-2 focus:ring-indigo-500 focus:outline-none"
          >
            <option value="All">All Priorities</option>
            <option value="High">High</option>
            <option value="Medium">Medium</option>
            <option value="Low">Low</option>
          </select>

          {/* Add Task Button */}
          <button
            onClick={() => setShowForm((prev) => !prev)}
            className="bg-indigo-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-indigo-700 transition"
          >
            {showForm ? "Close" : "Add Task"}
          </button>
        </div>
      </div>

      {/* Task Form */}
      {showForm && (
        <div className="border border-gray-200 rounded-xl p-4 bg-white shadow-sm">
          <TaskForm onClose={() => setShowForm(false)} />
        </div>
      )}

      {/* Task List */}
      <div className="space-y-3">
        {filteredTasks.length > 0 ? (
          filteredTasks.map((task) => <TaskItem key={task.id} task={task} />)
        ) : (
          <p className="text-gray-500 text-center py-6">
            No tasks found for this filter.
          </p>
        )}
      </div>
    </div>
  );
}

export default TaskList;

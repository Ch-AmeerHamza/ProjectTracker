import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { deleteTask, editTask } from "./taskSlice";
import TaskForm from "./TaskForm";

function TaskItem({ task }) {
  const dispatch = useDispatch();
  const [isEditing, setIsEditing] = useState(false);

  const handleDelete = () => {
    if (window.confirm("Are you sure you want to delete this task?")) {
      dispatch(deleteTask(task.id));
    }
  };

  const handleEdit = (updatedTask) => {
    dispatch(editTask(updatedTask));
    setIsEditing(false);
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case "High":
        return "bg-red-500/10 text-red-600 border border-red-300";
      case "Medium":
        return "bg-yellow-500/10 text-yellow-600 border border-yellow-300";
      case "Low":
        return "bg-green-500/10 text-green-600 border border-green-300";
      default:
        return "bg-gray-100 text-gray-600 border border-gray-300";
    }
  };

  if (isEditing) {
    return (
      <div className="bg-gray-50 p-4 rounded-xl shadow-sm">
        <TaskForm existingTask={task} onClose={() => setIsEditing(false)} />
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl shadow-md p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 transition hover:shadow-lg border border-gray-100">
      {/* Left side — task details */}
      <div className="flex-1">
        <h3 className="text-lg font-semibold text-gray-800">{task.title}</h3>
        {task.description && (
          <p className="text-sm text-gray-600 mt-1">{task.description}</p>
        )}
        <div className="flex flex-wrap items-center gap-2 mt-2">
          {task.dueDate && (
            <span className="text-xs text-gray-500">
              Due: {new Date(task.dueDate).toLocaleDateString()}
            </span>
          )}
          <span
            className={`text-xs font-medium px-2 py-0.5 rounded-lg ${getPriorityColor(
              task.priority
            )}`}
          >
            {task.priority}
          </span>
        </div>
      </div>

      {/* Right side — actions */}
      <div className="flex items-center gap-2 sm:gap-3">
        <button
          onClick={() => setIsEditing(true)}
          className="px-3 py-1 text-sm text-blue-600 hover:text-blue-800 font-medium transition"
        >
          Edit
        </button>
        <button
          onClick={handleDelete}
          className="px-3 py-1 text-sm text-red-600 hover:text-red-800 font-medium transition"
        >
          Delete
        </button>
      </div>
    </div>
  );
}

export default TaskItem;

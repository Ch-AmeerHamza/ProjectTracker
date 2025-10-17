import React, { useState, useEffect } from "react";
import { useDispatch } from "react-redux";
import { addProject, editProject } from "./projectSlice";
import { nanoid } from "@reduxjs/toolkit";
import { X } from "lucide-react";

function ProjectForm({ onClose, existingProject }) {
  const [title, setTitle] = useState("");
  const [desc, setDesc] = useState("");
  const [dueDate, setDueDate] = useState("");
  const [status, setStatus] = useState("");
  const dispatch = useDispatch();

  // if editing, prefill the fields
  useEffect(() => {
    if (existingProject) {
      setTitle(existingProject.title || "");
      setDesc(existingProject.description || "");
      setDueDate(existingProject.dueDate || "");
      setStatus(existingProject.status || "Pending");
    }
  }, [existingProject]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title || !desc || !dueDate || !status)
      return alert("Please fill all fields");

    const newProject = {
      id: existingProject ? existingProject.id : nanoid(),
      title,
      description: desc,
      dueDate,
      status,
      progress: existingProject ? existingProject.progress : 0,
    };

    if (existingProject) {
      dispatch(editProject(newProject));
    } else {
      dispatch(addProject(newProject));
    }

    setTitle("");
    setDesc("");
    setDueDate("");
    setStatus("");
    onClose && onClose();
  };

  return (
    <div className="relative bg-white p-5 rounded-2xl shadow-xl border border-gray-100">
      {/* Close button */}
      <button
        type="button"
        onClick={onClose}
        className="absolute top-3 right-3 text-gray-400 hover:text-gray-600"
      >
        <X size={18} />
      </button>

      <h3 className="text-lg font-semibold text-gray-800 mb-4">
        {existingProject ? "Edit Project" : "Add New Project"}
      </h3>

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Title */}
        <div>
          <label className="text-sm text-gray-600">Project Title</label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="e.g. Build Portfolio Website"
            className="w-full p-2 border rounded-lg mt-1 focus:ring-2 focus:ring-blue-500 focus:outline-none"
          />
        </div>

        {/* Description */}
        <div>
          <label className="text-sm text-gray-600">Description</label>
          <textarea
            value={desc}
            onChange={(e) => setDesc(e.target.value)}
            placeholder="Brief description about the project..."
            className="w-full p-2 border rounded-lg mt-1 resize-none focus:ring-2 focus:ring-blue-500 focus:outline-none"
            rows={3}
          ></textarea>
        </div>

        {/* Due Date */}
        <div>
          <label className="text-sm text-gray-600">Due Date</label>
          <input
            type="date"
            value={dueDate}
            onChange={(e) => setDueDate(e.target.value)}
            className="w-full p-2 border rounded-lg mt-1 focus:ring-2 focus:ring-blue-500 focus:outline-none"
          />
        </div>

        {/* Status */}
        <div>
          <label className="text-sm text-gray-600">Status</label>
          <select
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            className="w-full p-2 border rounded-lg mt-1 focus:ring-2 focus:ring-blue-500 focus:outline-none"
          >
            <option value="">Select Status</option>
            <option value="Pending">Pending</option>
            <option value="In Progress">In Progress</option>
            <option value="Completed">Completed</option>
          </select>
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-2 rounded-lg font-medium hover:bg-blue-700 transition"
        >
          {existingProject ? "Update Project" : "Save Project"}
        </button>
      </form>
    </div>
  );
}

export default ProjectForm;

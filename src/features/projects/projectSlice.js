import { createSlice, nanoid } from "@reduxjs/toolkit";

const initialState = {
  Projects: [
    {
      id: 1,
      title: "Portfolio Website",
      description: "Build a React portfolio showcasing my projects",
      dueDate: "2025-10-20",
      status: "In Progress",
      progress: 50,
    },
  ],
};

const projectSlice = createSlice({
  name: "projects",
  initialState,
  reducers: {
    // ➕ Add a new project
    addProject: (state, action) => {
      const newProject = {
        id: nanoid(),
        title: action.payload.title,
        description: action.payload.description,
        dueDate: action.payload.dueDate,
        status: action.payload.status || "Pending",
        progress: action.payload.progress || 0,
      };
      state.Projects.push(newProject);
    },

    // 🗑️ Delete a project by ID
    deleteProject: (state, action) => {
      state.Projects = state.Projects.filter((p) => p.id !== action.payload);
    },

    // ✏️ Edit project details
    editProject: (state, action) => {
      const { id, title, description, dueDate, status, progress } =
        action.payload;

      const existing = state.Projects.find((p) => p.id === id);
      if (existing) {
        existing.title = title ?? existing.title;
        existing.description = description ?? existing.description;
        existing.dueDate = dueDate ?? existing.dueDate;
        existing.status = status ?? existing.status;
        existing.progress = progress ?? existing.progress;
      }
    },

    // 📊 Update progress (optional helper)
    updateProgress: (state, action) => {
      const { id, progress } = action.payload;
      const existing = state.Projects.find((p) => p.id === id);
      if (existing) {
        existing.progress = Math.min(Math.max(progress, 0), 100);
      }
    },
  },
});

export const { addProject, deleteProject, editProject, updateProgress } =
  projectSlice.actions;

export default projectSlice.reducer;

import { createSlice, nanoid } from "@reduxjs/toolkit";

const initialState = {
  Tasks: [
    {
      id: 1,
      title: "Design Homepage UI",
      priority: "High",
      completed: false,
    },
  ],
};

const taskSlice = createSlice({
  name: "tasks",
  initialState,
  reducers: {
    // ➕ Add a new task
    addTask: (state, action) => {
      const { title, priority } = action.payload;

      const newTask = {
        id: nanoid(),
        title,
        priority: priority || "Low",
        completed: false,
      };

      state.Tasks.push(newTask);
    },

    // 🗑️ Delete task
    deleteTask: (state, action) => {
      const taskId = action.payload.id || action.payload;
      state.Tasks = state.Tasks.filter((t) => t.id !== taskId);
    },

    // ✏️ Edit task
    editTask: (state, action) => {
      const { id, title, priority } = action.payload;
      const task = state.Tasks.find((t) => t.id === id);

      if (task) {
        task.title = title ?? task.title;
        task.priority = priority ?? task.priority;
      }
    },

    // ✅ Toggle completion status
    toggleComplete: (state, action) => {
      const task = state.Tasks.find((t) => t.id === action.payload);
      if (task) {
        task.completed = !task.completed;
      }
    },
  },
});

export const { addTask, deleteTask, editTask, toggleComplete } =
  taskSlice.actions;

export default taskSlice.reducer;

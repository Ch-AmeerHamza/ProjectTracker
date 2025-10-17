import React from "react";
import ProjectList from "../features/projects/ProjectList";
import TaskList from "../features/tasks/TaskList";

function Dashboard() {
  return (
    <div className="space-y-10">
      {/* 🌈 Header Banner */}
      <div className="bg-gradient-to-r from-indigo-600 via-blue-500 to-green-500 text-white p-8 rounded-2xl shadow-xl">
        <h1 className="text-3xl sm:text-4xl font-bold mb-2 tracking-tight">
          Project & Task Manager
        </h1>
        <p className="text-indigo-100 text-sm sm:text-base">
          Manage all your projects and tasks efficiently — powered by Redux Toolkit ⚙️
        </p>
      </div>

      {/* 🧩 Main Grid */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-10">
        {/* 📁 Projects Section */}
        <section className="bg-white p-6 rounded-2xl shadow-md hover:shadow-lg transition">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 bg-blue-100 rounded-xl flex items-center justify-center">
              <span className="text-blue-600 text-lg">📁</span>
            </div>
            <h2 className="text-2xl font-semibold text-gray-800">Projects</h2>
          </div>
          <ProjectList />
        </section>

        {/* ✅ Tasks Section */}
        <section className="bg-white p-6 rounded-2xl shadow-md hover:shadow-lg transition">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 bg-green-100 rounded-xl flex items-center justify-center">
              <span className="text-green-600 text-lg">✅</span>
            </div>
            <h2 className="text-2xl font-semibold text-gray-800">Tasks</h2>
          </div>
          <TaskList />
        </section>
      </div>
    </div>
  );
}

export default Dashboard;

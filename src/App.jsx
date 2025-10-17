import React from "react";
import Sidebar from "./components/Sidebar";
import Dashboard from "./pages/Dashboard";

function App() {
  return (
    <div className="flex min-h-screen bg-gray-100 text-gray-900">
      {/* Sidebar */}
      <Sidebar />

      {/* Main Content */}
      <div className="flex flex-col flex-1 overflow-hidden">
        {/* Header */}
        <header className="bg-white shadow-sm px-6 py-4 flex items-center justify-between">
          <h1 className="text-2xl font-bold text-indigo-600 tracking-tight">
            Project Manager
          </h1>
          <p className="text-sm text-gray-500 hidden sm:block">
            Powered by Redux Toolkit ⚙️
          </p>
        </header>

        {/* Main Dashboard */}
        <main className="flex-1 overflow-y-auto p-6">
          <Dashboard />
        </main>

        {/* Footer */}
        <footer className="bg-white border-t text-sm text-gray-500 py-3 text-center">
          © {new Date().getFullYear()} Project Manager — Built with ❤️ by Ameer Hamza
        </footer>
      </div>
    </div>
  );
}

export default App;

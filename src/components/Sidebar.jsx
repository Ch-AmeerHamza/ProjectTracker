import React from "react";

function Sidebar() {
  return (
    <aside className="w-64 bg-white shadow-md h-full p-4 flex flex-col">
      <h1 className="text-2xl font-semibold mb-6 text-blue-600">TaskFlow</h1>
      <nav className="flex flex-col space-y-2">
        <button className="text-left px-3 py-2 rounded-lg hover:bg-blue-50">
          Dashboard
        </button>
        <button className="text-left px-3 py-2 rounded-lg hover:bg-blue-50">
          Projects
        </button>
        <button className="text-left px-3 py-2 rounded-lg hover:bg-blue-50">
          Tasks
        </button>
      </nav>
      <div className="mt-auto text-sm text-gray-400 text-center">
        © 2025 TaskFlow
      </div>
    </aside>
  );
}

export default Sidebar;

import React from "react";

function ProgressBar({ progress = 0 }) {
  const safeProgress = Math.min(Math.max(progress, 0), 100); 
  return (
    <div className="w-full bg-gray-200 rounded-full h-2.5 overflow-hidden">
      <div
        className="bg-blue-600 h-2.5 transition-all duration-500 ease-in-out"
        style={{ width: `${safeProgress}%` }}
      />
    </div>
  );
}

export default ProgressBar;

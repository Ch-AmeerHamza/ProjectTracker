import React from "react";
import { useDispatch } from "react-redux";
import { deleteProject } from "./projectSlice";
import { Calendar, Trash2, Edit2, MoreVertical, Clock } from "lucide-react";

function ProjectCard({ project, onEdit, viewMode = "grid" }) {
  const dispatch = useDispatch();
  const [showMenu, setShowMenu] = React.useState(false);

  const handleDelete = () => {
    if (window.confirm(`Are you sure you want to delete "${project.title}"?`)) {
      dispatch(deleteProject(project.id));
    }
    setShowMenu(false);
  };

  const statusConfig = {
    "Not Started": {
      color: "bg-gray-100 text-gray-700",
      border: "border-gray-300",
      dot: "bg-gray-400"
    },
    "In Progress": {
      color: "bg-blue-50 text-blue-700",
      border: "border-blue-200",
      dot: "bg-blue-500"
    },
    Completed: {
      color: "bg-green-50 text-green-700",
      border: "border-green-200",
      dot: "bg-green-500"
    },
  };

  const priorityConfig = {
    low: { color: "text-gray-500", label: "Low" },
    medium: { color: "text-yellow-500", label: "Medium" },
    high: { color: "text-orange-500", label: "High" },
    urgent: { color: "text-red-500", label: "Urgent" }
  };

  const formatDate = (dateString) => {
    if (!dateString) return "No deadline";
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  };

  const isOverdue = project.dueDate && new Date(project.dueDate) < new Date() && project.status !== "Completed";

  const status = statusConfig[project.status] || statusConfig["Not Started"];
  const priority = priorityConfig[project.priority] || priorityConfig.medium;

  // List view layout
  if (viewMode === "list") {
    return (
      <div className="group bg-white rounded-xl border border-gray-200 hover:border-gray-300 transition-all duration-200 hover:shadow-lg relative overflow-hidden">
        <div className={`absolute top-0 left-0 w-1 h-full ${priority.color.replace('text', 'bg')}`}></div>
        
        <div className="p-6">
          <div className="flex items-center gap-6">
            {/* Progress Circle */}
            <div className="flex-shrink-0">
              <div className="relative w-16 h-16">
                <svg className="w-16 h-16 transform -rotate-90" viewBox="0 0 36 36">
                  <path
                    d="M18 2.0845
                      a 15.9155 15.9155 0 0 1 0 31.831
                      a 15.9155 15.9155 0 0 1 0 -31.831"
                    fill="none"
                    stroke="#E5E7EB"
                    strokeWidth="3"
                  />
                  <path
                    d="M18 2.0845
                      a 15.9155 15.9155 0 0 1 0 31.831
                      a 15.9155 15.9155 0 0 1 0 -31.831"
                    fill="none"
                    stroke={project.progress === 100 ? '#10B981' : project.progress > 50 ? '#3B82F6' : '#F59E0B'}
                    strokeWidth="3"
                    strokeDasharray="100"
                    strokeDashoffset={100 - (project.progress || 0)}
                  />
                </svg>
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-sm font-bold text-gray-700">{project.progress || 0}%</span>
                </div>
              </div>
            </div>

            {/* Content */}
            <div className="flex-1 min-w-0">
              <div className="flex items-start justify-between mb-2">
                <div className="flex-1">
                  <h3 className="text-lg font-semibold text-gray-900 truncate">
                    {project.title}
                  </h3>
                  <p className="text-gray-600 text-sm mt-1 line-clamp-2">
                    {project.description || "No description provided."}
                  </p>
                </div>
                
                {/* Context Menu */}
                <div className="relative flex-shrink-0 ml-4">
                  <button
                    onClick={() => setShowMenu(!showMenu)}
                    className="p-1.5 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-all"
                  >
                    <MoreVertical size={16} />
                  </button>
                  
                  {showMenu && (
                    <>
                      <div 
                        className="fixed inset-0 z-10" 
                        onClick={() => setShowMenu(false)}
                      />
                      <div className="absolute right-0 top-8 bg-white rounded-lg shadow-lg border border-gray-200 py-1 z-20 min-w-[120px]">
                        <button
                          onClick={() => { onEdit(project); setShowMenu(false); }}
                          className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 flex items-center gap-2"
                        >
                          <Edit2 size={14} />
                          Edit
                        </button>
                        <button
                          onClick={handleDelete}
                          className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50 flex items-center gap-2"
                        >
                          <Trash2 size={14} />
                          Delete
                        </button>
                      </div>
                    </>
                  )}
                </div>
              </div>

              <div className="flex items-center gap-4 text-sm text-gray-600">
                <div className="flex items-center gap-2">
                  <div className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium border ${status.color} ${status.border}`}>
                    <div className={`w-1.5 h-1.5 rounded-full ${status.dot}`}></div>
                    {project.status}
                  </div>
                  {project.priority && (
                    <span className={`text-xs font-medium ${priority.color}`}>
                      • {priority.label} Priority
                    </span>
                  )}
                </div>

                <div className="flex items-center gap-1">
                  <Calendar size={14} className="text-gray-400" />
                  <span className={`font-medium ${isOverdue ? 'text-red-600' : 'text-gray-700'}`}>
                    {formatDate(project.dueDate)}
                    {isOverdue && " • Overdue"}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Default grid view
  return (
    <div className="group bg-white rounded-xl border border-gray-200 hover:border-gray-300 transition-all duration-200 hover:shadow-lg relative overflow-hidden h-full flex flex-col">
      {/* Priority Indicator Bar */}
      <div className={`absolute top-0 left-0 w-1 h-full ${priority.color.replace('text', 'bg')}`}></div>
      
      {/* Header */}
      <div className="p-6 pb-4 flex-1">
        <div className="flex items-start justify-between mb-4">
          <div className="flex-1 min-w-0">
            <h3 className="text-lg font-semibold text-gray-900 truncate pr-8">
              {project.title}
            </h3>
            <div className="flex items-center gap-2 mt-2">
              <div className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium border ${status.color} ${status.border}`}>
                <div className={`w-1.5 h-1.5 rounded-full ${status.dot}`}></div>
                {project.status}
              </div>
              {project.priority && (
                <span className={`text-xs font-medium ${priority.color}`}>
                  • {priority.label} Priority
                </span>
              )}
            </div>
          </div>

          {/* Context Menu */}
          <div className="relative">
            <button
              onClick={() => setShowMenu(!showMenu)}
              className="p-1.5 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-all opacity-0 group-hover:opacity-100"
            >
              <MoreVertical size={16} />
            </button>
            
            {showMenu && (
              <>
                <div 
                  className="fixed inset-0 z-10" 
                  onClick={() => setShowMenu(false)}
                />
                <div className="absolute right-0 top-8 bg-white rounded-lg shadow-lg border border-gray-200 py-1 z-20 min-w-[120px]">
                  <button
                    onClick={() => { onEdit(project); setShowMenu(false); }}
                    className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 flex items-center gap-2"
                  >
                    <Edit2 size={14} />
                    Edit
                  </button>
                  <button
                    onClick={handleDelete}
                    className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50 flex items-center gap-2"
                  >
                    <Trash2 size={14} />
                    Delete
                  </button>
                </div>
              </>
            )}
          </div>
        </div>

        {/* Description */}
        <p className="text-gray-600 text-sm leading-relaxed line-clamp-3 mb-4">
          {project.description || "No description provided."}
        </p>

        {/* Progress Section */}
        <div className="space-y-3 mt-auto">
          <div className="flex justify-between items-center text-sm">
            <span className="text-gray-600">Progress</span>
            <span className="font-medium text-gray-900">{project.progress || 0}%</span>
          </div>
          <div className="w-full bg-gray-100 rounded-full h-2 overflow-hidden">
            <div
              className={`h-full rounded-full transition-all duration-500 ${
                project.progress === 100 
                  ? 'bg-green-500' 
                  : project.progress > 50 
                    ? 'bg-blue-500' 
                    : 'bg-orange-500'
              }`}
              style={{ width: `${project.progress || 0}%` }}
            ></div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="px-6 py-4 bg-gray-50 border-t border-gray-100">
        <div className="flex items-center justify-between text-sm">
          <div className="flex items-center gap-2 text-gray-600">
            <Calendar size={16} className="text-gray-400" />
            <span className={`font-medium ${isOverdue ? 'text-red-600' : 'text-gray-700'}`}>
              {formatDate(project.dueDate)}
              {isOverdue && " • Overdue"}
            </span>
          </div>
          
          {/* Quick Actions */}
          <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
            <button
              onClick={() => onEdit(project)}
              className="p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
              title="Edit project"
            >
              <Edit2 size={14} />
            </button>
            <button
              onClick={handleDelete}
              className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
              title="Delete project"
            >
              <Trash2 size={14} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProjectCard;
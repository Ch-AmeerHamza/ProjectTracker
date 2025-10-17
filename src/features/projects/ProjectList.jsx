import React, { useState } from "react";
import ProjectCard from "./ProjectCard";
import ProjectForm from "./ProjectForm";
import { useSelector } from "react-redux";
import { PlusCircle, Grid3X3, List } from "lucide-react";

function ProjectList() {
  // FIX: Use state.projects.Projects (with capital P)
  const projects = useSelector((state) => state.projects.Projects);
  const [showForm, setShowForm] = useState(false);
  const [editProject, setEditProject] = useState(null);
  const [viewMode, setViewMode] = useState("grid");

  const handleAdd = () => {
    setEditProject(null);
    setShowForm(true);
  };

  const handleEdit = (project) => {
    setEditProject(project);
    setShowForm(true);
  };

  const handleClose = () => {
    setShowForm(false);
    setEditProject(null);
  };

  // Safe access to projects array
  const projectsArray = projects || [];

  return (
    <div className="w-full space-y-8">
      {/* Header */}
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4 bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-yellow-100 rounded-lg flex items-center justify-center text-yellow-600">
            📁
          </div>
          <div>
            <h2 className="text-2xl font-bold text-gray-800">Projects</h2>
            <p className="text-gray-500 text-sm mt-1">
              {projectsArray.length} project{projectsArray.length !== 1 ? 's' : ''} in total
            </p>
          </div>
        </div>
        
        <div className="flex items-center gap-3">
          {/* View Mode Toggle */}
          <div className="flex bg-gray-100 rounded-lg p-1">
            <button
              onClick={() => setViewMode("grid")}
              className={`p-2 rounded-md transition ${
                viewMode === "grid" 
                  ? "bg-white text-blue-600 shadow-sm" 
                  : "text-gray-500 hover:text-gray-700"
              }`}
            >
              <Grid3X3 size={18} />
            </button>
            <button
              onClick={() => setViewMode("list")}
              className={`p-2 rounded-md transition ${
                viewMode === "list" 
                  ? "bg-white text-blue-600 shadow-sm" 
                  : "text-gray-500 hover:text-gray-700"
              }`}
            >
              <List size={18} />
            </button>
          </div>

          <button
            onClick={handleAdd}
            className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2.5 rounded-xl shadow transition-all duration-200 hover:shadow-md"
          >
            <PlusCircle size={20} />
            <span>Add Project</span>
          </button>
        </div>
      </div>

      {/* Projects Grid/List */}
      {projectsArray.length > 0 ? (
        <div className={`
          ${viewMode === "grid" 
            ? "grid grid-cols-1 lg:grid-cols-2 2xl:grid-cols-3 gap-8" 
            : "space-y-6"
          }
        `}>
          {projectsArray.map((project) => (
            <ProjectCard 
              key={project.id} 
              project={project} 
              onEdit={handleEdit}
              viewMode={viewMode}
            />
          ))}
        </div>
      ) : (
        <div className="text-center py-16 bg-white rounded-2xl border-2 border-dashed border-gray-200">
          <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <PlusCircle size={24} className="text-gray-400" />
          </div>
          <h3 className="text-lg font-semibold text-gray-600 mb-2">
            No projects yet
          </h3>
          <p className="text-gray-500 mb-6 max-w-sm mx-auto">
            Get started by creating your first project to organize your work and track progress.
          </p>
          <button
            onClick={handleAdd}
            className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl shadow transition-all duration-200 hover:shadow-md"
          >
            Create Your First Project
          </button>
        </div>
      )}

      {/* Project Form Modal */}
      {showForm && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 backdrop-blur-sm p-4">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-semibold text-gray-800">
                  {editProject ? "Edit Project" : "Create New Project"}
                </h3>
                <button
                  onClick={handleClose}
                  className="p-2 text-gray-400 hover:text-gray-700 hover:bg-gray-100 rounded-lg transition"
                >
                  ×
                </button>
              </div>
              <ProjectForm existingProject={editProject} onClose={handleClose} />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default ProjectList;
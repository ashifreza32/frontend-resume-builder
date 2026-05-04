import React from 'react';
import { Plus, Trash2 } from 'lucide-react';

const ProjectForm = ({ data, onChange }) => {
    // Function to add a new project entry
    const addProject = () => {
        const newProject = {
            name: "",          // Project Name
            type: "",          // Project Type
            description: "",   // Project Description
        };
        onChange([...data, newProject]); // Update state with new entry
    };

    // Function to remove a project entry by index
    const removeProject = (index) => {
        const updated = data.filter((_, i) => i !== index);
        onChange(updated); // Update state after removal
    };

    // Function to update a specific field in a project entry
    const updateProject = (index, field, value) => {
        const updated = [...data];
        updated[index] = { ...updated[index], [field]: value };
        onChange(updated); // Update state after editing
    };

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex items-center justify-between">
                <div>
                    <h3 className="flex items-center gap-2 text-lg font-semibold text-gray-900">
                        Projects
                    </h3>
                    <p className="text-sm text-gray-500">
                        Add your projects here
                    </p>
                </div>

                {/* Add Project Button */}
                <button
                    onClick={addProject}
                    className="flex items-center gap-2 px-3 py-1 text-sm bg-green-100 text-green-700 rounded hover:bg-green-200 transition-colors"
                >
                    <Plus className="size-4" />
                    Add Project
                </button>
            </div>

            {/* Placeholder / List of Projects */}
            <div className="space-y-4 mt-6">
                {data.length === 0 ? (
                    <p className="text-center text-gray-500">
                        No projects added yet. Click "Add Project" to get started.
                    </p>
                ) : (
                    data.map((project, index) => (
                        <div
                            key={index}
                            className="p-4 border border-gray-200 rounded-lg space-y-3"
                        >
                            {/* Entry Header with Remove Button */}
                            <div className="flex justify-between items-start">
                                <h4>Project #{index + 1}</h4>
                                <button
                                    onClick={() => removeProject(index)}
                                    className="text-red-500 hover:text-red-700 transition-colors"
                                >
                                    <Trash2 className="size-4" />
                                </button>
                            </div>

                            {/* Project Input Fields */}
                            <div className="grid gap-3">
                                <input
                                    value={project.name || ""}
                                    onChange={(e) =>
                                        updateProject(index, "name", e.target.value)
                                    }
                                    type="text"
                                    placeholder="Project Name"
                                    className="px-3 py-2 text-sm rounded-lg border border-gray-300"
                                />
                                <input
                                    value={project.type || ""}
                                    onChange={(e) =>
                                        updateProject(index, "type", e.target.value)
                                    }
                                    type="text"
                                    placeholder="Project Type"
                                    className="px-3 py-2 text-sm rounded-lg border border-gray-300"
                                />
                                <textarea
                                    rows={4}
                                    value={project.description || ""}
                                    onChange={(e) =>
                                        updateProject(index, "description", e.target.value)
                                    }
                                    placeholder="Describe your project"
                                    className="w-full px-3 py-3 text-sm rounded-lg resize-none border border-gray-300"
                                />
                            </div>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
};

export default ProjectForm;

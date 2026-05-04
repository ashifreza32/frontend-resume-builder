import { GraduationCap, Plus, Trash2 } from 'lucide-react';
import React from 'react'

const EducationForm = ({ data, onChange }) => {
    

    // Function to add a new education entry
    const addEducation = () => {
        const newEducation = {
            institution: "",       // Name of the institution
            degree: "",            // Degree obtained
            field: "",             // Field of study
            graduation_date: "",   // Graduation date
            gpa: "",               // GPA (optional)
        };
        onChange([...data, newEducation]); // Update state with new entry
    };

    // Function to remove an education entry by index
    const removeEducation = (index) => {
        const updated = data.filter((_, i) => i !== index);
        onChange(updated); // Update state after removal
    };

    // Function to update a specific field in an education entry
    const updateEducation = (index, field, value) => {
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
                        Education
                    </h3>
                    <p className="text-sm text-gray-500">
                        Add your education details
                    </p>
                </div>

                {/* Add Education Button */}
                <button
                    onClick={addEducation}
                    className="flex items-center gap-2 px-3 py-1 text-sm bg-green-100 text-green-700 rounded hover:bg-green-200 transition-colors"
                >
                    <Plus className="size-4" />
                    Add Education
                </button>
            </div>

            {/* Placeholder if no education added */}
            {data.length === 0 ? (
                <div className="text-center py-8 text-gray-500">
                    <GraduationCap className="w-12 h-12 mx-auto mb-3 text-gray-300" />
                    <p>No education added yet.</p>
                    <p className="text-sm">Click "Add Education" to get started.</p>
                </div>
            ) : (
                <div className="space-y-4">
                    {/* Render all education entries */}
                    {data.map((education, index) => (
                        <div
                            key={index}
                            className="p-4 border border-gray-200 rounded-lg space-y-3"
                        >
                            {/* Entry Header with remove button */}
                            <div className="flex justify-between items-start">
                                <h4>Education #{index + 1}</h4>
                                <button
                                    onClick={() => removeEducation(index)}
                                    className="text-red-500 hover:text-red-700 transition-colors"
                                >
                                    <Trash2 className="size-4" />
                                </button>
                            </div>

                            {/* Education Input Fields */}
                            <div className="grid md:grid-cols-2 gap-3">
                                <input
                                    value={education.institution || ""}
                                    onChange={(e) =>
                                        updateEducation(index, "institution", e.target.value)
                                    }
                                    type="text"
                                    placeholder="Institution Name"
                                    className="px-3 py-2 text-sm rounded-lg border border-gray-300"
                                />
                                <input
                                    value={education.degree || ""}
                                    onChange={(e) =>
                                        updateEducation(index, "degree", e.target.value)
                                    }
                                    type="text"
                                    placeholder="Degree"
                                    className="px-3 py-2 text-sm rounded-lg border border-gray-300"
                                />
                                <input
                                    value={education.field || ""}
                                    onChange={(e) =>
                                        updateEducation(index, "field", e.target.value)
                                    }
                                    placeholder='Field of Study'
                                    type="text"
                                    className="px-3 py-2 text-sm rounded-lg border border-gray-300"
                                />
                                <input
                                    value={education.graduation_date || ""}
                                    onChange={(e) =>
                                        updateEducation(index, "graduation_date", e.target.value)
                                    }
                                    type="month"
                                    className="px-3 py-2 text-sm rounded-lg border border-gray-300"
                                />
                            </div>

                            {/* GPA Field (Optional) */}
                            <input
                                value={education.gpa || ""}
                                onChange={(e) =>
                                    updateEducation(index, "gpa", e.target.value)
                                }
                                placeholder='GPA (optional)'
                                type="text"
                                className="px-3 py-2 text-sm rounded-lg border border-gray-300"
                            />
                        </div>
                    ))}
                </div>
            )}
        </div>
    )
}

export default EducationForm

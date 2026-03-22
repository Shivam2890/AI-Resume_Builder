import { useContext } from "react";
import "./css/form.css";
import { ResumeContext } from "../../../context/ResumeContext";

const Projects = () => {
    const { resume, setResume } = useContext(ResumeContext);

    const handleProject = (index, e) => {
        const { name, value } = e.target;

        setResume((prev) => {
            const updated = [...prev.projects];

            updated[index] = {
                ...updated[index],
                [name]: value,
            };

            return {
                ...prev,
                projects: updated,
            };
        });
    };

    const addProject = () => {
        setResume((prev) => ({
            ...prev,
            projects: [
                ...prev.projects,
                {
                    title: "",
                    tech: "",
                    description: "",
                },
            ],
        }));
    };

    const removeProject = (indexToRemove) => {
        setResume((prev) => {
            if (prev.projects.length === 1) return prev;

            const updated = prev.projects.filter(
                (_, index) => index !== indexToRemove
            );

            return {
                ...prev,
                projects: updated,
            };
        });
    };

    console.log(resume.projects)
    return (
        <div className="container">
            <h2 className="title">
                <span className="icon">💻</span> PROJECTS
            </h2>

            {resume.projects.map((proj, index) => (
                <div key={index}>
                    <div className="form-row">
                        <div className="form-group">
                            <label>TITLE</label>
                            <input
                                type="text"
                                placeholder="Enter project title"
                                name="title"
                                value={proj.title}
                                onChange={(e) => handleProject(index, e)}
                            />
                        </div>

                        <div className="form-group">
                            <label>TECH STACK</label>
                            <input
                                type="text"
                                placeholder="e.g. React, Node.js, MongoDB"
                                name="tech"
                                value={proj.tech}
                                onChange={(e) => handleProject(index, e)}
                            />
                        </div>
                    </div>

                    <div className="form-row">
                        <div className="form-group">
                            <label>DESCRIPTION</label>
                            <input
                                type="text"
                                placeholder="Brief description of the project"
                                name="description"
                                value={proj.description}
                                onChange={(e) => handleProject(index, e)}
                            />
                        </div>
                    </div>

                    <button
                        type="button"
                        className="submit-btn"
                        onClick={() => removeProject(index)}
                    >
                        Remove
                    </button>
                </div>
            ))}

            <button type="button" className="submit-btn" onClick={addProject}>
                + Add Project
            </button>
        </div>
    );
};

export default Projects;
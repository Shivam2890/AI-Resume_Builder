import { useContext } from "react";
import "./css/form.css";
import { ResumeContext } from "../../../context/ResumeContext";

const Experience = () => {
    const { resume, setResume } = useContext(ResumeContext);

    const handleExperience = (index, e) => {
        const { name, value } = e.target;

        setResume((prev) => {
            const updated = [...prev.experience];

            updated[index] = {
                ...updated[index],
                [name]: value,
            };

            return {
                ...prev,
                experience: updated,
            };
        });
    };

    const addExperience = () => {
        setResume((prev) => ({
            ...prev,
            experience: [
                ...prev.experience,
                {
                    company: "",
                    role: "",
                    duration: "",
                    description: "",
                },
            ],
        }));
    };

    const removeExperience = (indexToRemove) => {
        setResume((prev) => {
            if (prev.experience.length === 1) return prev;

            const updated = prev.experience.filter(
                (_, index) => index !== indexToRemove
            );

            return {
                ...prev,
                experience: updated,
            };
        });
    };

    // console.log(resume)
    return (
        <div className="container">
            <h2 className="title">
                <span className="icon">💼</span> EXPERIENCE
            </h2>

            {resume.experience.map((exp, index) => (
                <div key={index}>
                    <div className="form-row">
                        <div className="form-group">
                            <label>COMPANY</label>
                            <input
                                type="text"
                                name="company"
                                value={exp.company}
                                onChange={(e) => handleExperience(index, e)}
                            />
                        </div>

                        <div className="form-group">
                            <label>ROLE</label>
                            <input
                                type="text"
                                name="role"
                                value={exp.role}
                                onChange={(e) => handleExperience(index, e)}
                            />
                        </div>
                    </div>

                    <div className="form-row">
                        <div className="form-group">
                            <label>DURATION</label>
                            <input
                                type="text"
                                name="duration"
                                value={exp.duration}
                                onChange={(e) => handleExperience(index, e)}
                            />
                        </div>

                        <div className="form-group">
                            <label>DESCRIPTION</label>
                            <input
                                type="text"
                                name="description"
                                value={exp.description}
                                onChange={(e) => handleExperience(index, e)}
                            />
                        </div>
                    </div>

                    <button
                        type="button"
                        className="submit-btn"
                        onClick={() => removeExperience(index)}
                    >
                        Remove
                    </button>
                </div>
            ))}

            <button type="button" className="submit-btn" onClick={addExperience}>
                + Add Experience
            </button>
        </div>
    );
};

export default Experience;
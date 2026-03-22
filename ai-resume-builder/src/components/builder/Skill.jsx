import React, { useContext } from 'react'
import { ResumeContext } from '../../../context/ResumeContext'

const Skill = () => {
    const { resume, setResume } = useContext(ResumeContext)

    const addSkill = () => {
        setResume((prev) => ({
            ...prev,
            skill: [...prev.skill, ""]
        }))
    }

    const handleSkill = (index, e) => {
        const { value } = e.target

        setResume((prev) => {
            const updateSkill = [...prev.skill];
            updateSkill[index] = value

            return {
                ...prev,
                skill: updateSkill
            }
        })
    }

    const removeSkill = (removeIndex) => {

        setResume((prev) => {

            if (prev.skill.length === 1) return prev
            const updateSkill = prev.skill.filter(
                (_, index) => index !== removeIndex
            )

            return {
                ...prev,
                skill: updateSkill
            }
        })

    }
    // console.log(resume)
    return (
        <div className="container">
            <h2 className="title">
                <span className="icon">🛠</span> SKILLS
            </h2>

            {resume.skill.map((item, index) => (
                <div key={index}>


                    <div className="form-row">
                        <div className="form-group">
                            <label>SKILL</label>
                            <input
                                type="text"
                                placeholder="Enter your skill (e.g. React)"
                                value={item}
                                onChange={(e) => handleSkill(index, e)}
                            />
                        </div>
                    </div>

                    <button className="submit-btn" onClick={() => removeSkill(index)}>Remove</button>
                </div>
            ))}

            <button
                className="submit-btn"
                onClick={addSkill}
            >+ Add Skill</button>
        </div>
    )
}

export default Skill
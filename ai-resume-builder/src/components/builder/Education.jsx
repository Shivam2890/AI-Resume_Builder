import { useContext } from "react";
import "./css/form.css"
import { ResumeContext } from "../../../context/ResumeContext";

const Education = () => {
  const { resume, setResume } = useContext(ResumeContext)

  const addEducation = () => {
    setResume((prev) => ({
      ...prev,
      education: [
        ...prev.education,
        {
          college: "",
          degree: "",
          year: "",
          cgpa: ""
        }
      ]

    }))
  }

  const handleEducation = (index, e) => {
    const { name, value } = e.target

    setResume(prev => {
      const updatedEducation = [...prev.education];
      updatedEducation[index] = {
        ...updatedEducation[index],
        [name]: value
      }

      return {
        ...prev,
        education: updatedEducation
      }

    })

    // setResume(prev => ({
    //   ...prev,
    //   education: [
    //     {
    //       ...prev.education[0],
    //       [name]: value
    //     }
    //   ]
    // }))
  }

  const removeEducation = (removeIndex) => {
    setResume((prev) => {
      ///prevnet removing last item
      if (prev.education.length === 1) return prev

      const updatedEducation = prev.education.filter(
        (_, index) => index !== removeIndex
      )
      return {
        ...prev,
        education: updatedEducation
      }
    })
  }
  console.log(resume.education)
  return (
    <div className="container">
      <h2 className="title">
        <span className="icon">🎓</span> EDUCATION
      </h2>

      {resume.education.map((edu, index) => (
        <div key={index}>
          <div className="form-row">
            <div className="form-group">
              <label>COLLEGE / SCHOOL</label>
              <input
                type="text"
                placeholder="Enter your college name"
                name="college"
                value={edu.college}
                onChange={(e) => handleEducation(index, e)}

              // value={resume.education[0].college}
              // onChange={(e) =>
              //   setResume((prev) => {
              //     const updatedEducation = [...prev.education]; // copy array
              //     updatedEducation[0] = {
              //       ...updatedEducation[0], // 2.copy object
              //       college: e.target.value
              //     };

              //     return {
              //       ...prev,
              //       education: updatedEducation
              //     }
              //   })
              // }
              />
            </div>

            <div className="form-group">
              <label>DEGREE</label>
              <input
                type="text"
                placeholder="Enter your degree"
                name="degree"
                value={edu.degree}
                onChange={(e) => handleEducation(index, e)}
              />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>YEAR</label>
              <input
                type="text"
                placeholder="e.g. 2020 - 2024"
                name="year"
                value={edu.year}
                onChange={(e) => handleEducation(index, e)}
              />
            </div>

            <div className="form-group">
              <label>CGPA / PERCENTAGE</label>
              <input
                type="text"
                placeholder="Enter your score"
                name="cgpa"
                value={edu.cgpa}
                onChange={(e) => handleEducation(index, e)}
              />
            </div>
          </div>

          <button className="submit-btn" onClick={() => removeEducation(index)}>Remove Education</button>
        </div>
      ))}

      <button className="submit-btn" onClick={addEducation}>Add Education</button>
    </div>
  );
};
export default Education
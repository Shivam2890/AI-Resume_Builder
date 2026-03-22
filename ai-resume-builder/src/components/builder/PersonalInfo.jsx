import React, { useContext } from "react";
import "./css/form.css";
import { ResumeContext } from "../../../context/ResumeContext";

const handleSubmit = (e) => {
  e.preventDefault();
  console.log("sumbitted");
};
const PersonalInfo = () => {
  const { resume, setResume } = useContext(ResumeContext);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setResume((prev) => ({
      ...prev,
      personal: {
        ...prev.personal, [name]: value
      }
    }));
  };

  // console.log(resume.personal);
  return (
    <>
      <form className="container" onSubmit={handleSubmit}>
        <h2 className="title">
          <span className="icon">👤</span> PERSONAL INFO
        </h2>

        <div className="form-row">
          <div className="form-group">
            <label>FULL NAME</label>

            <input
              type="text"
              placeholder="Enter Your Name"
              value={resume.personal.name} //kya change krna or input mein kya value
              // show ho rhi hai woh bhi batata hai yeh
              onChange={(e) =>
                setResume((prev) => ({
                  ...prev, personal: {
                    ...prev.personal,
                    name: e.target.value
                  }
                }))
              }
            />
          </div>

          <div className="form-group">
            <label>EMAIL</label>
            <input
              type="text"
              placeholder="Enter your email"
              name="email"
              value={resume.personal.email}
              onChange={handleChange}
            />
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label>PHONE</label>
            <input
              type="text"
              placeholder="Enter your phone no."
              name="phone"
              value={resume.personal.phone}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label>LOCATION</label>
            <input
              type="text"
              placeholder="Enter you location"
              name="location"
              value={resume.personal.location}
              onChange={handleChange}
            />
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label>GITHUB</label>
            <input
              type="text"
              placeholder="github link"
              name="github"
              value={resume.personal.github}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label>LINKEDIN</label>
            <input
              type="text"
              placeholder="Enter your linkedin"
              name="linkedin"
              value={resume.personal.linkedin}
              onChange={handleChange}
            />
          </div>
        </div>

        <div className="form-group summary">
          <label>PROFESSIONAL SUMMARY</label>
          <textarea
            rows="4"
            placeholder="Enter your Professional summary"
            name="summary"
            value={resume.personal.summary}
            onChange={handleChange}
          />
        </div>

        <button className="submit-btn" type="submit">
          Submit
        </button>
      </form>
    </>
  );
};

export default PersonalInfo;

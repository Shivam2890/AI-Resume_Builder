import React from "react";
import "./css/PersonalInfo.css";

const handleSubmit = (e) => {
  e.preventDefault();
  console.log("sumbitted");
};
const PersonalInfo = () => {
  return (
    <>
      <form className="container" onSubmit={handleSubmit}>
        <h2 className="title">
          <span className="icon">👤</span> PERSONAL INFO
        </h2>

        <div className="form-row">
          <div className="form-group">
            <label>FULL NAME</label>
            <input type="text" placeholder="Enter Your Name" />
          </div>

          <div className="form-group">
            <label>EMAIL</label>
            <input type="text" placeholder="Enter your email" />
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label>PHONE</label>
            <input type="text" placeholder="Enter your phone no." />
          </div>

          <div className="form-group">
            <label>LOCATION</label>
            <input type="text" placeholder="Enter you location" />
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label>GITHUB</label>
            <input type="text" placeholder="github link" />
          </div>

          <div className="form-group">
            <label>LINKEDIN</label>
            <input type="text" placeholder="Enter your linkedin" />
          </div>
        </div>

        <div className="form-group summary">
          <label>PROFESSIONAL SUMMARY</label>
          <textarea rows="4" placeholder="Enter your Professional summary" />
        </div>

        <button className="submit-btn" type="submit">
          Submit
        </button>
      </form>
    </>
  );
};

export default PersonalInfo;

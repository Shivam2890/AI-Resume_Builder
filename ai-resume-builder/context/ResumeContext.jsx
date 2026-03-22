import React, { createContext, useContext, useState } from "react";

export const ResumeContext = createContext();
const ContextProvider = ({ children }) => {
  const [resume, setResume] = useState({
    personal: {
      name: "",
      email: "",
      phone: "",
      location: "",
      github: "",
      linkedin: "",
      summary: "",
    },
    education: [
      {
        college: "",
        degree: "",
        year: "",
        cgpa: "",
      },
    ],
    skill: [""],
    experience: [
      {
        company: "",
        role: "",
        duration: "",
        description: ""
      },
    ],
    projects: [
      {
        title: "",
        tech: "",
        description: ""
      },
    ],

  });

  const passedData = { resume, setResume };
  return (
    <div>
      <ResumeContext.Provider value={passedData}>
        {children}
      </ResumeContext.Provider>
    </div>
  );
};

export default ContextProvider

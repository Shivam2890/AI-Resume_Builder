import React, { createContext, useContext, useState } from "react";

export const PersonalContext = createContext();
const ContextProvider = ({ children }) => {
  const [user, setUser] = useState({
    name: "Shivam",
    email: "Shivam@gmail.com",
    phone: 1898432,
    location: "hyd",
    github: "github/shivam",
    linkedin: "linkedin/shivam",
    summary: "exprience",
  });

  const passedData = { user, setUser };
  return (
    <div>
      <PersonalContext.Provider value={passedData}>
        {children}
      </PersonalContext.Provider>
    </div>
  );
};

export default ContextProvider;

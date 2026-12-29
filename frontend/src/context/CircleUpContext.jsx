
import { createContext, useContext, useState } from "react";

const CircleUpContext = createContext();

export const CircleUpProvider = ({ children }) => {
  const [students, setStudents] = useState([]);

  return (
    <CircleUpContext.Provider value={{ students, setStudents }}>
      {children}
    </CircleUpContext.Provider>
  );
};

export const useCircleUp = () => {
  return useContext(CircleUpContext);
};

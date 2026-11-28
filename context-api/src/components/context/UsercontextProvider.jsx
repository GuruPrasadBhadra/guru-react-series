import React, { useState } from "react";
import { UserContext } from "./UserContext";

const UsercontextProvider = ({ children }) => {
    const [data,setData]=useState(null)
  return (
    <>
      <UserContext.Provider value={{data,setData}}>
        {children}
       </UserContext.Provider>
    </>
  );
};

export default UsercontextProvider;

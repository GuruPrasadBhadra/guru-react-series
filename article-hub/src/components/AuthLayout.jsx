import React from "react";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";

const Protected = ({ children, authentication }) => {
  
  const navigate = useNavigate();
  const authStatus = useSelector((state) => state.authSlice.status);

  const [loader, setLoader] = useState(true);
  useEffect(() => {
    if (authentication && authStatus !== authentication) {
      navigate("/login");
    } else if (!authentication && authStatus !== authentication) {
      navigate("/");
    }
    setLoader(false);
  }, [navigate, authentication, authStatus]);

 

  return loader ? (<h1>Loading...</h1> ): (<>{children}</>);
};

export default Protected;

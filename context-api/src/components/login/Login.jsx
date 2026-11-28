import React, { useState,useContext } from "react";
import { UserContext } from "../context/UserContext";

const Login = () => {
  const [username, setUsername] = useState("");
  const [pass, setPass] = useState("");

  const{setData}=useContext(UserContext)

  const handelsubmit = () => {
    console.log(`hii ${username} your password is ${pass}`);
    setData({username, pass});
  };

  return (
    <>
      <div style={{ marginTop: "5rem" }}>
        <input
          type="text"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />
        <input
          type="text"
          value={pass}
          onChange={(e) => setPass(e.target.value)}
        />
        <button onClick={handelsubmit}>Submit</button>
      </div>
    </>
  );
};

export default Login;

import React, { useContext, useState } from "react";
import { UserContext } from "../context/UserContext";

const Profile = () => {
  const { data } = useContext(UserContext);
  console.log(data);

  if (!data) return <h1>please login</h1>

  return (
    <>
      <div>Profile</div>
      <h1>
        Welcome {data.username} your password is {data.pass}
      </h1>
    </>
  );
};

export default Profile;

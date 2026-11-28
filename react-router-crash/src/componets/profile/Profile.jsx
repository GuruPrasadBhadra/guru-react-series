import React from 'react'
import { useParams } from 'react-router'

const Profile = () => {

const {profileid}=useParams()


  return (
    <div>Profile is {profileid}</div>
  )
}

export default Profile
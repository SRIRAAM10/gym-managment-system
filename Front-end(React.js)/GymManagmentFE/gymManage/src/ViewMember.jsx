import React, { useEffect, useState } from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'
function ViewMember() {
  const navigate=useNavigate()
  const[members,setMembers]=useState([])
useEffect(() => {
    axios.get("http://localhost:8097/gym/getAllMembers",{
      withCredentials:true
    })
    .then(response => {
        console.log("Response:", response);
        console.log("Response Data:", response.data);

        setMembers(response.data);
    })
    .catch(err => {

    if (err.response?.status === 401) {

        alert("Please login first to register a new user!");

        window.location.href = "http://localhost:8097/login";

    }
    else {
        alert("Registration failed");

        console.log(err.response?.data);
    }

})
}, []);
  
  return (
    <>
   
<>
  <ul className="viewList">
    <li className="memberHeader">
      <span>ID</span>
      <span>Name</span>
      <span>DOJ</span>
      <span>Phone Number</span>
     
    </li>

    {members.map(member => (
      <li key={member.id} className="memberRow " style={{backgroundColor:'black'}}>

        <span>{member.id}</span>

        <span>{member.name}</span>

        <span>{member.DOJ}</span>
        <span>{member.phoneNumber}</span>
        <span>{member.activeDays}</span>
        <span>{member.feesPaid}</span>
        <span>{member.feePaid}</span>
        <span>{member.feeDue}</span>

        {/* <div className="memberActions">
          <button className='btn btn-warning upview' onClick={()=>navigate('/update')}>Update</button>
          <button className='btn btn-warning delview' onClick={()=>deleteMember(member.id)}>Delete</button>
        </div> */}

      </li>
    ))}
  </ul>
</>

    
    </>
  )
}

export default ViewMember
import React from 'react'
import { useNavigate } from 'react-router-dom'
import { useState,useEffect } from 'react'
import axios from 'axios'

function RenewMember() {
   const navigate=useNavigate()
  const[members,setMembers]=useState([])
  useEffect(()=>{
    axios.get("http://localhost:8097/gym/getAllMembers",{
      withCredentials:true
    })
    .then(response=>{
      console.log(response.data)
      setMembers(response.data);
  })
  .catch(error=>{
    console.log(error);
  })
  },[])
  function deleteMember(id)
  {
    
      axios.delete(`http://localhost:8097/gym/deleteMembers/${id}`,{
        withCredentials:true
      })
      .then(response=>{console.log(response.data)
        alert("Member Removed Successfully")
        setMembers(prevMembers=>prevMembers.filter(member=>member.id!=id))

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
     
   

  }
  
  return (
    <>
   
<>
  <ul className="renewList">
    <li className="memberHeader">
      <span>ID</span>
      <span>Name</span>
      <span>DOJ</span>
      <span>Phone Number</span>
      <span>Actions</span>
    </li>

    {members.map(member => (
      <li key={member.id} className="memberRow" style={{backgroundColor:'black'}}>

        <span>{member.id}</span>

        <span>{member.name}</span>

        <span>{member.DOJ}</span>
        <span>{member.phoneNumber}</span>

        <div className="memberActions">
          <button className='btn btn-warning upview' onClick={()=>navigate(`/update/${member.id}`)}>Update</button>
          <button className='btn btn-warning delview' onClick={()=>deleteMember(member.id)}>Delete</button>
        </div>

      </li>
    ))}
  </ul>
</>

    
    </>
  )
}

export default RenewMember

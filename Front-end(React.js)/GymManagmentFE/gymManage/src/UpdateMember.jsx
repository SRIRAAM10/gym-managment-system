import React from 'react'
import { useParams } from 'react-router-dom'
import axios from 'axios'
import { useState,useEffect } from 'react'
function UpdateMember() {
  const {id}=useParams()

  const [name, setName] = useState('')
  const [DOJ, setDOJ] = useState('')
    const [phoneNumber, setNumber] = useState('')
useEffect(()=>{
    axios.get(`http://localhost:8097/gym/getAllMembers/${id}`,{
      withCredentials:true
    })
    .then(response=>{console.log(response.data)
      
        setName(response.data.name)
        setDOJ(response.data.DOJ||'')
        setNumber(response.data.phoneNumber)
})
.catch(error=>{
    console.log(error)
})
},[id])


function updateMember(e){
     e.preventDefault()
    if (!id || !name.trim() || !DOJ ) {
    alert("Please fill all the fields");
    return;
  }
  const phone = String(phoneNumber ?? '').trim();

if (!/^\d{10}$/.test(phone)) {
    alert("Phone Number has to be 10 numbers");
    return;
}
   
    const member={
        'id':id,
        'name':name,
        'DOJ':DOJ,
        'phoneNumber':phoneNumber
    }
    axios.put(`http://localhost:8097/gym/putMembers/${id}`,member,{
      withCredentials:true
    })
    .then(response=>{console.log(response.data)
        alert("Updated Successfully")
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

    return(
        <>
        <h1 style={{color:'gold', backgroundColor:'black'}} className='m-5 addHead'>
        Update Member
      </h1>
       <div className='addForm' style={{backgroundColor:'black'}}>
      
        <form onSubmit={updateMember}>
            <div className='addForm1'>
            <label>ID</label>
            <input
              type="number"
              placeholder='Enter ID'
              value={id}
              readOnly
              
             
              
            />
          </div>

          <div className='addForm1'>
            <label>Name</label>
            <input
              type="text"
              placeholder='Enter Name'
              value={name}
              onChange={(e)=>setName(e.target.value)}
           
            
            />
          </div>

          <div className='addForm1'>
            <label>Date of Joining</label>
            <input
              type="date"
              value={DOJ}
              onChange={(e)=>setDOJ(e.target.value)}
             
             
            />
          </div>
          <div className='addForm1'>
            <label>Phone Number</label>
            <input
    type="tel"
    placeholder='Enter Phone Number'
    value={phoneNumber}
    maxLength={10}
    onChange={(e)=>setNumber(e.target.value.replace(/\D/g, '').slice(0, 10))}
/>
          </div>

          <button type="Submit" className='btn btn-warning'>
            Update
          </button>
        </form>
       </div>
        </>
    )
}

export default UpdateMember
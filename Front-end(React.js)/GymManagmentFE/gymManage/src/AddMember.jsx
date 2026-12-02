
import React, { useState } from 'react'
import axios from 'axios'

function AddMember() {

  const [id, setId] = useState('')
  const [name, setName] = useState('')
  const [DOJ, setDOJ] = useState('')
   const [phoneNumber, setNumber] = useState('')

  function addValues(e) {

    e.preventDefault();
     if (!id || !name.trim() || !DOJ) {
    alert("Please fill all the fields");
    return;
  }
  if(phoneNumber.length!=10||!phoneNumber){
    alert("Phone Number has to be 10 numbers")
    return

  }

    const member = {
      id: id,
      name: name,
      DOJ: DOJ,
      phoneNumber:phoneNumber
    };

    axios.post("http://localhost:8097/gym/postMembers", member,{
      withCredentials:true
    })
      .then(response => {
        alert("Member Added Successfully!");
        console.log(response.data);

        setId('');
        setName('');
        setDOJ('');
        setNumber('');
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
      <h1 style={{color:'gold', backgroundColor:'black'}} className='m-5 addHead'>
        New Member
      </h1>

      <div className='addForm' style={{backgroundColor:'black'}}>

        <form onSubmit={addValues}>

          <div className='addForm1'>
            <label>ID</label>
            <input
              type="number"
              placeholder='Enter ID'
              value={id}
              onChange={(e) => setId(e.target.value)}
              required
            />
          </div>

          <div className='addForm1'>
            <label>Name</label>
            <input
              type="text"
              placeholder='Enter Name'
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>

          <div className='addForm1'>
            <label>Date of Joining</label>
            <input
              type="date"
              value={DOJ}
              onChange={(e) => setDOJ(e.target.value)}
              required
            />
          </div>
          
          <div className='addForm1'>
            <label>Phone No</label>
            <input
              type="number"
              placeholder='Enter Phone Number'
              value={phoneNumber}
              onChange={(e) => setNumber(e.target.value)}
              required
            />
          </div>

          <button type="submit" className='btn btn-warning'>
            Submit
          </button>

        </form>

      </div>
    </>
  )
}

export default AddMember

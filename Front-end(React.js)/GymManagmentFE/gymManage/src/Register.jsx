
import React, { useState } from 'react'
import axios from 'axios';

function Register() {

  const [username, setuser] = useState('')
  const [password, setpass] = useState('')

  function handleRegister(e) {
    e.preventDefault();

    if (username.trim() === '' || password.trim() === '') {
      alert("Empty not allowed");
      return;
    }

    const Users = {
      username: username,
      password: password
    }

    axios.post("http://localhost:8097/register", Users, {
      withCredentials: true
    })
      .then(response => {
        alert("Registered new user successfully")
        console.log(response.data)
        setuser('')
        setpass('')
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
        Register User
      </h1>

      <div className='addForm' style={{backgroundColor:'black'}}>
        <form onSubmit={handleRegister}>

          <div className='addForm1'>
            <label>Username</label>
            <input
              type="text"
              placeholder='Enter Username'
              required
              value={username}
              onChange={(e) => setuser(e.target.value)}
            />
          </div>

          <div className='addForm1'>
            <label>Password</label>
            <input
              type="password"
              placeholder='Enter Password'
              required
              value={password}
              onChange={(e) => setpass(e.target.value)}
            />
          </div>

          <button type="submit" className='btn btn-warning'>
            Register
          </button>

        </form>
      </div>
    </>
  )
}

export default Register

import React from 'react'
import { useNavigate } from 'react-router-dom'
function NavBar() {
  const navigate=useNavigate();
  function handleLogin(){
    window.location.href="http://localhost:8097/login"

  }
  function handleLogout(){
    window.location.href="http://localhost:8097/logout"

  }
  return (
    <>
   <div className=' bg-black p-3 nav'>
    <div className='topnav d-flex gap-2'>
          <img className='imgnav'src="/src/assets/gym.png" alt="" />
          <h1 className='headnav' style={{color:'gold'}}>STAR FITNESS STUDIO</h1>
    </div>
    <div className='bottomnav d-flex'>
    <p className='paranav'style={{color:'gold'}}>Bharathiya Vidyalaya school opposite Nila medical upstair, park Street, 2nd stop, Madurai, Tamil Nadu 625006</p>
     <ul className='d-flex navul'>
    <li> <button className='btn btn-warning btnnav'onClick={()=>handleLogin()}>Log In</button></li>
    <li>  <button className='btn btn-warning btnnav 'onClick={()=>handleLogout()}>Log out</button></li>
    <li> <button className='btn btn-warning btnnav'onClick={()=>navigate("/register")}>Register</button></li>
    
  
   
   </ul>
   </div>


    


   
    
   </div>
    </>
  )
}

export default NavBar
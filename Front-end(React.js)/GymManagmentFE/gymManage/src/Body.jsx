import React from 'react'
import { useNavigate } from 'react-router-dom'

function Body() {
  const navigate=useNavigate()
  return (
    <>
    <div className='d-flex bodyshape'>
        <div className='m-2 shapeRenew' onClick={()=>navigate('/renew')}>
          <h1 style={{color:'gold'}}>Renew Members</h1>

        </div>
         <div className=' m-2 shapeAdd'onClick={()=>navigate('/add')}>
           <h1 style={{color:'gold'}}>Add Members</h1>

        </div>
         <div className='m-2 shapeView' onClick={()=>navigate('/view')}>
           <h1 style={{color:'gold'}}>View Members</h1>

        </div>
          
        
    </div>
    </>
  )
}

export default Body
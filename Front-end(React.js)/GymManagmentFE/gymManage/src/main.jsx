import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import {createBrowserRouter,RouterProvider} from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';
import App from './App.jsx'
import ViewMember from './ViewMember.jsx'
import AddMember from './AddMember.jsx';
import UpdateMember from './UpdateMember.jsx';
import RenewMember from './RenewMember.jsx';
import Register from './Register.jsx';

const router=createBrowserRouter([
  {
    path:'/',
    element:<App/>
  },
  {
    path:'/view',
    element:<ViewMember/>
  },
  {
    path:'/add',
    element:<AddMember/>
  },
  {
    path:'/update/:id',
    element:<UpdateMember/>
  },
  {
    path:'/renew',
    element:<RenewMember/>
  },
  {
    path:'/register',
    element:<Register/>
  }

])
createRoot(document.getElementById('root')).render(
  <StrictMode>
  <RouterProvider router={router}/>
  </StrictMode>,
)

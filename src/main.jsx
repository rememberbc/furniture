import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

import {
  createBrowserRouter,
  RouterProvider,
} from "react-router-dom";

import Main from './layout/Main/Main';
import Home from './pages/Home/Home/Home.jsx';
import About from './pages/Home/About/About';
import Contruct from './pages/Home/Contruct/Contruct';
import Shope from './pages/Home/Shope/Shope';
import Furniture from './pages/Home/Furniture/Furniture.jsx';
import Signin from './components/Signin/Signin.jsx';
import Register from './components/Register/Register.jsx';
import Table from './components/Table/Table.jsx';
import Create from './components/Create/Create.jsx';
import Update from './components/Update/Update.jsx';



const router = createBrowserRouter([
  {
    path: "/",
    element: <Main/>,
    children:[
      {
        path:'/',
        element:<Home/>
      },
      {
        path:'/about',
        element:<About/>
      },
      {
        path:'/contruct',
        element:<Contruct/>
      },
      {
        path:'/shop',
        element:<Shope/>
      },
      {
        path:'/furniture',
        element:<Furniture/>
      },
      {
        path:'/signin',
        element:<Signin/>
      },
      {
        path:'/register',
        element:<Register/>
      },
      {
        path:'/table',
        element:<Table/>
      },
      {
        path:'/create',
        element:<Create/>
      },
      {
        path:'/update/:id',
        element:<Update/>
      }
    ]
  },
]);

createRoot(document.getElementById('root')).render(
  <StrictMode>
     <RouterProvider router={router} />
  </StrictMode>,
)

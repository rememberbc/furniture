import React from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import Navbar from '../../components/Navbar/Navbar'
import Footer from '../../components/Footeer/Footer'

const Main = () => {
  const location = useLocation();
  const isHomePage = location.pathname === '/';

  return (
    <div>
      {isHomePage && <Navbar />}
      <Outlet />
      {isHomePage && <Footer />}
    </div>
  )
}

export default Main;

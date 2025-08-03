import React from 'react'
import { Link } from 'react-router-dom'
import { FaShoppingBag } from "react-icons/fa";

const Navbar = () => {
    const navlink=<>
     <li className='hover:text-yellow-600 hover:underline'><Link to='/furniture'>Furniture</Link></li>
     <li className='hover:text-yellow-600 hover:underline'><Link to='/shop'>Shope</Link></li>
     <li className='hover:text-yellow-600 hover:underline'><Link to='/about'>About Us</Link></li>
     <li className='hover:text-yellow-600 hover:underline'><Link to='/contruct'>Contruct</Link></li>
   
    
     
    </>
  return (
 <div className="navbar md:max-w-[1200px] lg:max-w-full mx-auto bg-black bg-opacity-75 text-white top-0 left-0 right-0 z-10 fixed">
  <div className="navbar-start">
    <div className="dropdown">
      <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="h-5 w-5"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            d="M4 6h16M4 12h8m-8 6h16" />
        </svg>
      </div>
      <ul
        tabIndex={0}
        className="menu menu-sm dropdown-content bg-base-100 rounded-box z-[1] mt-3 w-52 p-2 shadow">
       { navlink}
      </ul>
    </div>
    <a className="btn btn-ghost text-xl ml-8"><Link to="/">Panto</Link></a>
  </div>
  <div className="navbar-center hidden lg:flex">
    <ul className="menu menu-horizontal px-1">
      {navlink}
     
    </ul>
  </div>
  <div className="navbar-end relative mr-10 gap-8">
    <a className="btn"><Link to='/register'>Sign Up</Link></a>
      <a className="btn"><Link to='/signin'>Login</Link></a>
  </div>

  
  </div>

  )
}

export default Navbar
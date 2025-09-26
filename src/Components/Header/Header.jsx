import React from 'react'
import { Link, NavLink } from 'react-router-dom'

export default function Header() {
  return (
    <header className="shadow-md sticky z-50 top-0 bg-white">
      <nav className="border-gray-200 px-4 lg:px-8 py-3">
        <div className="flex flex-wrap justify-between items-center mx-auto max-w-screen-xl">
          
          
          <Link to="/" className="flex items-center gap-2">
                    <img
  src="https://picsum.photos/200/60"
  alt="Random Logo"
  className="h-12 w-auto rounded-md shadow-md"
/>
            <span className="text-xl font-bold text-indigo-600">ReactSite</span>
          </Link>

        
          <div className="flex items-center lg:order-2">
            <Link
              to="#"
              className="text-gray-700 hover:text-indigo-600 font-medium rounded-lg text-sm px-4 py-2 mr-2 transition duration-200"
            >
              Log in
            </Link>
            <Link
              to="#"
              className="text-white bg-indigo-600 hover:bg-indigo-700 focus:ring-4 focus:ring-indigo-300 font-medium rounded-lg text-sm px-4 py-2 mr-2 shadow-md transition duration-300"
            >
              Get Started
            </Link>
          </div>

       
          <div
            className="hidden justify-between items-center w-full lg:flex lg:w-auto lg:order-1"
            id="mobile-menu-2"
          >
            <ul className="flex flex-col mt-4 font-medium lg:flex-row lg:space-x-8 lg:mt-0">
              <li>
                <NavLink
                  to="/"
                  className={({ isActive }) =>
                    `block py-2 pr-4 pl-3 duration-200 border-b lg:border-0 lg:p-0 
                     ${isActive ? 'text-indigo-600 font-semibold' : 'text-gray-700'} 
                     hover:text-indigo-600`
                  }
                >
                  Home
                </NavLink>
              </li>
              <li>
                <NavLink
                  to="/about"
                  className={({ isActive }) =>
                    `block py-2 pr-4 pl-3 duration-200 border-b lg:border-0 lg:p-0 
                     ${isActive ? 'text-indigo-600 font-semibold' : 'text-gray-700'} 
                     hover:text-indigo-600`
                  }
                >
                  About
                </NavLink>
              </li>
              <li>
                <NavLink
                  to="/contact"
                  className={({ isActive }) =>
                    `block py-2 pr-4 pl-3 duration-200 border-b lg:border-0 lg:p-0 
                     ${isActive ? 'text-indigo-600 font-semibold' : 'text-gray-700'} 
                     hover:text-indigo-600`
                  }
                >
                  Contact
                </NavLink>
              </li>
              <li>
                <NavLink
                  to="https://github.com/Ch-AmeerHamza"
                  target='_a'
                  className={({ isActive }) =>
                    `block py-2 pr-4 pl-3 duration-200 border-b lg:border-0 lg:p-0 
                     ${isActive ? 'text-indigo-600 font-semibold' : 'text-gray-700'} 
                     hover:text-indigo-600`
                  }
                >
                  GitHub
                </NavLink>
              </li>
            </ul>
          </div>

        </div>
      </nav>
    </header>
  )
}

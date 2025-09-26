import React from 'react'
import { Link } from 'react-router-dom'

export default function Home() {
  return (
    <div className="mx-auto w-full max-w-7xl">
      
      {/* Hero Section */}
      <aside className="relative overflow-hidden text-gray-900 rounded-3xl sm:mx-16 mx-2 bg-gradient-to-r from-indigo-50 via-white to-indigo-100 shadow-lg">
        <div className="relative z-10 max-w-screen-xl px-6 py-20 mx-auto sm:px-12 lg:px-16 flex flex-col sm:flex-row items-center justify-between">
          
          {/* Text Section */}
          <div className="max-w-xl text-center sm:text-left space-y-8">
            <h2 className="text-4xl font-extrabold sm:text-5xl leading-tight">
              Build Smarter <br />
              <span className="text-indigo-600">React Apps</span>
            </h2>
            <p className="text-lg text-gray-600">
              Power your next project with modern UI, speed, and seamless user experience.  
            </p>

            <Link
              className="inline-flex items-center px-6 py-3 font-semibold text-white bg-indigo-600 rounded-lg shadow-md hover:bg-indigo-700 transition duration-300"
              to=""
            >
              <svg
                fill="white"
                width="24"
                height="24"
                xmlns="http://www.w3.org/2000/svg"
                fillRule="evenodd"
                clipRule="evenodd"
              >
                <path d="M1.571 23.664l10.531-10.501 3.712 3.701-12.519 6.941c-.476.264-1.059.26-1.532-.011l-.192-.13zm9.469-11.56l-10.04 10.011v-20.022l10.04 10.011zm6.274-4.137l4.905 2.719c.482.268.781.77.781 1.314s-.299 1.046-.781 1.314l-5.039 2.793-4.015-4.003 4.149-4.137zm-15.854-7.534c.09-.087.191-.163.303-.227.473-.271 1.056-.275 1.532-.011l12.653 7.015-3.846 3.835-10.642-10.612z" />
              </svg>
              &nbsp; Get Started
            </Link>
          </div>

          {/* Hero Image */}
          <div className="mt-10 sm:mt-0 sm:ml-10">
            <img
              className="w-80 sm:w-96 rounded-xl shadow-lg"
              src="https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=800&q=80"
              alt="React development illustration"
            />
          </div>
        </div>
      </aside>

      {/* Secondary Image */}
      <div className="grid place-items-center sm:mt-20 mt-10">
        <img
          className="sm:w-96 w-60 rounded-xl shadow-md"
          src="https://images.unsplash.com/photo-1506765515384-028b60a970df?auto=format&fit=crop&w=800&q=80"
          alt="Creative teamwork"
        />
      </div>

      {/* Title */}
      <h1 className="text-center text-3xl sm:text-5xl py-12 font-bold text-gray-900">
        Empowering Your <span className="text-indigo-600">Ideas</span>
      </h1>
    </div>
  )
}

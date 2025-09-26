import React from 'react'

export default function Contact() {
  return (
    <div className="relative flex items-center justify-center min-h-[700px] bg-gradient-to-r from-indigo-50 via-white to-indigo-100 sm:pt-0">
      <div className="max-w-6xl mx-auto sm:px-6 lg:px-8 w-full">
        <div className="mt-8 overflow-hidden shadow-xl rounded-2xl bg-white">
          <div className="grid grid-cols-1 md:grid-cols-2">
            
          
            <div className="p-8 bg-gradient-to-br from-indigo-100 via-white to-indigo-50 sm:rounded-l-2xl">
              <h1 className="text-3xl sm:text-4xl text-gray-900 font-extrabold">
                Get in touch ✨
              </h1>
              <p className="text-lg text-gray-600 mt-3">
                Fill in the form to start a conversation with us.
              </p>

            
              <div className="flex items-center mt-8 text-gray-700">
                <svg
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  viewBox="0 0 24 24"
                  className="w-8 h-8 text-indigo-500"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                  />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                  />
                </svg>
                <span className="ml-4 font-semibold">Acme Inc, Street, State</span>
              </div>

           
              <div className="flex items-center mt-5 text-gray-700">
                <svg
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  viewBox="0 0 24 24"
                  className="w-8 h-8 text-indigo-500"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M3 5a2 2 0 012-2h3.28a1 1 0 01.95.68l1.5 4.5a1 1 0 01-.5 1.21l-2.26 1.13a11 11 0 005.52 5.52l1.13-2.26a1 1 0 011.21-.5l4.5 1.5a1 1 0 01.68.95V19a2 2 0 01-2 2h-1C9.72 21 3 14.28 3 6V5z"
                  />
                </svg>
                <span className="ml-4 font-semibold">+44 1234567890</span>
              </div>

           
              <div className="flex items-center mt-5 text-gray-700">
                <svg
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  viewBox="0 0 24 24"
                  className="w-8 h-8 text-indigo-500"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                  />
                </svg>
                <span className="ml-4 font-semibold">info@acme.org</span>
              </div>

        
              <img
                src="https://images.unsplash.com/photo-1581090700227-4c4d6f1a2d0b?auto=format&fit=crop&w=800&q=80"
                alt="Contact team illustration"
                className="mt-8 rounded-xl shadow-md"
              />
            </div>

          
            <form className="p-8 flex flex-col justify-center bg-white sm:rounded-r-2xl">
              <div className="flex flex-col">
                <label htmlFor="name" className="hidden">Full Name</label>
                <input
                  type="text"
                  name="name"
                  id="name"
                  placeholder="Full Name"
                  className="mt-2 py-3 px-4 rounded-lg border border-gray-300 text-gray-800 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 outline-none transition"
                />
              </div>

              <div className="flex flex-col mt-4">
                <label htmlFor="email" className="hidden">Email</label>
                <input
                  type="email"
                  name="email"
                  id="email"
                  placeholder="Email"
                  className="mt-2 py-3 px-4 rounded-lg border border-gray-300 text-gray-800 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 outline-none transition"
                />
              </div>

              <div className="flex flex-col mt-4">
                <label htmlFor="tel" className="hidden">Phone</label>
                <input
                  type="tel"
                  name="tel"
                  id="tel"
                  placeholder="Telephone Number"
                  className="mt-2 py-3 px-4 rounded-lg border border-gray-300 text-gray-800 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 outline-none transition"
                />
              </div>

              <button
                type="submit"
                className="mt-6 bg-indigo-600 text-white font-semibold py-3 px-6 rounded-lg shadow-md hover:bg-indigo-700 transition duration-300"
              >
                Send Message
              </button>
            </form>

          </div>
        </div>
      </div>
    </div>
  )
}

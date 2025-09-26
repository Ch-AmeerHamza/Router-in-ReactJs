import React from 'react'

export default function About() {
  return (
    <div className="py-20 bg-gradient-to-r from-indigo-50 via-white to-indigo-100">
      <div className="container mx-auto px-6 text-gray-700 md:px-12 xl:px-20">
        <div className="space-y-10 md:space-y-0 md:flex md:items-center md:gap-12">
          
         
          <div className="md:w-5/12 lg:w-5/12">
            <img
              src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=800&q=80"
              alt="Team working on React project"
              className="rounded-2xl shadow-lg hover:scale-105 transition-transform duration-300"
            />
          </div>

          
          <div className="md:w-7/12 lg:w-6/12">
            <h2 className="text-3xl font-extrabold text-gray-900 md:text-5xl leading-tight">
              React development built with <span className="text-indigo-600">passion</span> & innovation
            </h2>
            
            <p className="mt-6 text-lg text-gray-600">
              Our developers turn ideas into scalable, high-performance apps. With React, we craft
              modern web experiences that are smooth, reliable, and future-ready.
            </p>
            
            <p className="mt-4 text-gray-600">
              From design systems to interactive dashboards, our expertise ensures every project is
              built with clean code, creativity, and precision.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

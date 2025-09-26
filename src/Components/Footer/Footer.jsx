import React from "react";
import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 py-10 mt-10">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-8">
        
        
        <div>
          <img
            src="https://placehold.co/150x50?text=Logo"
            alt="Footer Logo"
            className="h-12 mb-4"
          />
          <p className="text-sm leading-6">
            ReactSite is a modern demo website built with React & TailwindCSS.  
            Replace this text with your real description.
          </p>
        </div>

        
        <div>
          <h3 className="text-white text-lg font-semibold mb-4">Quick Links</h3>
          <ul className="space-y-2">
            <li>
              <Link to="/" className="hover:text-indigo-400 transition duration-200">
                Home
              </Link>
            </li>
            <li>
              <Link to="/about" className="hover:text-indigo-400 transition duration-200">
                About
              </Link>
            </li>
            <li>
              <Link to="/contact" className="hover:text-indigo-400 transition duration-200">
                Contact
              </Link>
            </li>
            <li>
              <Link to="https://github.com/Ch-AmeerHamza" className="hover:text-indigo-400 transition duration-200" target="_a">
                GitHub
              </Link>
            </li>
          </ul>
        </div>

       
        <div>
          <h3 className="text-white text-lg font-semibold mb-4">Follow Us</h3>
          <div className="flex space-x-4">
            <a href="#" className="hover:text-indigo-400 transition duration-200">
              🌐
            </a>
            <a href="#" className="hover:text-indigo-400 transition duration-200">
              📘
            </a>
            <a href="#" className="hover:text-indigo-400 transition duration-200">
              🐦
            </a>
            <a href="#" className="hover:text-indigo-400 transition duration-200">
              📸
            </a>
          </div>
        </div>
      </div>

    
      <div className="border-t border-gray-700 mt-8 pt-6 text-center text-sm text-gray-500">
        © {new Date().getFullYear()} ReactSite. All rights reserved.
      </div>
    </footer>
  );
}

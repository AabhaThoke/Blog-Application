// HomePage.js
import React from 'react';

const HomePage = () => {
  return (
    <div className="flex flex-col min-h-screen bg-gray-100">
      {/* Navbar */}
      <nav className="bg-blue-600 bg-opacity-75 p-4 shadow-md">
        <div className="container mx-auto flex justify-between items-center">
          <h1 className="text-white text-2xl font-semibold">Learning Management System</h1>
          <ul className="flex space-x-4">
            <li><a href="#" className="text-white hover:underline">Home</a></li>
            <li><a href="#" className="text-white hover:underline">Courses</a></li>
            <li><a href="#" className="text-white hover:underline">About</a></li>
            <li><a href="#" className="text-white hover:underline">Contact</a></li>
          </ul>
        </div>
      </nav>

      {/* Main Content */}
      <main className="flex-grow container mx-auto p-4 flex flex-col md:flex-row">
        <div className="flex-grow mb-4 md:mb-0">
          <h2 className="text-3xl font-bold mb-4">Welcome to Our Learning Platform</h2>
          <p className="mb-4">Explore a variety of courses designed to help you learn and grow.</p>
          <div className="flex items-center mb-4">
            <div className="mr-4">
              <h3 className="text-xl font-bold mb-2">Recommended Courses</h3>
              <ul className="list-disc list-inside mb-2">
                <li>Course 1: Introduction to Programming</li>
                <li>Course 2: Advanced JavaScript</li>
                <li>Course 3: React for Beginners</li>
              </ul>
            </div>
            <div>
            <img src="path/to/image.jpg" alt="Learning" className="w-1/2 h-auto rounded shadow-lg" />
            </div>
            
          </div>
          <button className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">
            Get Started
          </button>
        </div>
        
        {/* Image Section */}
        
      </main>

      {/* Footer */}
      <footer className="bg-gray-800 p-4">
        <div className="container mx-auto text-center text-white">
          <p>&copy; 2025 Learning Management System. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default HomePage;
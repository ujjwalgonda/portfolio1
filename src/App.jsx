import React from "react";

export default function App() {
  return (
    <div className="bg-gray-950 text-white font-sans">
      
      {/* Navbar */}
      <nav className="fixed w-full bg-gray-900/80 backdrop-blur-md shadow-lg z-50">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-indigo-500">MyPortfolio</h1>
          <ul className="hidden md:flex gap-8 text-gray-300">
            <li className="hover:text-indigo-400 cursor-pointer">Home</li>
            <li className="hover:text-indigo-400 cursor-pointer">About</li>
            <li className="hover:text-indigo-400 cursor-pointer">Projects</li>
            <li className="hover:text-indigo-400 cursor-pointer">Contact</li>
          </ul>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="min-h-screen flex flex-col justify-center items-center text-center px-6">
        <h2 className="text-5xl md:text-6xl font-bold mb-6">
          Hi, I'm <span className="text-indigo-500">Your Name</span>
        </h2>
        <p className="text-gray-400 max-w-xl mb-8">
          Full Stack Developer specializing in building modern web applications
          using React, Node.js, and MongoDB.
        </p>
        <button className="bg-indigo-600 hover:bg-indigo-700 px-6 py-3 rounded-xl text-lg transition duration-300">
          View My Work
        </button>
      </section>

      {/* About Section */}
      <section className="py-20 bg-gray-900 px-6">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 items-center">
          <img
            src="https://via.placeholder.com/400"
            alt="profile"
            className="rounded-2xl shadow-xl"
          />
          <div>
            <h3 className="text-3xl font-bold mb-4 text-indigo-500">About Me</h3>
            <p className="text-gray-400 leading-relaxed">
              I am a passionate developer who loves creating beautiful and
              functional web applications. I focus on performance, scalability,
              and user experience.
            </p>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section className="py-20 px-6">
        <h3 className="text-3xl font-bold text-center text-indigo-500 mb-12">
          Skills
        </h3>
        <div className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          {["React", "Node.js", "MongoDB", "Tailwind", "Express", "JavaScript", "HTML", "CSS"].map(
            (skill, index) => (
              <div
                key={index}
                className="bg-gray-900 p-6 rounded-xl hover:scale-105 transition duration-300 shadow-lg"
              >
                {skill}
              </div>
            )
          )}
        </div>
      </section>

      {/* Projects Section */}
      <section className="py-20 bg-gray-900 px-6">
        <h3 className="text-3xl font-bold text-center text-indigo-500 mb-12">
          Projects
        </h3>
        <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-8">
          {[1, 2, 3].map((project) => (
            <div
              key={project}
              className="bg-gray-800 rounded-2xl overflow-hidden shadow-lg hover:scale-105 transition duration-300"
            >
              <img
                src="https://via.placeholder.com/400x250"
                alt="project"
                className="w-full"
              />
              <div className="p-6">
                <h4 className="text-xl font-bold mb-2">Project {project}</h4>
                <p className="text-gray-400 mb-4">
                  A modern web application built with React and Node.js.
                </p>
                <button className="bg-indigo-600 px-4 py-2 rounded-lg hover:bg-indigo-700 transition">
                  View Details
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20 px-6">
        <h3 className="text-3xl font-bold text-center text-indigo-500 mb-12">
          Contact Me
        </h3>
        <div className="max-w-xl mx-auto">
          <form className="flex flex-col gap-6">
            <input
              type="text"
              placeholder="Your Name"
              className="p-3 rounded-lg bg-gray-800 border border-gray-700 focus:outline-none focus:border-indigo-500"
            />
            <input
              type="email"
              placeholder="Your Email"
              className="p-3 rounded-lg bg-gray-800 border border-gray-700 focus:outline-none focus:border-indigo-500"
            />
            <textarea
              rows="4"
              placeholder="Your Message"
              className="p-3 rounded-lg bg-gray-800 border border-gray-700 focus:outline-none focus:border-indigo-500"
            ></textarea>
            <button className="bg-indigo-600 py-3 rounded-lg hover:bg-indigo-700 transition">
              Send Message
            </button>
          </form>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-center py-6 text-gray-400">
        © 2026 Your Name. All rights reserved.
      </footer>
    </div>
  );
}

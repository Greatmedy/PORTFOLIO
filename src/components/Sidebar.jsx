import React, { useState } from 'react';
import { 
  FaHome, 
  FaLaptopCode, 
  FaBriefcase, 
  FaEnvelope, 
  FaDownload, 
  FaTimes 
} from 'react-icons/fa';
import { NavLink } from 'react-router-dom';

const Sidebar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { to: '/', icon: <FaHome />, label: 'Home' },
    { to: '/services', icon: <FaLaptopCode />, label: 'Services' },
    { to: '/portfolio', icon: <FaBriefcase />, label: 'Portfolio' },
    { to: '/contact', icon: <FaEnvelope />, label: 'Contact' },
  ];

  return (
    <>
      {/* Mobile Menu Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="lg:hidden fixed top-4 right-4 z-50 p-3 bg-[#001f0e] rounded-2xl text-green-400 border border-green-500/30 hover:bg-green-500 hover:text-black transition-all"
      >
        {isOpen ? <FaTimes size={24} /> : '☰'}
      </button>

      {/* Sidebar / Mobile Menu */}
      <div className={`
        fixed lg:static inset-y-0 left-0 z-40 w-72 lg:w-[22%] min-h-screen 
        bg-[#001f0e] border-r border-green-900/50 
        transform ${isOpen ? 'translate-x-0' : '-translate-x-full'} 
        lg:translate-x-0 transition-transform duration-300 ease-in-out
        flex flex-col
      `}>
        {/* Logo / Name */}
        <div className="p-8 border-b border-green-900/50">
          <h2 className="text-3xl font-bold text-white tracking-tight text-center">
            Jubril Momoh
          </h2>
          <p className="text-green-400 text-center text-sm mt-1 tracking-widest">FULL-STACK DEVELOPER</p>
        </div>

        {/* Navigation */}
        <div className="flex-1 flex flex-col pt-10 px-6">
          {navLinks.map((link, index) => (
            <NavLink
              key={index}
              to={link.to}
              onClick={() => setIsOpen(false)}
              className={({ isActive }) => `
                flex items-center gap-4 px-6 py-4 rounded-2xl mb-2 text-lg font-medium
                transition-all duration-300 group
                ${isActive 
                  ? 'bg-green-500 text-black shadow-lg shadow-green-500/30' 
                  : 'text-gray-300 hover:bg-[#0a2a1f] hover:text-white'
                }
              `}
            >
              <span className="text-2xl group-hover:scale-110 transition-transform">
                {link.icon}
              </span>
              <span>{link.label}</span>
            </NavLink>
          ))}
        </div>

        {/* Download CV Button */}
        <div className="p-8 border-t border-green-900/50">
          <a
            href="/src/assets/JubrilMomohCV.pdf"  // ← Change to your actual CV file path
            download="JubrilMomohCV.pdf"
            className="w-full flex items-center justify-center gap-3 bg-green-500 hover:bg-green-400 active:bg-green-600 text-black font-semibold py-4 rounded-2xl text-lg transition-all duration-300 hover:scale-105 active:scale-95 shadow-xl shadow-green-500/30"
          >
            Download CV
            <FaDownload />
          </a>
        </div>
      </div>

      {/* Mobile Overlay */}
      {isOpen && (
        <div
          className="lg:hidden fixed inset-0 bg-black/70 z-30"
          onClick={() => setIsOpen(false)}
        />
      )}
    </>
  );
};

export default Sidebar;
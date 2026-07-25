import React from 'react';
import { 
  FaLaptopCode, 
  FaPaintBrush, 
  FaMobileAlt, 
  FaSearch, 
  FaServer, 
  FaShoppingCart 
} from 'react-icons/fa';
import { Link } from 'react-router-dom';

const services = [
  {
    icon: <FaLaptopCode className='text-6xl' />,
    title: 'Web Development',
    description: "I build fast, responsive, and scalable websites using modern technologies like React, Next.js, Node.js, and Tailwind CSS.",
  },
  {
    icon: <FaPaintBrush className='text-6xl' />,
    title: 'UI/UX Design',
    description: 'I design clean, intuitive, and conversion-focused interfaces that users love to interact with.',
  },
  {
    icon: <FaMobileAlt className='text-6xl' />,
    title: 'Mobile-First Design',
    description: 'Every project is fully responsive and delivers an exceptional experience across all devices.',
  },
  {
    icon: <FaSearch className='text-6xl' />,
    title: 'SEO Optimization',
    description: 'I optimize websites to rank higher on Google, driving more organic traffic and visibility.',
  },
  {
    icon: <FaServer className='text-6xl' />,
    title: 'Backend & APIs',
    description: 'I develop secure, scalable backends and APIs with real-time capabilities.',
  },
  {
    icon: <FaShoppingCart className='text-6xl' />,
    title: 'E-Commerce Solutions',
    description: 'Complete e-commerce platforms with seamless checkout, Paystack integration, and high conversion.',
  },
];

const Service = () => {
  return (
    <div>
     <div className="relative py-16 md:py-10  px-4 md:px-6 text-white overflow-hidden">
      {/* Background Glow */}
      <div className="absolute inset-0 bg-linear-to-b from-transparent via-green-950/30 to-transparent" />

      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-12 md:mb-16">
          <div className="inline-flex items-center gap-3 bg-[#001f0e]/80 px-5 py-2 rounded-full border border-green-500/20 mb-6">
            <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
            <span className="uppercase tracking-widest text-sm font-medium text-green-400">What i offer</span>
          </div>
          
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4">
            My <span className="text-green-400">Services</span>
          </h2>
          <p className="text-gray-400 max-w-md md:max-w-lg mx-auto text-base md:text-lg px-2">
            Turning ideas into powerful, beautiful digital experiences
          </p>
        </div>

        {/* Services Grid - Fully Responsive */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="group relative bg-[#0a1f18] border border-green-900/50 rounded-3xl p-6 md:p-8 
                         transition-all duration-500 hover:border-green-500/50 hover:-translate-y-2 
                         hover:shadow-2xl hover:shadow-green-500/10"
            >
              {/* Glowing Icon */}
              <div className="relative mb-6 md:mb-8 flex justify-center">
                <div className="absolute inset-0 bg-green-400/10 rounded-full blur-3xl group-hover:blur-2xl transition-all duration-500" />
                <div className="relative p-4 bg-[#001f0e] rounded-2xl border border-green-800 group-hover:border-green-400/60 transition-all">
                  <div className="text-green-400 transition-all duration-300 group-hover:scale-110 group-hover:rotate-6">
                    {service.icon}
                  </div>
                </div>
              </div>

              {/* Content */}
              <h3 className="text-xl md:text-2xl font-semibold mb-3 md:mb-4 text-center text-white group-hover:text-green-300 transition-colors">
                {service.title}
              </h3>
              
              <p className="text-gray-400 text-[15px] md:text-base leading-relaxed text-center px-2">
                {service.description}
              </p>

              {/* Accent Line */}
              <div className="h-0.5 w-12 bg-linear-to-r from-transparent via-yellow-400 to-transparent mx-auto mt-6 md:mt-8 group-hover:w-16 transition-all duration-300" />
            </div>
          ))}
        </div>
      </div>
     </div>
     {/* Call to Action */}
      <div className="text-center md:mt-16">
        <p className="text-gray-400 mb-4 text-sm md:text-base">
        Ready to start your project?
        </p>
  
        <a
        href="/contact"
        className="inline-block bg-green-500 hover:bg-green-400 active:bg-green-600 
               text-black font-semibold px-8 md:px-12 py-4 rounded-2xl 
               text-base md:text-lg transition-all duration-300 
               hover:scale-105 active:scale-95 shadow-lg shadow-green-500/30 
               cursor-pointer hover:shadow-xl"
        > Let's Build Something Amazing
        </a>
      </div>
    </div>
    
  );
};

export default Service;
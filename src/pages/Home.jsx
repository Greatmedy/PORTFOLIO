import React from 'react';
import { Typewriter } from 'react-simple-typewriter';
import { Link } from 'react-router-dom';
import mainImage from '../assets/image0.png';
import bgImage from '../assets/golden.png';

const Home = () => {
  return (
    <section className="min-h-screen relative flex items-center justify-center overflow-hidden pt-20 pb-16 px-4">
      {/* Background Glow */}
      <div className="absolute inset-0 bg-linear-to-br from-green-500/10 via-transparent to-green-500/5 pointer-events-none" />

      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-8 md:gap-12 lg:gap-16 items-center relative z-10">

        {/* Left Section - Content */}
        <div className="space-y-6 md:space-y-8 text-center md:text-left">
          <div className="inline-flex items-center gap-3 bg-[#001f0e] px-5 py-2 rounded-full border border-green-500/30 mb-4 md:mb-6">
            <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
            <span className="uppercase tracking-widest text-xs sm:text-sm font-medium text-green-400">Available for Work</span>
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-tight">
            Hello! I'm <span className="text-green-400">Jubril</span>
            <br />
            <span className="text-green-400">
              <Typewriter
                words={["Web Developer", "UI/UX Designer", "Full-Stack Engineer"]}
                loop={true}
                cursor
                cursorStyle='|'
                typeSpeed={80}
                deleteSpeed={50}
                delaySpeed={1500}
              />
            </span>
          </h1>

          <p className="text-gray-300 max-w-lg mx-auto md:mx-0 text-base sm:text-lg leading-relaxed">
            I craft visually stunning and high-performance websites that help businesses and individuals stand out in the digital world.
          </p>

          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center md:justify-start pt-2 md:pt-4">
            <Link
              to="/contact"
              className="bg-green-500 hover:bg-green-400 active:bg-green-600 text-black font-semibold px-6 sm:px-10 py-3 sm:py-4 rounded-2xl text-base sm:text-lg transition-all duration-300 hover:scale-105 active:scale-95 shadow-xl shadow-green-500/30 inline-block text-center"
            >
              Let's Work Together
            </Link>

            <a
              href="/src/assets/JubrilMomohCV.pdf"
              download="JubrilMomohCV.pdf"
              className="border border-green-500 hover:bg-green-500/10 text-white font-semibold px-6 sm:px-10 py-3 sm:py-4 rounded-2xl text-base sm:text-lg transition-all duration-300 hover:scale-105 active:scale-95 inline-flex items-center justify-center gap-2"
            >
              Download CV <span>↓</span>
            </a>
          </div>

          {/* Trust Indicators */}
          <div className="flex flex-wrap justify-center md:justify-start gap-4 sm:gap-8 pt-4 sm:pt-8 text-sm text-gray-400">
            <div>Based in Nigeria</div>
            <div>Fast Delivery</div>
            <a href='/portfolio'>View Portfolio</a>
          </div>
        </div>

        {/* Right Section - Image */}
        <div className="relative flex justify-center md:justify-end">
          <div className="absolute w-64 sm:w-80 md:w-105 h-64 sm:h-80 md:h-105 bg-green-400/10 rounded-full blur-3xl -z-10 top-12" />

          <img
            src={bgImage}
            alt=""
            className="absolute w-64 sm:w-80 md:w-95 lg:w-112.5 h-64 sm:h-80 md:h-95 lg:h-112.5 rounded-full object-cover opacity-20 top-8 md:top-12"
          />

          <div className="relative">
            <div className="absolute -inset-6 bg-linear-to-br from-green-400 to-green-600 rounded-full blur-2xl opacity-30" />
            <img
              src={mainImage}
              alt="Jubril Momoh"
              className="relative w-56 sm:w-72 md:w-96 lg:w-105 rounded-full border-4 border-green-500/30 shadow-2xl shadow-green-500/20 object-cover"
            />
          </div>
        </div>
      </div>

    </section>
  );
};

export default Home;
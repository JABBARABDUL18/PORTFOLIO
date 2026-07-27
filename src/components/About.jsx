import React from 'react';
import stackImage from '../assets/about/ChatGPT Image Jul 27, 2026, 04_28_36 PM.png';
import { aboutContent } from '../data/portfolioData';

// Tech stack SVG icons rendered inline for crisp rendering
const PythonIcon = () => (
  <div className="flex flex-col items-center gap-2">
    <svg className="w-16 h-16 md:w-20 md:h-20" viewBox="0 0 128 128">
      <linearGradient id="python-a" x1="13.4" y1="13.4" x2="82.4" y2="82.4" gradientUnits="userSpaceOnUse">
        <stop offset="0" stopColor="#387EB8"/>
        <stop offset="1" stopColor="#366994"/>
      </linearGradient>
      <linearGradient id="python-b" x1="45.5" y1="45.5" x2="114.5" y2="114.5" gradientUnits="userSpaceOnUse">
        <stop offset="0" stopColor="#FFE052"/>
        <stop offset="1" stopColor="#FFC32B"/>
      </linearGradient>
      <path fill="url(#python-a)" d="M63.3 3c-15.5 0-26.2.7-33 4.2C23.6 10.7 22 17.5 22 29.5V41h42v5.3H21.5C9.7 46.3 3 53.6 3 65.7c0 12.3 6.9 19.3 19 19.3h8.3v-12c0-13.7 11.8-25.5 25.5-25.5h25.4c1.2-1.7 1.8-4.1 1.8-7.2V29.5c0-12-1.6-18.8-8.3-22.3C68.2 3.7 57.5 3 63.3 3zM48 15.5a4.5 4.5 0 1 1 0 9 4.5 4.5 0 0 1 0-9z"/>
      <path fill="url(#python-b)" d="M64.7 125c15.5 0 26.2-.7 33-4.2 6.7-3.5 8.3-10.3 8.3-22.3V87H64v-5.3h42.5c11.8 0 18.5-7.3 18.5-19.4 0-12.3-6.9-19.3-19-19.3h-8.3v12c0 13.7-11.8 25.5-25.5 25.5H46.8c-1.2 1.7-1.8 4.1-1.8 7.2v11.8c0 12 1.6 18.8 8.3 22.3 6.5 3.5 17.2 4.2 11.4 4.2zm15.3-12.5a4.5 4.5 0 1 1 0-9 4.5 4.5 0 0 1 0 9z"/>
    </svg>
    <span className="text-xs font-bold text-white/70 uppercase tracking-wider">Python</span>
  </div>
);

const AiMlIcon = () => (
  <div className="flex flex-col items-center gap-2">
    <svg className="w-16 h-16 md:w-20 md:h-20" viewBox="0 0 24 24" fill="none" stroke="#60A5FA" strokeWidth="1.5">
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 2a10 10 0 100 20 10 10 0 000-20z" opacity="0.3" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v12M6 12h12M8 8l8 8M16 8l-8 8" />
      <circle cx="12" cy="12" r="3" fill="#60A5FA" />
      <circle cx="12" cy="6" r="1.5" fill="#93C5FD" />
      <circle cx="12" cy="18" r="1.5" fill="#93C5FD" />
      <circle cx="6" cy="12" r="1.5" fill="#93C5FD" />
      <circle cx="18" cy="12" r="1.5" fill="#93C5FD" />
    </svg>
    <span className="text-xs font-bold text-white/70 uppercase tracking-wider">AI / ML</span>
  </div>
);

const MernIcon = () => (
  <div className="flex flex-col items-center gap-2">
    <svg className="w-16 h-16 md:w-20 md:h-20" viewBox="0 0 128 128">
      {/* Central React Atom */}
      <g stroke="#00d8ff" strokeWidth="4.5" fill="none" transform="translate(10, 10)">
        <ellipse cx="54" cy="54" rx="16" ry="46" transform="rotate(30 54 54)" />
        <ellipse cx="54" cy="54" rx="16" ry="46" transform="rotate(90 54 54)" />
        <ellipse cx="54" cy="54" rx="16" ry="46" transform="rotate(150 54 54)" />
        <circle cx="54" cy="54" r="7" fill="#00d8ff" />
      </g>
      {/* MongoDB Leaf overlap overlay in bottom left */}
      <path fill="#439934" d="M36 84c-3-6-4-15 0-22 3 7 9 10 10 15 2 1.5 1 3-2 5l-8 2zm4-25c2 4 4 11 0 16-1-5-6-8-7-12-2-1-1-3 2-4l5 0z" opacity="0.9" />
      {/* Node.js Hexagon in top right */}
      <path fill="#339933" d="M98 32l-12-7-12 7v14l12 7 12-7V32zm-12 1.5l8 4.6v9.3l-8 4.6-8-4.6v-9.3l8-4.6z" opacity="0.9" />
    </svg>
    <span className="text-xs font-bold text-white/70 uppercase tracking-wider">MERN Stack</span>
  </div>
);

const About = () => {
  return (
    <section id="about" className="bg-[#ff2a2a] pt-20 pb-40 px-6 md:px-12 w-full relative overflow-hidden font-sans">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row gap-16 items-start">
        
        {/* Left Side: ID Badge and Skills */}
        <div className="flex flex-col items-center w-full md:w-[350px] shrink-0 mt-12 md:mt-0">
          
          <div data-aos="drop-bounce" className="relative flex justify-center w-full">
            {/* Lanyard string */}
            <div className="absolute -top-32 left-1/2 w-3 h-40 bg-black transform -translate-x-1/2 shadow-inner z-0"></div>
            {/* Lanyard clip */}
            <div className="absolute -top-6 left-1/2 w-6 h-12 bg-gray-300 rounded border border-gray-400 transform -translate-x-1/2 z-10 shadow-[0_2px_10px_rgba(0,0,0,0.3)]"></div>
            
            {/* Badge Card */}
            <div className="bg-gray-900 w-full max-w-[280px] rounded-2xl p-3 shadow-[0_20px_40px_rgba(0,0,0,0.4)] relative z-20 transform -rotate-3 hover:rotate-0 transition-transform duration-500">
              {/* Cutout Hole */}
              <div className="absolute -top-3 left-1/2 w-16 h-6 bg-gray-900 rounded-t-xl transform -translate-x-1/2 flex justify-center items-center">
                <div className="w-8 h-2 bg-black/30 rounded-full shadow-inner"></div>
              </div>
              {/* Image Container */}
              <div className="w-full aspect-[3/4] overflow-hidden rounded-xl bg-gray-800 border-2 border-transparent">
                <img 
                  src={stackImage} 
                  alt="Abdul Jabbar — AI/ML Engineer & Full Stack Developer" 
                  className="w-full h-full object-cover object-top"
                />
              </div>
            </div>
          </div>

        </div>

        {/* Right Side: Info Content */}
        <div data-aos="fade-left" data-aos-delay="200" className="flex-1 text-white mt-8 md:mt-0 relative z-20">
          
          <h2 className="text-4xl md:text-5xl font-black text-black mb-4">{aboutContent.heading}</h2>
          <p 
            className="text-lg font-bold mb-12 leading-relaxed max-w-3xl text-red-50"
            dangerouslySetInnerHTML={{ __html: aboutContent.bio }}
          />

          {/* Horizontal Skills Row */}
          <div className="flex items-center gap-10 mt-8">
            <div data-aos="zoom-in" data-aos-delay="300" className="hover:scale-110 transition-transform duration-300 cursor-pointer drop-shadow-2xl">
              <PythonIcon />
            </div>
            <div data-aos="zoom-in" data-aos-delay="450" className="hover:scale-110 transition-transform duration-300 cursor-pointer drop-shadow-2xl">
              <AiMlIcon />
            </div>
            <div data-aos="zoom-in" data-aos-delay="600" className="hover:scale-110 transition-transform duration-300 cursor-pointer drop-shadow-2xl">
              <MernIcon />
            </div>
          </div>

        </div>
      </div>

      {/* Torn paper divider at bottom */}
      <div className="absolute bottom-0 left-0 w-full pointer-events-none z-30 transform translate-y-1">
        <svg viewBox="0 0 1200 120" preserveAspectRatio="none" className="w-full h-12 md:h-20 fill-white">
          <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V120H0V95.8C59.71,118.08,130.83,119.62,189.5,99.8,242.79,81.82,282.88,63.6,321.39,56.44Z"></path>
        </svg>
      </div>

      {/* Decorative stars */}
      <div className="absolute top-10 right-10 md:right-20 text-black opacity-30 animate-pulse">
        <svg className="w-16 h-16" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0l2.5 8.5L23 12l-8.5 2.5L12 23l-2.5-8.5L1 12l8.5-2.5z"/></svg>
      </div>
      <div className="absolute bottom-32 left-4 md:left-20 text-black opacity-30 animate-pulse" style={{ animationDelay: '1s' }}>
        <svg className="w-20 h-20" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0l2.5 8.5L23 12l-8.5 2.5L12 23l-2.5-8.5L1 12l8.5-2.5z"/></svg>
      </div>
    </section>
  );
};

export default About;

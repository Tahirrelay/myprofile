'use client';

import React, { useState } from "react";
import Link from "next/link";
import { 
  FaUser, FaBriefcase, FaSmile, FaDownload, FaArrowRight, 
  FaCode, FaLightbulb, FaGraduationCap, FaLaptopCode, FaServer, 
  FaCube, FaCheckCircle, FaExternalLinkAlt, FaPhoneAlt, FaEnvelope, 
  FaLinkedin, FaPaperPlane 
} from "react-icons/fa";
import { SiReact, SiNodedotjs, SiJavascript, SiCplusplus, SiSqlite, SiThreedotjs } from "react-icons/si";

export default function Home() {
  const [submitted, setSubmitted] = useState(false);
  const [mousePosition, setMousePosition] = useState({ x: -100, y: -100 });

  const handleWindowMouseMove = (e: React.MouseEvent) => {
    setMousePosition({ x: e.clientX, y: e.clientY });
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    e.currentTarget.style.setProperty("--mouse-x", `${x}px`);
    e.currentTarget.style.setProperty("--mouse-y", `${y}px`);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div 
      onMouseMove={handleWindowMouseMove}
      className="bg-[#f0f5fc] text-gray-800 min-h-screen font-sans selection:bg-blue-600 selection:text-white relative overflow-hidden"
    >
      
      {/* Cursor-following TH Watermark (T: Black, H: Blue) */}
      <div 
        className="fixed pointer-events-none z-50 font-black text-7xl md:text-9xl tracking-tighter transition-transform duration-75 ease-out select-none flex"
        style={{
          transform: `translate(${mousePosition.x + 20}px, ${mousePosition.y + 20}px)`,
        }}
      >
        <span className="text-black/15">T</span>
        <span className="text-blue-600/20">H</span>
      </div>

      <style jsx global>{`
        html {
          scroll-behavior: smooth;
        }
        
        /* Torch / Spotlight Card Effect */
        .torch-card {
          position: relative;
          overflow: hidden;
          isolation: isolate;
        }

        .torch-card::before {
          content: "";
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background: radial-gradient(
            300px circle at var(--mouse-x, 50%) var(--mouse-y, 50%),
            rgba(249, 115, 22, 0.65), 
            rgba(234, 88, 12, 0.2) 40%,
            transparent 70%
          );
          opacity: 0;
          transition: opacity 0.2s ease-in-out;
          pointer-events: none;
          z-index: 10;
        }

        .torch-card:hover::before {
          opacity: 1;
        }
      `}</style>

      {/* Main Wrapper */}
      <div className="max-w-7xl mx-auto px-6 py-6 relative z-10">
        
       {/* Navbar */}
        <header className="flex justify-between items-center py-4 mb-10 sticky top-4 z-50 bg-[#f0f5fc]/80 backdrop-blur-md px-4 rounded-2xl border border-blue-100 shadow-sm">
          <a href="#" className="flex items-center gap-2 text-blue-600 font-bold text-xl tracking-wider">
            <div className="bg-gradient-to-b from-white to-blue-50 border border-blue-200 px-3 py-1.5 rounded-xl text-blue-600 shadow-sm">TH</div>
            <span>Tahir Hussain</span>
          </a>
          
          <nav className="hidden md:flex gap-3">
            <a href="#" onMouseMove={handleMouseMove} className="torch-card relative px-4 py-2 rounded-xl font-medium text-xs text-white bg-gradient-to-b from-blue-500 to-blue-700 shadow-sm">Home</a>
            <a href="#about" onMouseMove={handleMouseMove} className="torch-card relative px-4 py-2 rounded-xl font-medium text-xs text-gray-600 bg-white border border-gray-200">About</a>
            <a href="#services" onMouseMove={handleMouseMove} className="torch-card relative px-4 py-2 rounded-xl font-medium text-xs text-gray-600 bg-white border border-gray-200">Services</a>
            <a href="#portfolio" onMouseMove={handleMouseMove} className="torch-card relative px-4 py-2 rounded-xl font-medium text-xs text-gray-600 bg-white border border-gray-200">Portfolio</a>
            <a href="#contact" onMouseMove={handleMouseMove} className="torch-card relative px-4 py-2 rounded-xl font-medium text-xs text-gray-600 bg-white border border-gray-200">Contact</a>
          </nav>

          <a href="#contact" onMouseMove={handleMouseMove} className="torch-card relative px-5 py-2 rounded-xl font-medium text-xs text-white bg-gradient-to-b from-blue-600 to-blue-800 shadow-md flex items-center gap-2">
            <span>Hire Me</span> <FaArrowRight size={10} />
          </a>
        </header>

        {/* 1. HERO SECTION */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center pt-4 mb-20">
          <div className="lg:col-span-6 z-10">
            <div className="inline-flex items-center gap-2 bg-blue-100 border border-blue-200 text-blue-700 px-4 py-1.5 rounded-full text-xs font-semibold mb-4 shadow-sm">
              <span>👋</span> Hi, I am
            </div>
            <h1 className="text-4xl md:text-6xl font-black text-gray-900 mb-2 tracking-tight">
              Tahir Hussain
            </h1>
            <h2 className="text-2xl md:text-3xl font-bold text-blue-600 mb-4">
              Full Stack Developer
            </h2>
            <p className="text-gray-600 text-sm md:text-base mb-8 max-w-lg leading-relaxed">
              I build modern web applications with clean code, creative solutions and a passion for technology. Turning ideas into powerful digital experiences.
            </p>

            <div className="flex flex-wrap gap-4 mb-10">
              <a href="#contact" onMouseMove={handleMouseMove} className="torch-card relative px-8 py-3.5 rounded-2xl font-medium text-sm text-white bg-gradient-to-b from-blue-500 to-blue-700 shadow-[0_6px_20px_rgba(37,99,235,0.3)] border-t border-blue-400 flex items-center gap-2">
                <span>Hire Me</span> <FaArrowRight size={12} />
              </a>
             <a 
              href="/Tahir cv.pdf" 
              download="Tahir_Hussain_CV.pdf"
              onMouseMove={handleMouseMove} 
              className="torch-card relative px-8 py-3.5 rounded-2xl font-medium text-sm text-gray-700 bg-gradient-to-b from-white to-gray-100 shadow-[0_6px_20px_rgba(0,0,0,0.05)] border border-gray-200 flex items-center gap-2"
            >
              <FaDownload size={13} className="text-blue-600" /> 
              <span>Download CV</span>
            </a>
            </div>

            {/* Tech Stack Icons */}
            <div className="grid grid-cols-6 gap-3 max-w-md pt-2">
              <div onMouseMove={handleMouseMove} className="torch-card flex flex-col items-center justify-center p-2.5 bg-white rounded-2xl shadow-sm border border-blue-50">
                <SiReact className="text-cyan-500 text-xl mb-1" />
                <span className="text-[10px] text-gray-500 font-medium">React</span>
              </div>
              <div onMouseMove={handleMouseMove} className="torch-card flex flex-col items-center justify-center p-2.5 bg-white rounded-2xl shadow-sm border border-blue-50">
                <SiNodedotjs className="text-green-600 text-xl mb-1" />
                <span className="text-[10px] text-gray-500 font-medium">Node.js</span>
              </div>
              <div onMouseMove={handleMouseMove} className="torch-card flex flex-col items-center justify-center p-2.5 bg-white rounded-2xl shadow-sm border border-blue-50">
                <SiJavascript className="text-yellow-500 text-xl mb-1" />
                <span className="text-[10px] text-gray-500 font-medium">JS</span>
              </div>
              <div onMouseMove={handleMouseMove} className="torch-card flex flex-col items-center justify-center p-2.5 bg-white rounded-2xl shadow-sm border border-blue-50">
                <SiCplusplus className="text-blue-600 text-xl mb-1" />
                <span className="text-[10px] text-gray-500 font-medium">C++</span>
              </div>
              <div onMouseMove={handleMouseMove} className="torch-card flex flex-col items-center justify-center p-2.5 bg-white rounded-2xl shadow-sm border border-blue-50">
                <SiSqlite className="text-blue-500 text-xl mb-1" />
                <span className="text-[10px] text-gray-500 font-medium">SQL</span>
              </div>
              <div onMouseMove={handleMouseMove} className="torch-card flex flex-col items-center justify-center p-2.5 bg-white rounded-2xl shadow-sm border border-blue-50">
                <SiThreedotjs className="text-gray-800 text-xl mb-1" />
                <span className="text-[10px] text-gray-500 font-medium">3D</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 flex justify-center lg:justify-end relative">
            <div onMouseMove={handleMouseMove} className="torch-card relative w-full max-w-[560px] h-[480px] md:h-[540px] flex items-center justify-center bg-white border border-blue-100 rounded-3xl p-2 shadow-xl overflow-hidden">
              <img 
                src="/profile.png" 
                alt="Tahir Hussain" 
                className="absolute inset-0 w-full h-full object-cover rounded-2xl"
              />
              <div className="absolute top-4 right-4 z-30 bg-white/90 backdrop-blur-md px-4 py-2 rounded-2xl shadow-lg border border-blue-100 rotate-3 text-xs font-bold text-gray-800">
                Let's Build <span className="text-blue-600">Something Great</span> ✨
              </div>
            </div>
          </div>
        </section>

        {/* Stats Bar */}
        <section onMouseMove={handleMouseMove} className="torch-card bg-white rounded-3xl p-6 mb-20 shadow-xl border border-blue-100 grid grid-cols-1 md:grid-cols-4 gap-6 items-center">
          <div className="flex items-center gap-4 px-4">
            <div className="w-12 h-12 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center text-xl border border-blue-100"><FaUser /></div>
            <div><h3 className="text-2xl font-bold text-gray-900">5+</h3><p className="text-xs text-gray-500">Years of Experience</p></div>
          </div>
          <div className="flex items-center gap-4 px-4 border-l border-gray-100">
            <div className="w-12 h-12 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center text-xl border border-blue-100"><FaBriefcase /></div>
            <div><h3 className="text-2xl font-bold text-gray-900">20+</h3><p className="text-xs text-gray-500">Projects Completed</p></div>
          </div>
          <div className="flex items-center gap-4 px-4 border-l border-gray-100">
            <div className="w-12 h-12 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center text-xl border border-blue-100"><FaSmile /></div>
            <div><h3 className="text-2xl font-bold text-gray-900">80+</h3><p className="text-xs text-gray-500">Happy Clients</p></div>
          </div>
          <div className="flex justify-center">
            <a href="#contact" onMouseMove={handleMouseMove} className="torch-card w-full text-center py-3 px-6 rounded-2xl font-medium text-sm text-white bg-gradient-to-b from-blue-500 to-blue-700 shadow-md border-t border-blue-400">Get in Touch</a>
          </div>
        </section>

        {/* 2. ABOUT SECTION */}
        <div id="about" className="pt-10 mb-20">
          <div className="text-center py-8 mb-6">
            <div className="inline-flex items-center gap-2 bg-blue-100 border border-blue-200 text-blue-700 px-4 py-1.5 rounded-full text-xs font-semibold mb-3 shadow-sm">
              <FaUser size={12} /> Discover Me
            </div>
            <h2 className="text-3xl md:text-4xl font-black text-gray-900 tracking-tight">About Me</h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div onMouseMove={handleMouseMove} className="torch-card lg:col-span-5 bg-white rounded-3xl p-6 shadow-xl border border-blue-100 flex items-center gap-6">
              <img src="/profile.png" alt="Tahir Hussain" className="w-28 h-28 object-cover rounded-2xl border border-blue-100"/>
              <div>
                <h3 className="text-xl font-bold text-gray-900">Tahir Hussain</h3>
                <p className="text-xs text-blue-600 font-semibold mt-1">Full Stack & 3D Web Dev</p>
              </div>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 md:grid-cols-3 gap-4">
              <div onMouseMove={handleMouseMove} className="torch-card bg-white p-6 rounded-3xl shadow-sm border border-gray-100 flex flex-col justify-between">
                <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center mb-4 border border-blue-100"><FaCode size={18} /></div>
                <div><h4 className="font-bold text-gray-900 text-sm mb-1">Clean Code</h4><p className="text-xs text-gray-500">Writing maintainable and efficient code.</p></div>
              </div>
              <div onMouseMove={handleMouseMove} className="torch-card bg-white p-6 rounded-3xl shadow-sm border border-gray-100 flex flex-col justify-between">
                <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center mb-4 border border-blue-100"><FaLightbulb size={18} /></div>
                <div><h4 className="font-bold text-gray-900 text-sm mb-1">Creative UI</h4><p className="text-xs text-gray-500">Turning abstract ideas into digital reality.</p></div>
              </div>
              <div onMouseMove={handleMouseMove} className="torch-card bg-white p-6 rounded-3xl shadow-sm border border-gray-100 flex flex-col justify-between">
                <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center mb-4 border border-blue-100"><FaGraduationCap size={18} /></div>
                <div><h4 className="font-bold text-gray-900 text-sm mb-1">Fast Learner</h4><p className="text-xs text-gray-500">Always exploring new modern frameworks.</p></div>
              </div>
            </div>
          </div>

          <div onMouseMove={handleMouseMove} className="torch-card bg-white rounded-3xl p-8 mt-6 shadow-xl border border-blue-100">
            <p className="text-gray-600 text-sm md:text-base leading-relaxed">
              I'm Tahir Hussain, a passionate Full Stack Developer with a strong foundation in web technologies and a keen interest in building scalable and user-friendly applications. I enjoy solving real-world problems and continuously improving my skills in modern technologies like React, Next.js, and Three.js.
            </p>
          </div>
        </div>

        {/* 3. SERVICES SECTION */}
        <div id="services" className="pt-10 mb-20">
          <div className="text-center py-8 mb-6">
            <div className="inline-flex items-center gap-2 bg-blue-100 border border-blue-200 text-blue-700 px-4 py-1.5 rounded-full text-xs font-semibold mb-3 shadow-sm">
              <FaLaptopCode size={12} /> What I Offer
            </div>
            <h2 className="text-3xl md:text-4xl font-black text-gray-900 tracking-tight">My Services</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div onMouseMove={handleMouseMove} className="torch-card bg-white rounded-3xl p-8 shadow-xl border border-blue-100 flex flex-col justify-between">
              <div>
                <div className="w-14 h-14 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center text-2xl border border-blue-100 mb-6 shadow-sm"><FaCode /></div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">Full Stack Web Dev</h3>
                <p className="text-gray-600 text-xs md:text-sm leading-relaxed mb-6">Building end-to-end modern web apps using React.js, Next.js, and Node.js with secure database architecture.</p>
              </div>
              <ul className="space-y-2.5 pt-4 border-t border-gray-100 text-xs text-gray-600 font-medium">
                <li className="flex items-center gap-2"><FaCheckCircle className="text-blue-600" /> Custom UI/UX Design</li>
                <li className="flex items-center gap-2"><FaCheckCircle className="text-blue-600" /> RESTful APIs & Backend</li>
              </ul>
            </div>

            <div onMouseMove={handleMouseMove} className="torch-card bg-white rounded-3xl p-8 shadow-xl border border-blue-100 flex flex-col justify-between">
              <div>
                <div className="w-14 h-14 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center text-2xl border border-blue-100 mb-6 shadow-sm"><FaCube /></div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">3D Web Experiences</h3>
                <p className="text-gray-600 text-xs md:text-sm leading-relaxed mb-6">Transforming standard web pages into immersive platforms by integrating Three.js, React Three Fiber, and WebGL.</p>
              </div>
              <ul className="space-y-2.5 pt-4 border-t border-gray-100 text-xs text-gray-600 font-medium">
                <li className="flex items-center gap-2"><FaCheckCircle className="text-blue-600" /> 3D Product Viewers</li>
                <li className="flex items-center gap-2"><FaCheckCircle className="text-blue-600" /> Custom Simulations</li>
              </ul>
            </div>

            <div onMouseMove={handleMouseMove} className="torch-card bg-white rounded-3xl p-8 shadow-xl border border-blue-100 flex flex-col justify-between">
              <div>
                <div className="w-14 h-14 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center text-2xl border border-blue-100 mb-6 shadow-sm"><FaServer /></div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">Backend Architecture</h3>
                <p className="text-gray-600 text-xs md:text-sm leading-relaxed mb-6">Designing robust server-side infrastructures, secure authentication, and handling high-performance queries.</p>
              </div>
              <ul className="space-y-2.5 pt-4 border-t border-gray-100 text-xs text-gray-600 font-medium">
                <li className="flex items-center gap-2"><FaCheckCircle className="text-blue-600" /> Express & Node.js</li>
                <li className="flex items-center gap-2"><FaCheckCircle className="text-blue-600" /> Secure Databases</li>
              </ul>
            </div>
          </div>
        </div>

        {/* 4. PORTFOLIO SECTION */}
        <div id="portfolio" className="pt-10 mb-20">
          <div className="text-center py-8 mb-6">
            <div className="inline-flex items-center gap-2 bg-blue-100 border border-blue-200 text-blue-700 px-4 py-1.5 rounded-full text-xs font-semibold mb-3 shadow-sm">
              <FaBriefcase size={12} /> My Recent Work
            </div>
            <h2 className="text-3xl md:text-4xl font-black text-gray-900 tracking-tight">Featured Projects</h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            {/* Project 1 */}
            <div onMouseMove={handleMouseMove} className="torch-card bg-white rounded-3xl p-6 shadow-xl border border-blue-100 flex flex-col justify-between">
              <div>
                <div className="h-48 rounded-2xl overflow-hidden mb-6 border border-gray-100 relative group">
                  <img src="/aexus.jfif" alt="Aexus Studios" className="w-full h-full object-cover group-hover:scale-105 transition duration-300"/>
                </div>
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-[10px] font-semibold bg-blue-50 text-blue-600 px-2.5 py-1 rounded-md border border-blue-100">Next.js</span>
                  <span className="text-[10px] font-semibold bg-blue-50 text-blue-600 px-2.5 py-1 rounded-md border border-blue-100">Tailwind</span>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">Aexus Studios</h3>
                <p className="text-gray-600 text-xs md:text-sm leading-relaxed mb-6">An immersive web platform for 3D architectural rendering and design visualization agency.</p>
              </div>
              <div className="pt-4 border-t border-gray-100 flex items-center justify-between">
                <span className="text-xs text-gray-400 font-medium">Production</span>
                <a href="https://aexus-studio.vercel.app/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-600 hover:text-blue-800 bg-blue-50 px-4 py-2 rounded-xl border border-blue-100 transition">
                  <span>Live Demo</span> <FaExternalLinkAlt size={10} />
                </a>
              </div>
            </div>

            {/* Project 2 */}
            <div onMouseMove={handleMouseMove} className="torch-card bg-white rounded-3xl p-6 shadow-xl border border-blue-100 flex flex-col justify-between">
              <div>
                <div className="h-48 rounded-2xl overflow-hidden mb-6 border border-gray-100 relative group">
                  <img src="/configurator.jfif" alt="Leather 3D Configurator" className="w-full h-full object-cover group-hover:scale-105 transition duration-300"/>
                </div>
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-[10px] font-semibold bg-blue-50 text-blue-600 px-2.5 py-1 rounded-md border border-blue-100">Three.js / WebGL</span>
                  <span className="text-[10px] font-semibold bg-blue-50 text-blue-600 px-2.5 py-1 rounded-md border border-blue-100">React</span>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">Leather 3D Configurator</h3>
                <p className="text-gray-600 text-xs md:text-sm leading-relaxed mb-6">An interactive WebGL 3D customizer allowing users to modify shearling jacket colors and check sizes.</p>
              </div>
              <div className="pt-4 border-t border-gray-100 flex items-center justify-between">
                <span className="text-xs text-gray-400 font-medium">Interactive 3D</span>
                <a href="https://leather-configurator.vercel.app/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-600 hover:text-blue-800 bg-blue-50 px-4 py-2 rounded-xl border border-blue-100 transition">
                  <span>Live Demo</span> <FaExternalLinkAlt size={10} />
                </a>
              </div>
            </div>

            {/* Project 3 */}
            <div onMouseMove={handleMouseMove} className="torch-card bg-white rounded-3xl p-6 shadow-xl border border-blue-100 flex flex-col justify-between">
              <div>
                <div className="h-48 rounded-2xl overflow-hidden mb-6 border border-gray-100 relative group">
                  <img src="/cafe.jfif" alt="Mexican Street Tacos" className="w-full h-full object-cover group-hover:scale-105 transition duration-300"/>
                </div>
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-[10px] font-semibold bg-blue-50 text-blue-600 px-2.5 py-1 rounded-md border border-blue-100">Frontend UI</span>
                  <span className="text-[10px] font-semibold bg-blue-50 text-blue-600 px-2.5 py-1 rounded-md border border-blue-100">Tailwind</span>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">Mexican Street Tacos</h3>
                <p className="text-gray-600 text-xs md:text-sm leading-relaxed mb-6">A vibrant restaurant and cafe platform featuring dynamic menus and franchise information.</p>
              </div>
              <div className="pt-4 border-t border-gray-100 flex items-center justify-between">
                <span className="text-xs text-gray-400 font-medium">Web App</span>
                <a href="https://cafe-website-ochre-ten.vercel.app/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-600 hover:text-blue-800 bg-blue-50 px-4 py-2 rounded-xl border border-blue-100 transition">
                  <span>Live Demo</span> <FaExternalLinkAlt size={10} />
                </a>
              </div>
            </div>

            {/* Project 4: Fork & Flame */}
            <div onMouseMove={handleMouseMove} className="torch-card bg-white rounded-3xl p-6 shadow-xl border border-blue-100 flex flex-col justify-between">
              <div>
                <div className="h-48 rounded-2xl overflow-hidden mb-6 border border-gray-100 bg-gradient-to-br from-orange-50 via-white to-rose-100 flex items-center justify-center">
                  <div className="text-center">
                    <div className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-2xl bg-orange-600 text-white shadow-lg">
                      <FaBriefcase size={24} />
                    </div>
                    <h4 className="font-bold text-gray-800">Fork &amp; Flame</h4>
                    <p className="mt-1 text-[10px] font-medium text-gray-500">Restaurant Website</p>
                  </div>
                </div>
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-[10px] font-semibold bg-blue-50 text-blue-600 px-2.5 py-1 rounded-md border border-blue-100">React</span>
                  <span className="text-[10px] font-semibold bg-blue-50 text-blue-600 px-2.5 py-1 rounded-md border border-blue-100">Restaurant Website</span>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">Fork &amp; Flame</h3>
                <p className="text-gray-600 text-xs md:text-sm leading-relaxed mb-6">
                  A React-based restaurant website showcasing the Fork &amp; Flame brand and its online presence.
                </p>
              </div>
              <div className="pt-4 border-t border-gray-100 flex items-center justify-between">
                <span className="text-xs text-gray-400 font-medium">Web Application</span>
                <a href="https://react-project-website-cafe.vercel.app/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-600 hover:text-blue-800 bg-blue-50 px-4 py-2 rounded-xl border border-blue-100 transition">
                  <span>Live Demo</span> <FaExternalLinkAlt size={10} />
                </a>
              </div>
            </div>

            {/* Project 5: Mulberry */}
            <div onMouseMove={handleMouseMove} className="torch-card bg-white rounded-3xl p-6 shadow-xl border border-blue-100 flex flex-col justify-between">
              <div>
                <div className="h-48 rounded-2xl overflow-hidden mb-6 border border-gray-100 bg-gradient-to-br from-emerald-50 via-white to-lime-100 flex items-center justify-center">
                  <div className="text-center">
                    <div className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-600 text-white shadow-lg">
                      <FaCube size={24} />
                    </div>
                    <h4 className="font-bold text-gray-800">Mulberry</h4>
                    <p className="mt-1 text-[10px] font-medium text-gray-500">Modern Web Platform</p>
                  </div>
                </div>
                <div className="flex flex-wrap items-center gap-2 mb-2">
                  <span className="text-[10px] font-semibold bg-blue-50 text-blue-600 px-2.5 py-1 rounded-md border border-blue-100">React</span>
                  <span className="text-[10px] font-semibold bg-blue-50 text-blue-600 px-2.5 py-1 rounded-md border border-blue-100">Responsive UI</span>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">Mulberry</h3>
                <p className="text-gray-600 text-xs md:text-sm leading-relaxed mb-6">
                  A polished, responsive web experience featuring a modern interface and streamlined user interactions.
                </p>
              </div>
              <div className="pt-4 border-t border-gray-100 flex items-center justify-between">
                <span className="text-xs text-gray-400 font-medium">Web Application</span>
                <a href="https://mulberry-gules.vercel.app/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-600 hover:text-blue-800 bg-blue-50 px-4 py-2 rounded-xl border border-blue-100 transition">
                  <span>Live Demo</span> <FaExternalLinkAlt size={10} />
                </a>
              </div>
            </div>

            {/* Project 6: Office CRM */}
            <div onMouseMove={handleMouseMove} className="torch-card bg-white rounded-3xl p-6 shadow-xl border border-blue-100 flex flex-col justify-between">
              <div>
                <div className="h-48 rounded-2xl overflow-hidden mb-6 border border-gray-100 bg-gradient-to-br from-blue-50 via-white to-indigo-100 flex items-center justify-center">
                  <div className="text-center">
                    <div className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-600 text-white shadow-lg">
                      <FaBriefcase size={24} />
                    </div>
                    <h4 className="font-bold text-gray-800">Office CRM</h4>
                    <p className="mt-1 text-[10px] font-medium text-gray-500">Tasks / Projects / Employees</p>
                  </div>
                </div>
                <div className="flex flex-wrap items-center gap-2 mb-2">
                  <span className="text-[10px] font-semibold bg-blue-50 text-blue-600 px-2.5 py-1 rounded-md border border-blue-100">Task Management</span>
                  <span className="text-[10px] font-semibold bg-blue-50 text-blue-600 px-2.5 py-1 rounded-md border border-blue-100">Employee Records</span>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">Office CRM</h3>
                <p className="text-gray-600 text-xs md:text-sm leading-relaxed mb-6">
                  An office CRM for assigning tasks to employees, tracking project details, and managing employee records.
                </p>
              </div>
              <div className="pt-4 border-t border-gray-100 flex items-center justify-between">
                <span className="text-xs text-gray-400 font-medium">Business CRM</span>
                <a href="https://office-crm-first1.vercel.app/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-600 hover:text-blue-800 bg-blue-50 px-4 py-2 rounded-xl border border-blue-100 transition">
                  <span>Live Demo</span> <FaExternalLinkAlt size={10} />
                </a>
              </div>
            </div>

            {/* Project 6: Ludo Royal */}
            <div onMouseMove={handleMouseMove} className="torch-card bg-white rounded-3xl p-6 shadow-xl border border-blue-100 flex flex-col justify-between">
              <div>
                <div className="h-48 rounded-2xl overflow-hidden mb-6 border border-gray-100 bg-gradient-to-br from-purple-50 via-white to-amber-100 flex items-center justify-center">
                  <div className="text-center">
                    <div className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-2xl bg-purple-600 text-white shadow-lg">
                      <FaCube size={24} />
                    </div>
                    <h4 className="font-bold text-gray-800">Ludo Royal</h4>
                    <p className="mt-1 text-[10px] font-medium text-gray-500">Classic Board Game</p>
                  </div>
                </div>
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-[10px] font-semibold bg-blue-50 text-blue-600 px-2.5 py-1 rounded-md border border-blue-100">React</span>
                  <span className="text-[10px] font-semibold bg-blue-50 text-blue-600 px-2.5 py-1 rounded-md border border-blue-100">Ludo Game</span>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">Ludo Royal</h3>
                <p className="text-gray-600 text-xs md:text-sm leading-relaxed mb-6">
                  A digital Ludo game experience built around the classic board game.
                </p>
              </div>
              <div className="pt-4 border-t border-gray-100 flex items-center justify-between">
                <span className="text-xs text-gray-400 font-medium">Web Game</span>
                <a href="https://ludo-royal.vercel.app/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-600 hover:text-blue-800 bg-blue-50 px-4 py-2 rounded-xl border border-blue-100 transition">
                  <span>Live Demo</span> <FaExternalLinkAlt size={10} />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* 5. CONTACT SECTION */}
        <div id="contact" className="pt-10 mb-10">
          <div className="text-center py-8 mb-6">
            <div className="inline-flex items-center gap-2 bg-blue-100 border border-blue-200 text-blue-700 px-4 py-1.5 rounded-full text-xs font-semibold mb-3 shadow-sm">
              <FaEnvelope size={12} /> Get in Touch
            </div>
            <h2 className="text-3xl md:text-4xl font-black text-gray-900 tracking-tight">Let's Start a Conversation</h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-5 space-y-4">
              <div onMouseMove={handleMouseMove} className="torch-card bg-white p-6 rounded-3xl shadow-xl border border-blue-100 flex items-center gap-5">
                <div className="w-12 h-12 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center text-lg border border-blue-100 shrink-0"><FaPhoneAlt /></div>
                <div><h4 className="text-xs text-gray-400 font-semibold uppercase mb-1">Phone Number</h4><a href="tel:03112208853" className="text-gray-900 font-bold text-sm hover:text-blue-600">0311 2208853</a></div>
              </div>

              <div onMouseMove={handleMouseMove} className="torch-card bg-white p-6 rounded-3xl shadow-xl border border-blue-100 flex items-center gap-5">
                <div className="w-12 h-12 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center text-lg border border-blue-100 shrink-0"><FaEnvelope /></div>
                <div><h4 className="text-xs text-gray-400 font-semibold uppercase mb-1">Email Address</h4><a href="mailto:tahiralone2233@gmail.com" className="text-gray-900 font-bold text-xs hover:text-blue-600 break-all">tahiralone2233@gmail.com</a></div>
              </div>

              <div onMouseMove={handleMouseMove} className="torch-card bg-white p-6 rounded-3xl shadow-xl border border-blue-100 flex items-center gap-5">
                <div className="w-12 h-12 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center text-lg border border-blue-100 shrink-0"><FaLinkedin /></div>
                <div><h4 className="text-xs text-gray-400 font-semibold uppercase mb-1">LinkedIn Profile</h4><a href="https://www.linkedin.com/in/tahir-hussain-8747233b2/" target="_blank" rel="noopener noreferrer" className="text-blue-600 font-bold text-xs hover:underline">View Profile ↗</a></div>
              </div>

              <div onMouseMove={handleMouseMove} className="torch-card bg-white p-6 rounded-3xl shadow-xl border border-blue-100 flex items-center gap-5">
                <div className="w-12 h-12 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center text-lg border border-blue-100 shrink-0"><FaBriefcase /></div>
                <div><h4 className="text-xs text-gray-400 font-semibold uppercase mb-1">Upwork Freelance</h4><a href="https://www.upwork.com/freelancers/~01553e3a7d41723ffb?mp_source=share" target="_blank" rel="noopener noreferrer" className="text-blue-600 font-bold text-xs hover:underline">Hire on Upwork ↗</a></div>
              </div>
            </div>

            <div onMouseMove={handleMouseMove} className="torch-card lg:col-span-7 bg-white p-8 md:p-10 rounded-3xl shadow-xl border border-blue-100 flex flex-col justify-center">
              {submitted ? (
                <div className="text-center py-12">
                  <div className="w-16 h-16 bg-green-50 text-green-600 rounded-full flex items-center justify-center mx-auto mb-4 text-2xl border border-green-100"><FaCheckCircle /></div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">Message Sent!</h3>
                  <p className="text-gray-600 text-sm max-w-sm mx-auto mb-6">Thank you for reaching out. I will get back to you as soon as possible.</p>
                  <button onClick={() => setSubmitted(false)} className="px-6 py-2.5 rounded-xl font-medium text-xs text-white bg-blue-600 hover:bg-blue-700 transition">Send Another</button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">Send a Message</h3>
                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1.5">Your Name</label>
                    <input type="text" required placeholder="John Doe" className="w-full px-4 py-3 rounded-2xl bg-[#f0f5fc]/50 border border-gray-200 text-sm focus:outline-none focus:border-blue-500 transition"/>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1.5">Your Email</label>
                    <input type="email" required placeholder="john@example.com" className="w-full px-4 py-3 rounded-2xl bg-[#f0f5fc]/50 border border-gray-200 text-sm focus:outline-none focus:border-blue-500 transition"/>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1.5">Message</label>
                    <textarea rows={4} required placeholder="Tell me about your project..." className="w-full px-4 py-3 rounded-2xl bg-[#f0f5fc]/50 border border-gray-200 text-sm focus:outline-none focus:border-blue-500 transition resize-none"></textarea>
                  </div>
                  <button type="submit" onMouseMove={handleMouseMove} className="torch-card w-full py-3.5 rounded-2xl font-semibold text-sm text-white bg-gradient-to-b from-blue-500 to-blue-700 shadow-md border-t border-blue-400 flex items-center justify-center gap-2 transition">
                    <span>Send Message</span> <FaPaperPlane size={12} />
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
'use client';

import React from "react";
import Link from "next/link";
import { FaUser, FaGraduationCap, FaBriefcase, FaCode, FaArrowRight, FaDownload, FaLightbulb } from "react-icons/fa";
import { SiReact, SiNodedotjs, SiJavascript, SiCplusplus, SiSqlite, SiThreedotjs, SiNextdotjs } from "react-icons/si";

export default function AboutPage() {
  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    e.currentTarget.style.setProperty("--mouse-x", `${x}px`);
    e.currentTarget.style.setProperty("--mouse-y", `${y}px`);
  };

  return (
    <div className="bg-[#f0f5fc] text-gray-800 min-h-screen font-sans selection:bg-blue-600 selection:text-white">
      
      {/* Custom Torch Spotlight CSS */}
      <style jsx global>{`
        .torch-card {
          position: relative;
          overflow: hidden;
        }
        .torch-card::before {
          content: "";
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background: radial-gradient(
            400px circle at var(--mouse-x) var(--mouse-y),
            rgba(37, 99, 235, 0.22),
            transparent 70%
          );
          opacity: 0;
          transition: opacity 0.3s ease;
          pointer-events: none;
          z-index: 20;
        }
        .torch-card:hover::before {
          opacity: 1;
        }
      `}</style>

      {/* Main Wrapper */}
      <div className="max-w-7xl mx-auto px-6 py-6">
        
        {/* Navbar */}
        <header className="flex justify-between items-center py-4 mb-10">
          <Link href="/" className="flex items-center gap-2 text-blue-600 font-bold text-xl tracking-wider">
            <div className="bg-gradient-to-b from-white to-blue-50 border border-blue-200 px-3 py-1.5 rounded-xl text-blue-600 shadow-sm">TH</div>
            <span>Tahir Hussain</span>
          </Link>
          
          <nav className="hidden md:flex gap-3">
            <Link href="/" onMouseMove={handleMouseMove} className="torch-card relative px-5 py-2.5 rounded-xl font-medium text-xs text-gray-600 bg-gradient-to-b from-white to-gray-100 shadow-[0_4px_10px_rgba(0,0,0,0.05)] border border-gray-200">Home</Link>
            <Link href="/about" onMouseMove={handleMouseMove} className="torch-card relative px-5 py-2.5 rounded-xl font-medium text-xs text-white bg-gradient-to-b from-blue-500 to-blue-700 shadow-[0_4px_10px_rgba(37,99,235,0.3)] border-t border-blue-400">About</Link>
            <Link href="/services" onMouseMove={handleMouseMove} className="torch-card relative px-5 py-2.5 rounded-xl font-medium text-xs text-gray-600 bg-gradient-to-b from-white to-gray-100 shadow-[0_4px_10px_rgba(0,0,0,0.05)] border border-gray-200">Services</Link>
            <Link href="/portfolio" onMouseMove={handleMouseMove} className="torch-card relative px-5 py-2.5 rounded-xl font-medium text-xs text-gray-600 bg-gradient-to-b from-white to-gray-100 shadow-[0_4px_10px_rgba(0,0,0,0.05)] border border-gray-200">Portfolio</Link>
            <Link href="/contact" onMouseMove={handleMouseMove} className="torch-card relative px-5 py-2.5 rounded-xl font-medium text-xs text-gray-600 bg-gradient-to-b from-white to-gray-100 shadow-[0_4px_10px_rgba(0,0,0,0.05)] border border-gray-200">Contact</Link>
          </nav>

          <Link href="/contact" onMouseMove={handleMouseMove} className="torch-card relative px-6 py-2.5 rounded-xl font-medium text-xs text-white bg-gradient-to-b from-blue-600 to-blue-800 shadow-[0_4px_10px_rgba(37,99,235,0.3)] border-t border-blue-400 flex items-center gap-2">
            <span>Hire Me</span> <FaArrowRight size={10} />
          </Link>
        </header>

        {/* Page Title Section */}
        <section className="text-center py-8 mb-6">
          <div className="inline-flex items-center gap-2 bg-blue-100 border border-blue-200 text-blue-700 px-4 py-1.5 rounded-full text-xs font-semibold mb-3 shadow-sm">
            <FaUser size={10} /> Get to Know Me
          </div>
          <h1 className="text-4xl md:text-5xl font-black text-gray-900 tracking-tight mb-3">
            About Me
          </h1>
          <p className="text-gray-600 text-sm md:text-base max-w-xl mx-auto">
            Full-stack software engineer and developer specializing in scalable web applications and interactive 3D experiences.
          </p>
        </section>

        {/* Main Bio & Image Grid */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center mb-16">
          
          {/* Left Image Card */}
          <div className="lg:col-span-5 flex justify-center">
            <div onMouseMove={handleMouseMove} className="torch-card relative w-full max-w-[420px] h-[480px] flex items-center justify-center bg-white border border-blue-100 rounded-3xl p-2 shadow-xl overflow-hidden">
              <img 
                src="/profile.png" 
                alt="Tahir Hussain" 
                className="absolute inset-0 w-full h-full object-cover rounded-2xl"
              />
              <div className="absolute bottom-4 left-4 right-4 z-30 bg-white/90 backdrop-blur-md px-4 py-3 rounded-2xl shadow-lg border border-blue-100 text-center">
                <p className="text-xs font-bold text-gray-900">Tahir Hussain</p>
                <p className="text-[11px] text-blue-600 font-medium">Software Engineer & Full Stack Dev</p>
              </div>
            </div>
          </div>

          {/* Right Detailed Info */}
          <div className="lg:col-span-7 space-y-6">
            <div onMouseMove={handleMouseMove} className="torch-card bg-white rounded-3xl p-8 shadow-xl border border-blue-100">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Crafting Digital Excellence</h2>
              <p className="text-gray-600 text-sm md:text-base leading-relaxed mb-4">
                I am a dedicated full-stack software engineer with an academic background in Software Engineering (BS). My core focus lies in building responsive, high-performance web applications and immersing users in interactive 3D web environments using modern technologies.
              </p>
              <p className="text-gray-600 text-sm md:text-base leading-relaxed">
                Whether it's designing clean architecture, writing maintainable code, or developing custom WebGL graphics, I enjoy turning complex problems into intuitive, smooth user experiences.
              </p>

              <div className="mt-6 pt-6 border-t border-gray-100 flex flex-wrap gap-4">
                <a href="#" onMouseMove={handleMouseMove} className="torch-card px-6 py-3 rounded-2xl font-medium text-xs text-white bg-gradient-to-b from-blue-500 to-blue-700 shadow-md flex items-center gap-2">
                  <FaDownload size={12} /> <span>Download CV</span>
                </a>
              </div>
            </div>
          </div>

        </section>

        {/* Education & Professional Journey */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          
          {/* Education Card */}
          <div onMouseMove={handleMouseMove} className="torch-card bg-white rounded-3xl p-8 shadow-xl border border-blue-100 flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center text-xl border border-blue-100 mb-6">
                <FaGraduationCap />
              </div>
              <span className="text-xs font-bold text-blue-600 bg-blue-50 px-3 py-1 rounded-full border border-blue-100">Education</span>
              <h3 className="text-xl font-bold text-gray-900 mt-3 mb-2">Iqra University</h3>
              <p className="text-sm font-semibold text-gray-700 mb-1">Karachi, Pakistan</p>
              <p className="text-xs text-gray-500 mb-2">Bachelor of Science in Software Engineering</p>
              <p className="text-xs font-bold text-blue-600">2022 - 2025</p>
            </div>
            <div className="pt-4 border-t border-gray-100 text-xs text-gray-600 font-medium">
              Graduate
            </div>
          </div>

          {/* Experience Card */}
          <div onMouseMove={handleMouseMove} className="torch-card bg-white rounded-3xl p-8 shadow-xl border border-blue-100 flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center text-xl border border-blue-100 mb-6">
                <FaBriefcase />
              </div>
              <span className="text-xs font-bold text-blue-600 bg-blue-50 px-3 py-1 rounded-full border border-blue-100">Experience</span>
              <h3 className="text-xl font-bold text-gray-900 mt-3 mb-2">Full Stack & 3D Web Developer</h3>
              <p className="text-xs text-gray-500 mb-4">Building full-scale web apps, custom components, and interactive 3D simulations with clean, scalable code architecture.</p>
            </div>
            <div className="pt-4 border-t border-gray-100 text-xs text-gray-600 font-medium">
              💼 5+ Years of hands-on technical expertise
            </div>
          </div>

        </section>

        {/* Core Technologies Stack */}
        <section onMouseMove={handleMouseMove} className="torch-card bg-white rounded-3xl p-8 shadow-xl border border-blue-100 mb-10">
          <div className="flex items-center gap-2 mb-6">
            <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center border border-blue-100">
              <FaCode size={18} />
            </div>
            <h3 className="text-xl font-bold text-gray-900">Skills</h3>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
            <div className="p-4 bg-gray-50 rounded-2xl border border-gray-100 text-center flex flex-col items-center justify-center">
              <SiReact className="text-cyan-500 text-2xl mb-2" />
              <span className="text-xs font-bold text-gray-700">React.js</span>
            </div>
            <div className="p-4 bg-gray-50 rounded-2xl border border-gray-100 text-center flex flex-col items-center justify-center">
              <SiNextdotjs className="text-gray-900 text-2xl mb-2" />
              <span className="text-xs font-bold text-gray-700">Next.js</span>
            </div>
            <div className="p-4 bg-gray-50 rounded-2xl border border-gray-100 text-center flex flex-col items-center justify-center">
              <SiJavascript className="text-yellow-500 text-2xl mb-2" />
              <span className="text-xs font-bold text-gray-700">JavaScript &amp; HTML</span>
            </div>
            <div className="p-4 bg-gray-50 rounded-2xl border border-gray-100 text-center flex flex-col items-center justify-center">
              <SiNodedotjs className="text-green-600 text-2xl mb-2" />
              <span className="text-xs font-bold text-gray-700">Node.js</span>
            </div>
            <div className="p-4 bg-gray-50 rounded-2xl border border-gray-100 text-center flex flex-col items-center justify-center">
              <SiThreedotjs className="text-gray-800 text-2xl mb-2" />
              <span className="text-xs font-bold text-gray-700">Agile Methodology</span>
            </div>
            <div className="p-4 bg-gray-50 rounded-2xl border border-gray-100 text-center flex flex-col items-center justify-center">
              <SiCplusplus className="text-blue-600 text-2xl mb-2" />
              <span className="text-xs font-bold text-gray-700">Java &amp; Python</span>
            </div>
            <div className="p-4 bg-gray-50 rounded-2xl border border-gray-100 text-center flex flex-col items-center justify-center">
              <SiSqlite className="text-blue-500 text-2xl mb-2" />
              <span className="text-xs font-bold text-gray-700">PostgreSQL &amp; MySQL</span>
            </div>
            <div className="p-4 bg-gray-50 rounded-2xl border border-gray-100 text-center flex flex-col items-center justify-center">
              <FaCode className="text-blue-600 text-2xl mb-2" />
              <span className="text-xs font-bold text-gray-700">User Interface Design</span>
            </div>
            <div className="p-4 bg-gray-50 rounded-2xl border border-gray-100 text-center flex flex-col items-center justify-center">
              <FaLightbulb className="text-amber-500 text-2xl mb-2" />
              <span className="text-xs font-bold text-gray-700">Problem Solving</span>
            </div>
            <div className="p-4 bg-gray-50 rounded-2xl border border-gray-100 text-center flex flex-col items-center justify-center">
              <FaUser className="text-blue-600 text-2xl mb-2" />
              <span className="text-xs font-bold text-gray-700">Communication &amp; Teamwork</span>
            </div>
            <div className="p-4 bg-gray-50 rounded-2xl border border-gray-100 text-center flex flex-col items-center justify-center">
              <FaBriefcase className="text-purple-600 text-2xl mb-2" />
              <span className="text-xs font-bold text-gray-700">Process Management</span>
            </div>
          </div>
        </section>

      </div>
    </div>
  );
}
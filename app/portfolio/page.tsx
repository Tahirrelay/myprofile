'use client';

import React from "react";
import Link from "next/link";
import { FaBriefcase, FaArrowRight, FaExternalLinkAlt, FaCode, FaCube } from "react-icons/fa";

export default function PortfolioPage() {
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
            <Link href="/about" onMouseMove={handleMouseMove} className="torch-card relative px-5 py-2.5 rounded-xl font-medium text-xs text-gray-600 bg-gradient-to-b from-white to-gray-100 shadow-[0_4px_10px_rgba(0,0,0,0.05)] border border-gray-200">About</Link>
            <Link href="/services" onMouseMove={handleMouseMove} className="torch-card relative px-5 py-2.5 rounded-xl font-medium text-xs text-gray-600 bg-gradient-to-b from-white to-gray-100 shadow-[0_4px_10px_rgba(0,0,0,0.05)] border border-gray-200">Services</Link>
            <Link href="/portfolio" onMouseMove={handleMouseMove} className="torch-card relative px-5 py-2.5 rounded-xl font-medium text-xs text-white bg-gradient-to-b from-blue-500 to-blue-700 shadow-[0_4px_10px_rgba(37,99,235,0.3)] border-t border-blue-400">Portfolio</Link>
            <Link href="/contact" onMouseMove={handleMouseMove} className="torch-card relative px-5 py-2.5 rounded-xl font-medium text-xs text-gray-600 bg-gradient-to-b from-white to-gray-100 shadow-[0_4px_10px_rgba(0,0,0,0.05)] border border-gray-200">Contact</Link>
          </nav>

          <Link href="/contact" onMouseMove={handleMouseMove} className="torch-card relative px-6 py-2.5 rounded-xl font-medium text-xs text-white bg-gradient-to-b from-blue-600 to-blue-800 shadow-[0_4px_10px_rgba(37,99,235,0.3)] border-t border-blue-400 flex items-center gap-2">
            <span>Hire Me</span> <FaArrowRight size={10} />
          </Link>
        </header>

        {/* Page Title Section */}
        <section className="text-center py-8 mb-10">
          <div className="inline-flex items-center gap-2 bg-blue-100 border border-blue-200 text-blue-700 px-4 py-1.5 rounded-full text-xs font-semibold mb-3 shadow-sm">
            <FaBriefcase size={12} /> My Recent Work
          </div>
          <h1 className="text-4xl md:text-5xl font-black text-gray-900 tracking-tight mb-3">
            Featured Projects
          </h1>
          <p className="text-gray-600 text-sm md:text-base max-w-xl mx-auto">
            Explore some of my best web development works, interactive 3D WebGL experiences, and client platforms.
          </p>
        </section>

        {/* Portfolio Projects Grid */}
        <section className="grid grid-cols-1 lg:grid-cols-4 gap-8 mb-16">
          
          {/* Project 1: Aexus Studios */}
          <div onMouseMove={handleMouseMove} className="torch-card bg-white rounded-3xl p-6 shadow-xl border border-blue-100 flex flex-col justify-between">
            <div>
              <div className="h-48 rounded-2xl overflow-hidden mb-6 border border-gray-100 relative group">
                <img 
                  src="/aexus.jfif" 
                  alt="Aexus Studios" 
                  className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                />
                <div className="absolute inset-0 bg-blue-900/10"></div>
              </div>
              <div className="flex items-center gap-2 mb-2">
                <span className="text-[10px] font-semibold bg-blue-50 text-blue-600 px-2.5 py-1 rounded-md border border-blue-100">Next.js</span>
                <span className="text-[10px] font-semibold bg-blue-50 text-blue-600 px-2.5 py-1 rounded-md border border-blue-100">Tailwind CSS</span>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Aexus Studios</h3>
              <p className="text-gray-600 text-xs md:text-sm leading-relaxed mb-6">
                An immersive web platform for 3D architectural rendering and design visualization, featuring smooth layouts and dynamic presentation.
              </p>
            </div>
            <div className="pt-4 border-t border-gray-100 flex items-center justify-between">
              <span className="text-xs text-gray-400 font-medium">Production Release</span>
              <a 
                href="https://aexus-studio.vercel.app/" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-600 hover:text-blue-800 bg-blue-50 px-4 py-2 rounded-xl border border-blue-100 transition"
              >
                <span>Live Demo</span> <FaExternalLinkAlt size={10} />
              </a>
            </div>
          </div>

          {/* Project 2: Leather 3D Configurator */}
          <div onMouseMove={handleMouseMove} className="torch-card bg-white rounded-3xl p-6 shadow-xl border border-blue-100 flex flex-col justify-between">
            <div>
              <div className="h-48 rounded-2xl overflow-hidden mb-6 border border-gray-100 relative group">
                <img 
                  src="/configurator.jfif" 
                  alt="Leather 3D Configurator" 
                  className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                />
                <div className="absolute inset-0 bg-blue-900/10"></div>
              </div>
              <div className="flex items-center gap-2 mb-2">
                <span className="text-[10px] font-semibold bg-blue-50 text-blue-600 px-2.5 py-1 rounded-md border border-blue-100">Three.js / WebGL</span>
                <span className="text-[10px] font-semibold bg-blue-50 text-blue-600 px-2.5 py-1 rounded-md border border-blue-100">React</span>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Leather 3D Configurator</h3>
              <p className="text-gray-600 text-xs md:text-sm leading-relaxed mb-6">
                An interactive WebGL 3D product customizer allowing users to modify shearling jacket colors, textures, and check sizes in real-time.
              </p>
            </div>
            <div className="pt-4 border-t border-gray-100 flex items-center justify-between">
              <span className="text-xs text-gray-400 font-medium">Interactive 3D</span>
              <a 
                href="https://leather-configurator.vercel.app/" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-600 hover:text-blue-800 bg-blue-50 px-4 py-2 rounded-xl border border-blue-100 transition"
              >
                <span>Live Demo</span> <FaExternalLinkAlt size={10} />
              </a>
            </div>
          </div>

          {/* Project 3: Mexican Street Tacos Cafe */}
          <div onMouseMove={handleMouseMove} className="torch-card bg-white rounded-3xl p-6 shadow-xl border border-blue-100 flex flex-col justify-between">
            <div>
              <div className="h-48 rounded-2xl overflow-hidden mb-6 border border-gray-100 relative group">
                <img 
                  src="/cafe.jfif" 
                  alt="Cafe Website" 
                  className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                />
                <div className="absolute inset-0 bg-blue-900/10"></div>
              </div>
              <div className="flex items-center gap-2 mb-2">
                <span className="text-[10px] font-semibold bg-blue-50 text-blue-600 px-2.5 py-1 rounded-md border border-blue-100">Frontend UI</span>
                <span className="text-[10px] font-semibold bg-blue-50 text-blue-600 px-2.5 py-1 rounded-md border border-blue-100">Tailwind CSS</span>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Mexican Street Tacos</h3>
              <p className="text-gray-600 text-xs md:text-sm leading-relaxed mb-6">
                A vibrant restaurant and cafe platform featuring dynamic menus, franchise inquiry sections, location options, and seamless ordering flows.
              </p>
            </div>
            <div className="pt-4 border-t border-gray-100 flex items-center justify-between">
              <span className="text-xs text-gray-400 font-medium">Web Application</span>
              <a 
                href="https://cafe-website-ochre-ten.vercel.app/" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-600 hover:text-blue-800 bg-blue-50 px-4 py-2 rounded-xl border border-blue-100 transition"
              >
                <span>Live Demo</span> <FaExternalLinkAlt size={10} />
              </a>
            </div>
          </div>

          {/* Project 4: Fork & Flame */}
          <div onMouseMove={handleMouseMove} className="torch-card bg-white rounded-3xl p-6 shadow-xl border border-blue-100 flex flex-col justify-between">
            <div>
              <div className="h-48 rounded-2xl overflow-hidden mb-6 border border-gray-100 relative group">
                <img
                  src="/cafe.jfif"
                  alt="Fork & Flame"
                  className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                />
                <div className="absolute inset-0 bg-blue-900/10"></div>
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
              <a
                href="https://react-project-website-cafe.vercel.app/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-600 hover:text-blue-800 bg-blue-50 px-4 py-2 rounded-xl border border-blue-100 transition"
              >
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
              <a
                href="https://mulberry-estate-iota.vercel.app/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-600 hover:text-blue-800 bg-blue-50 px-4 py-2 rounded-xl border border-blue-100 transition"
              >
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
              <a
                href="https://office-crm-first1.vercel.app/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-600 hover:text-blue-800 bg-blue-50 px-4 py-2 rounded-xl border border-blue-100 transition"
              >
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
              <a
                href="https://royal-ludo-client.vercel.app/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-600 hover:text-blue-800 bg-blue-50 px-4 py-2 rounded-xl border border-blue-100 transition"
              >
                <span>Live Demo</span> <FaExternalLinkAlt size={10} />
              </a>
            </div>
          </div>

          {/* Project 8: AZYRO Perfume */}
          <div onMouseMove={handleMouseMove} className="torch-card bg-white rounded-3xl p-6 shadow-xl border border-blue-100 flex flex-col justify-between">
            <div>
              <div className="h-48 rounded-2xl overflow-hidden mb-6 border border-gray-100 bg-gradient-to-br from-amber-50 via-white to-stone-200 flex items-center justify-center">
                <div className="text-center">
                  <div className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-2xl bg-amber-600 text-white shadow-lg">
                    <FaCube size={24} />
                  </div>
                  <h4 className="font-bold text-gray-800">AZYRO Perfume</h4>
                  <p className="mt-1 text-[10px] font-medium text-gray-500">Luxury Fragrance Store</p>
                </div>
              </div>
              <div className="flex flex-wrap items-center gap-2 mb-2">
                <span className="text-[10px] font-semibold bg-blue-50 text-blue-600 px-2.5 py-1 rounded-md border border-blue-100">E-commerce</span>
                <span className="text-[10px] font-semibold bg-blue-50 text-blue-600 px-2.5 py-1 rounded-md border border-blue-100">Responsive UI</span>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">AZYRO Perfume</h3>
              <p className="text-gray-600 text-xs md:text-sm leading-relaxed mb-6">
                A premium fragrance storefront showcasing curated collections, featured products, and the AZYRO brand story.
              </p>
            </div>
            <div className="pt-4 border-t border-gray-100 flex items-center justify-between">
              <span className="text-xs text-gray-400 font-medium">E-commerce Website</span>
              <a
                href="https://azyro-perfume-website-build.vercel.app/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-600 hover:text-blue-800 bg-blue-50 px-4 py-2 rounded-xl border border-blue-100 transition"
              >
                <span>Live Demo</span> <FaExternalLinkAlt size={10} />
              </a>
            </div>
          </div>

        </section>

        {/* Call to Action Banner */}
        <section onMouseMove={handleMouseMove} className="torch-card bg-gradient-to-r from-blue-600 to-blue-800 rounded-3xl p-8 md:p-12 text-white shadow-2xl flex flex-col md:flex-row items-center justify-between gap-6 mb-10">
          <div>
            <h2 className="text-2xl md:text-3xl font-black mb-2">Want to build something unique together?</h2>
            <p className="text-blue-100 text-xs md:text-sm max-w-xl">
              Whether it's a full-stack web application or an interactive 3D WebGL experience, I'm ready to bring your idea to life.
            </p>
          </div>
          <Link href="/contact" className="px-8 py-3.5 rounded-2xl font-semibold text-xs bg-white text-blue-700 shadow-lg hover:bg-blue-50 transition duration-200 flex items-center gap-2 shrink-0">
            <span>Start a Project</span> <FaArrowRight size={10} />
          </Link>
        </section>

      </div>
    </div>
  );
}
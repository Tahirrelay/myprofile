'use client';

import React from "react";
import Link from "next/link";
import { FaCode, FaLaptopCode, FaServer, FaCube, FaMobileAlt, FaArrowRight, FaCheckCircle } from "react-icons/fa";

export default function ServicesPage() {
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
            <Link href="/services" onMouseMove={handleMouseMove} className="torch-card relative px-5 py-2.5 rounded-xl font-medium text-xs text-white bg-gradient-to-b from-blue-500 to-blue-700 shadow-[0_4px_10px_rgba(37,99,235,0.3)] border-t border-blue-400">Services</Link>
            <Link href="/portfolio" onMouseMove={handleMouseMove} className="torch-card relative px-5 py-2.5 rounded-xl font-medium text-xs text-gray-600 bg-gradient-to-b from-white to-gray-100 shadow-[0_4px_10px_rgba(0,0,0,0.05)] border border-gray-200">Portfolio</Link>
            <Link href="/contact" onMouseMove={handleMouseMove} className="torch-card relative px-5 py-2.5 rounded-xl font-medium text-xs text-gray-600 bg-gradient-to-b from-white to-gray-100 shadow-[0_4px_10px_rgba(0,0,0,0.05)] border border-gray-200">Contact</Link>
          </nav>

          <Link href="/contact" onMouseMove={handleMouseMove} className="torch-card relative px-6 py-2.5 rounded-xl font-medium text-xs text-white bg-gradient-to-b from-blue-600 to-blue-800 shadow-[0_4px_10px_rgba(37,99,235,0.3)] border-t border-blue-400 flex items-center gap-2">
            <span>Hire Me</span> <FaArrowRight size={10} />
          </Link>
        </header>

        {/* Page Title Section */}
        <section className="text-center py-8 mb-10">
          <div className="inline-flex items-center gap-2 bg-blue-100 border border-blue-200 text-blue-700 px-4 py-1.5 rounded-full text-xs font-semibold mb-3 shadow-sm">
            <FaLaptopCode size={12} /> What I Offer
          </div>
          <h1 className="text-4xl md:text-5xl font-black text-gray-900 tracking-tight mb-3">
            My Services
          </h1>
          <p className="text-gray-600 text-sm md:text-base max-w-xl mx-auto">
            Providing high-quality development solutions, scalable web applications, and immersive 3D digital experiences.
          </p>
        </section>

        {/* Services Grid */}
        <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          
          {/* Service 1 */}
          <div onMouseMove={handleMouseMove} className="torch-card bg-white rounded-3xl p-8 shadow-xl border border-blue-100 flex flex-col justify-between">
            <div>
              <div className="w-14 h-14 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center text-2xl border border-blue-100 mb-6 shadow-sm">
                <FaCode />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Full Stack Web Development</h3>
              <p className="text-gray-600 text-xs md:text-sm leading-relaxed mb-6">
                Building end-to-end modern web apps using React.js, Next.js, and Node.js with secure database architecture and optimized performance.
              </p>
            </div>
            <ul className="space-y-2.5 pt-4 border-t border-gray-100 text-xs text-gray-600 font-medium">
              <li className="flex items-center gap-2"><FaCheckCircle className="text-blue-600" /> Custom UI/UX Implementation</li>
              <li className="flex items-center gap-2"><FaCheckCircle className="text-blue-600" /> RESTful APIs & Backend Logic</li>
            </ul>
          </div>

          {/* Service 2 */}
          <div onMouseMove={handleMouseMove} className="torch-card bg-white rounded-3xl p-8 shadow-xl border border-blue-100 flex flex-col justify-between">
            <div>
              <div className="w-14 h-14 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center text-2xl border border-blue-100 mb-6 shadow-sm">
                <FaCube />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Interactive 3D Web Experiences</h3>
              <p className="text-gray-600 text-xs md:text-sm leading-relaxed mb-6">
                Transforming standard web pages into immersive platforms by integrating Three.js, React Three Fiber, and customized WebGL animations.
              </p>
            </div>
            <ul className="space-y-2.5 pt-4 border-t border-gray-100 text-xs text-gray-600 font-medium">
              <li className="flex items-center gap-2"><FaCheckCircle className="text-blue-600" /> 3D Product Viewers & Scenes</li>
              <li className="flex items-center gap-2"><FaCheckCircle className="text-blue-600" /> Smooth Driving & Physics Simulations</li>
            </ul>
          </div>

          {/* Service 3 */}
          <div onMouseMove={handleMouseMove} className="torch-card bg-white rounded-3xl p-8 shadow-xl border border-blue-100 flex flex-col justify-between">
            <div>
              <div className="w-14 h-14 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center text-2xl border border-blue-100 mb-6 shadow-sm">
                <FaServer />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Backend & Database Architecture</h3>
              <p className="text-gray-600 text-xs md:text-sm leading-relaxed mb-6">
                Designing robust server-side infrastructures, secure authentication systems, and handling high-performance database queries (SQL & NoSQL).
              </p>
            </div>
            <ul className="space-y-2.5 pt-4 border-t border-gray-100 text-xs text-gray-600 font-medium">
              <li className="flex items-center gap-2"><FaCheckCircle className="text-blue-600" /> Express.js & Node APIs</li>
              <li className="flex items-center gap-2"><FaCheckCircle className="text-blue-600" /> Database Design & Optimization</li>
            </ul>
          </div>

        </section>

        {/* Call to Action Banner */}
        <section onMouseMove={handleMouseMove} className="torch-card bg-gradient-to-r from-blue-600 to-blue-800 rounded-3xl p-8 md:p-12 text-white shadow-2xl flex flex-col md:flex-row items-center justify-between gap-6 mb-10">
          <div>
            <h2 className="text-2xl md:text-3xl font-black mb-2">Have a project in mind?</h2>
            <p className="text-blue-100 text-xs md:text-sm max-w-xl">
              Let’s collaborate to turn your vision into a high-performing reality. Get in touch to discuss your requirements today!
            </p>
          </div>
          <Link href="/contact" className="px-8 py-3.5 rounded-2xl font-semibold text-xs bg-white text-blue-700 shadow-lg hover:bg-blue-50 transition duration-200 flex items-center gap-2 shrink-0">
            <span>Let's Talk</span> <FaArrowRight size={10} />
          </Link>
        </section>

      </div>
    </div>
  );
}
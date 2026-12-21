'use client';

import React, { useState } from "react";
import {
  FaArrowRight,
  FaCheckCircle,
  FaDownload,
  FaEnvelope,
  FaExternalLinkAlt,
  FaLinkedin,
  FaPhoneAlt,
  FaServer,
  FaCode,
  FaCube,
  FaBriefcase,
} from "react-icons/fa";

const projects = [
  {
    title: "Aexus Studios",
    type: "3D Architecture",
    image: "/aexus.jfif",
    description: "An immersive web platform for 3D architectural rendering and design visualization.",
    tech: "Next.js · Tailwind",
    link: "https://aexus-studio.vercel.app/",
  },
  {
    title: "Leather 3D Configurator",
    type: "Interactive 3D",
    image: "/configurator.jfif",
    description: "A WebGL customizer for exploring colors, materials and sizes in real time.",
    tech: "Three.js · React",
    link: "https://leather-configurator.vercel.app/",
  },
  {
    title: "Mexican Street Tacos",
    type: "Restaurant",
    image: "/cafe.jfif",
    description: "A vibrant restaurant platform with dynamic menus and franchise information.",
    tech: "React · Tailwind",
    link: "https://cafe-website-ochre-ten.vercel.app/",
  },
  {
    title: "Mulberry Estate",
    type: "Real Estate",
    image: "/mulberry-preview.webp",
    description: "A polished, responsive real-estate web experience with streamlined interactions.",
    tech: "React · Responsive UI",
    link: "https://mulberry-estate-iota.vercel.app/",
  },
  {
    title: "Office CRM",
    type: "Business CRM",
    image: "/office-crm-preview.webp",
    description: "Task assignment, project tracking and employee records in one workspace.",
    tech: "CRM · Dashboard",
    link: "https://office-crm-first1.vercel.app/",
  },
  {
    title: "Ludo Royal",
    type: "Web Game",
    image: "/ludo-preview.webp",
    description: "A digital interpretation of the classic board game built for the web.",
    tech: "React · Game",
    link: "https://royal-ludo-client.vercel.app/",
  },
  {
    title: "AZYRO Perfume",
    type: "E-commerce",
    image: "/azyro-preview.webp",
    description: "A premium fragrance storefront showcasing curated collections and the AZYRO brand story.",
    tech: "Product catalog · Responsive UI",
    link: "https://azyro-perfume-website-build.vercel.app/",
  },
];

export default function Home() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <main className="site">
      <header className="header">
        <a href="#intro" className="identity" aria-label="Tahir Hussain home">
          <strong>Tahir Hussain</strong>
          <span>Full-stack developer</span>
        </a>
        <nav aria-label="Primary navigation">
          <a href="#about">About</a>
          <a href="#services">Services</a>
          <a href="#portfolio">Work</a>
          <a href="#experience">Experience</a>
          <a href="#contact">Contact</a>
        </nav>
        <a className="header-cta" href="#contact">
          Let&apos;s talk <FaArrowRight />
        </a>
      </header>

      <section id="intro" className="hero">
        <div className="hero-copy">
          <p className="kicker">FULL-STACK WEB DEVELOPER</p>
          <h1>
            Building clear,
            <em> purposeful digital</em>
            experiences.
          </h1>
          <p className="hero-lede">
            I turn ideas into clean, responsive applications with thoughtful interfaces
            and reliable back-end systems.
          </p>
          <div className="hero-actions">
            <a className="button button-dark" href="#portfolio">
              View selected work <FaArrowRight />
            </a>
            <a className="button button-light" href="/Tahir%20Hussain%20-%20CV.pdf" download>
              <FaDownload /> Download CV
            </a>
          </div>
          <p className="availability"><span /> Available for freelance work</p>
        </div>

        <div className="hero-portrait">
          <img src="/profile.png" alt="Tahir Hussain" />
          <div className="portrait-label">
            <span>Karachi</span>
            <strong>PK</strong>
          </div>
        </div>
      </section>

      <section id="about" className="section about-section">
        <div className="section-label">
          <span>01</span>
          <p>WHY WORK WITH ME</p>
        </div>
        <div className="about-heading">
          <h2>Practical experience.<br /><em>A product-minded perspective.</em></h2>
        </div>
        <div className="about-copy">
          <p>
            I am a full-stack web application developer specializing in JavaScript,
            React, Node.js and SQL. I build accessible interfaces, RESTful APIs and
            dependable systems that improve the user experience.
          </p>
          <p>
            I combine front-end detail, back-end logic and agile collaboration to deliver
            maintainable work that solves real problems.
          </p>
        </div>
        <div className="value-grid">
          <article>
            <FaCode />
            <h3>Clean Development</h3>
            <p>Maintainable code, consistent structure and dependable systems.</p>
          </article>
          <article>
            <FaServer />
            <h3>Full-Stack Delivery</h3>
            <p>Responsive interfaces, APIs and database-backed applications.</p>
          </article>
          <article>
            <FaCube />
            <h3>Interactive Experiences</h3>
            <p>Modern 3D and WebGL experiences that remain clear and usable.</p>
          </article>
          <article>
            <FaBriefcase />
            <h3>Team Collaboration</h3>
            <p>Agile processes, Git workflows and clear communication.</p>
          </article>
        </div>
      </section>

      <section id="services" className="section services-section">
        <div className="section-label">
          <span>02</span>
          <p>WHAT I OFFER</p>
        </div>
        <div className="services-heading">
          <h2>A focused approach,<br /><em>from idea to deployment.</em></h2>
          <p>
            Every project starts with understanding the goal, then translating it into
            a clear interface and reliable implementation.
          </p>
        </div>
        <div className="services-list">
          <article>
            <span>01</span>
            <h3>Full-Stack Development</h3>
            <p>React, Next.js, Node.js, REST APIs and database architecture.</p>
          </article>
          <article>
            <span>02</span>
            <h3>Front-End Engineering</h3>
            <p>Responsive, accessible interfaces with clean component systems.</p>
          </article>
          <article>
            <span>03</span>
            <h3>3D Web Experiences</h3>
            <p>Immersive product viewers and interactive scenes using Three.js.</p>
          </article>
        </div>
      </section>

      <section id="portfolio" className="section portfolio-section">
        <div className="section-label">
          <span>03</span>
          <p>SELECTED WORK</p>
        </div>
        <div className="portfolio-heading">
          <h2>Projects built to<br /><em>make an impact.</em></h2>
          <a href="#contact">Start a project <FaArrowRight /></a>
        </div>
        <div className="project-grid">
          {projects.map((project, index) => (
            <article className="project-card" key={project.title}>
              <div className={`project-image ${project.image ? "" : "project-placeholder"}`}>
                {project.image ? (
                  <img src={project.image} alt="" />
                ) : (
                  <span>{String(index + 1).padStart(2, "0")}</span>
                )}
                <b>{String(index + 1).padStart(2, "0")}</b>
              </div>
              <div className="project-info">
                <p>{project.type}</p>
                <h3>{project.title}</h3>
                <span>{project.tech}</span>
                <div className="project-bottom">
                  <p>{project.description}</p>
                  <a href={project.link} target="_blank" rel="noopener noreferrer" aria-label={`Open ${project.title}`}>
                    <FaExternalLinkAlt />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section id="experience" className="section experience-section">
        <div className="section-label">
          <span>04</span>
          <p>EXPERIENCE</p>
        </div>
        <div className="experience-layout">
          <div className="experience-heading">
            <h2>Where I&apos;ve<br /><em>made an impact.</em></h2>
          </div>
          <article className="experience-card">
            <div className="experience-meta">
              <p>April 2025 - Current</p>
              <p>Karachi, Pakistan</p>
            </div>
            <h3>Full Stack Developer</h3>
            <h4>Aexus Studio</h4>
            <ul>
              <li>Developed full-stack applications using JavaScript, React and Node.js.</li>
              <li>Designed and implemented RESTful APIs for front-end and back-end systems.</li>
              <li>Collaborated through agile sprints, daily stand-ups and retrospectives.</li>
              <li>Managed version control with Git for reliable team collaboration.</li>
            </ul>
          </article>
        </div>
        <div className="resume-grid">
          <article>
            <p>Education</p>
            <h3>BS Software Engineering</h3>
            <span>Iqra University · 2022 - 2025</span>
          </article>
          <article>
            <p>Languages</p>
            <h3>English &amp; Urdu</h3>
            <span>B1 Intermediate · C1 Advanced</span>
          </article>
          <article>
            <p>Core skills</p>
            <h3>React · Node.js · SQL</h3>
            <span>JavaScript · Java · Python · Supabase</span>
          </article>
        </div>
      </section>

      <section id="contact" className="section contact-section">
        <div className="section-label">
          <span>05</span>
          <p>GET IN TOUCH</p>
        </div>
        <div className="contact-layout">
          <div>
            <h2>Have a project<br /><em>in mind?</em></h2>
            <p>Tell me what you are building. I will get back to you as soon as possible.</p>
          </div>
          {submitted ? (
            <div className="success">
              <FaCheckCircle />
              <h3>Message prepared</h3>
              <p>Thank you for reaching out.</p>
              <button onClick={() => setSubmitted(false)}>Send another</button>
            </div>
          ) : (
            <form onSubmit={(event) => { event.preventDefault(); setSubmitted(true); }}>
              <label>
                <span>Your name</span>
                <input required type="text" placeholder="John Doe" />
              </label>
              <label>
                <span>Email address</span>
                <input required type="email" placeholder="john@example.com" />
              </label>
              <label>
                <span>Message</span>
                <textarea required rows={5} placeholder="Tell me about your project..." />
              </label>
              <button type="submit">Send message <FaArrowRight /></button>
            </form>
          )}
        </div>
        <div className="contact-links">
          <a href="mailto:tahiralone2233@gmail.com"><FaEnvelope /><span><small>Email</small>tahiralone2233@gmail.com</span></a>
          <a href="tel:03112208853"><FaPhoneAlt /><span><small>Phone</small>0311 2208853</span></a>
          <a href="https://www.linkedin.com/in/tahir-hussain-8747233b2/" target="_blank" rel="noopener noreferrer"><FaLinkedin /><span><small>LinkedIn</small>View profile</span></a>
        </div>
        <footer>
          <p>© {new Date().getFullYear()} Tahir Hussain</p>
          <a href="#intro">Back to top <FaArrowRight /></a>
        </footer>
      </section>

      <style jsx global>{`
        :root {
          --cream: #f3f0e8;
          --paper: #faf8f2;
          --ink: #17191d;
          --muted: #696960;
          --gold: #c89a57;
          --line: #d8d4c8;
        }
        * { box-sizing: border-box; }
        html { scroll-behavior: smooth; }
        body { margin: 0; background: var(--cream); color: var(--ink); font-family: Arial, Helvetica, sans-serif; }
        ::selection { background: var(--gold); color: white; }
        .site { min-height: 100vh; overflow: hidden; }
        .header { position: fixed; z-index: 100; top: 0; left: 0; right: 0; height: 92px; display: grid; grid-template-columns: 280px 1fr 180px; align-items: center; padding: 0 38px; background: rgba(243,240,232,.94); border-bottom: 1px solid var(--line); backdrop-filter: blur(12px); }
        .identity { color: var(--ink); text-decoration: none; display: flex; flex-direction: column; }
        .identity strong { font-family: Georgia, serif; font-size: 26px; font-style: italic; font-weight: 700; }
        .identity span { margin-top: 3px; color: var(--gold); font-size: 8px; font-weight: 800; letter-spacing: .24em; text-transform: uppercase; }
        .header nav { display: flex; justify-content: center; gap: 28px; }
        .header nav a { color: var(--ink); text-decoration: none; font-family: Georgia, serif; font-size: 14px; }
        .header-cta { justify-self: end; display: flex; align-items: center; gap: 8px; color: var(--ink); text-decoration: none; font-size: 12px; font-weight: 700; border-bottom: 1px solid var(--ink); padding-bottom: 5px; }
        .header-cta svg { width: 10px; }
        .hero { min-height: 100svh; padding-top: 92px; display: grid; grid-template-columns: 51% 49%; background: var(--cream); }
        .hero-copy { align-self: center; padding: 60px 8% 50px 38px; }
        .kicker { margin: 0 0 28px; color: var(--gold); font-size: 10px; font-weight: 800; letter-spacing: .22em; }
        .hero h1 { max-width: 720px; margin: 0; font-size: clamp(60px, 6.2vw, 96px); line-height: .91; letter-spacing: -.065em; }
        .hero h1 em { display: block; color: var(--gold); font-family: Georgia, serif; font-weight: 400; }
        .hero-lede { max-width: 500px; margin: 32px 0 26px; color: #45463f; font-size: 20px; line-height: 1.55; }
        .hero-actions { display: flex; gap: 12px; flex-wrap: wrap; }
        .button { min-height: 48px; display: inline-flex; align-items: center; justify-content: center; gap: 10px; padding: 0 18px; text-decoration: none; font-size: 12px; font-weight: 800; }
        .button-dark { background: var(--ink); color: white; }
        .button-light { border: 1px solid #aaa897; color: var(--ink); }
        .button svg { width: 11px; }
        .availability { margin-top: 30px; display: flex; align-items: center; gap: 8px; color: #77776d; font-size: 11px; }
        .availability span { width: 7px; height: 7px; border-radius: 50%; background: #71905a; }
        .hero-portrait { position: relative; min-height: 650px; overflow: hidden; background: #1e2430; }
        .hero-portrait img { width: 100%; height: 100%; object-fit: cover; object-position: 50% 38%; filter: saturate(.82) contrast(1.03); }
        .portrait-label { position: absolute; right: 0; bottom: 45px; width: 118px; height: 118px; display: grid; place-items: center; align-content: center; background: var(--cream); color: var(--ink); }
        .portrait-label span { font-family: Georgia, serif; font-size: 12px; }
        .portrait-label strong { margin-top: 3px; color: var(--gold); font-size: 15px; }
        .section { position: relative; padding: 120px 38px; border-top: 1px solid var(--line); background: var(--cream); }
        .section-label { position: absolute; left: 38px; top: 124px; width: 150px; display: flex; gap: 12px; }
        .section-label span { color: var(--gold); font-family: Georgia, serif; font-size: 13px; }
        .section-label p { margin: 2px 0 0; font-size: 8px; font-weight: 800; letter-spacing: .16em; }
        .about-section, .services-section, .portfolio-section, .experience-section, .contact-section { padding-left: 220px; }
        .about-heading h2, .services-heading h2, .portfolio-heading h2, .experience-heading h2, .contact-layout h2 { margin: 0; font-size: clamp(48px, 5.8vw, 82px); line-height: .94; letter-spacing: -.055em; }
        .about-heading h2 em, .services-heading h2 em, .portfolio-heading h2 em, .experience-heading h2 em, .contact-layout h2 em { color: var(--gold); font-family: Georgia, serif; font-weight: 400; }
        .about-copy { max-width: 920px; margin: 44px 0 70px; display: grid; grid-template-columns: 1fr 1fr; gap: 60px; color: #4f5048; font-size: 17px; line-height: 1.75; }
        .value-grid { display: grid; grid-template-columns: repeat(4, 1fr); border-top: 1px solid var(--line); border-bottom: 1px solid var(--line); }
        .value-grid article { min-height: 220px; padding: 28px 24px; border-right: 1px solid var(--line); }
        .value-grid article:last-child { border-right: 0; }
        .value-grid svg { color: var(--gold); font-size: 21px; margin-bottom: 55px; }
        .value-grid h3 { margin: 0 0 10px; font-family: Georgia, serif; font-size: 18px; }
        .value-grid p { margin: 0; color: var(--muted); font-size: 12px; line-height: 1.6; }
        .services-section { background: var(--ink); color: white; }
        .services-section .section-label p { color: #c8c5ba; }
        .services-heading { display: grid; grid-template-columns: 2fr 1fr; align-items: end; gap: 50px; }
        .services-heading p { max-width: 380px; color: #bbbbae; font-size: 15px; line-height: 1.7; }
        .services-list { margin-top: 70px; border-top: 1px solid #3e403f; }
        .services-list article { min-height: 145px; display: grid; grid-template-columns: 80px 1fr 1fr; align-items: center; border-bottom: 1px solid #3e403f; }
        .services-list span { color: var(--gold); font-family: Georgia, serif; }
        .services-list h3 { margin: 0; font-family: Georgia, serif; font-size: 28px; }
        .services-list p { margin: 0; color: #aaa; line-height: 1.6; font-size: 13px; }
        .portfolio-heading { display: flex; align-items: end; justify-content: space-between; }
        .portfolio-heading a { display: flex; align-items: center; gap: 8px; color: var(--ink); text-decoration: none; border-bottom: 1px solid var(--ink); padding-bottom: 5px; font-size: 12px; font-weight: 700; }
        .portfolio-heading a svg { width: 9px; }
        .project-grid { margin-top: 64px; display: grid; grid-template-columns: repeat(2, 1fr); gap: 22px; }
        .project-card { border: 1px solid var(--line); background: var(--paper); }
        .project-image { position: relative; height: 340px; overflow: hidden; background: #ddd8ca; }
        .project-image img { width: 100%; height: 100%; object-fit: cover; transition: transform .5s; }
        .project-card:hover .project-image img { transform: scale(1.025); }
        .project-placeholder { display: grid; place-items: center; background: linear-gradient(135deg, #d9d1bd, #ede9de); }
        .project-placeholder span { color: rgba(23,25,29,.16); font-family: Georgia, serif; font-size: 130px; }
        .project-image b { position: absolute; right: 14px; top: 14px; min-width: 42px; height: 42px; display: grid; place-items: center; border-radius: 50%; background: var(--cream); font-family: Georgia, serif; font-size: 11px; }
        .project-info { min-height: 245px; padding: 26px; }
        .project-info > p { margin: 0 0 18px; color: var(--gold); font-size: 9px; font-weight: 800; text-transform: uppercase; letter-spacing: .15em; }
        .project-info h3 { margin: 0 0 8px; font-family: Georgia, serif; font-size: 28px; }
        .project-info > span { color: var(--muted); font-size: 10px; }
        .project-bottom { margin-top: 25px; display: grid; grid-template-columns: 1fr 44px; align-items: end; border-top: 1px solid var(--line); padding-top: 18px; }
        .project-bottom p { max-width: 430px; margin: 0; color: var(--muted); font-size: 12px; line-height: 1.55; }
        .project-bottom a { width: 40px; height: 40px; display: grid; place-items: center; justify-self: end; border: 1px solid var(--line); border-radius: 50%; color: var(--ink); }
        .project-bottom a svg { width: 12px; }
        .experience-layout { display: grid; grid-template-columns: 38% 62%; }
        .experience-heading { padding-right: 40px; }
        .experience-card { border-top: 1px solid var(--line); border-bottom: 1px solid var(--line); padding: 28px 0; }
        .experience-meta { display: flex; justify-content: space-between; color: var(--muted); font-size: 10px; }
        .experience-card h3 { margin: 28px 0 4px; font-family: Georgia, serif; font-size: 34px; }
        .experience-card h4 { margin: 0 0 24px; color: var(--gold); font-size: 13px; }
        .experience-card ul { display: grid; gap: 12px; margin: 0; padding-left: 18px; color: #55574f; font-size: 13px; line-height: 1.55; }
        .experience-card li::marker { color: var(--gold); }
        .resume-grid { margin-top: 60px; display: grid; grid-template-columns: repeat(3, 1fr); border-top: 1px solid var(--line); }
        .resume-grid article { min-height: 170px; padding: 28px 24px 28px 0; border-right: 1px solid var(--line); }
        .resume-grid article:not(:first-child) { padding-left: 24px; }
        .resume-grid article:last-child { border-right: 0; }
        .resume-grid p { color: var(--gold); font-size: 9px; font-weight: 800; text-transform: uppercase; letter-spacing: .15em; }
        .resume-grid h3 { margin: 28px 0 8px; font-family: Georgia, serif; font-size: 20px; }
        .resume-grid span { color: var(--muted); font-size: 11px; }
        .contact-section { background: var(--ink); color: white; }
        .contact-section .section-label p { color: #bbbbae; }
        .contact-layout { display: grid; grid-template-columns: 42% 58%; border-bottom: 1px solid #3e403f; }
        .contact-layout > div:first-child { padding: 10px 40px 50px 0; }
        .contact-layout > div:first-child > p { max-width: 420px; color: #bbbbae; line-height: 1.7; }
        .contact-layout form { display: grid; gap: 18px; padding: 0 0 50px 50px; border-left: 1px solid #3e403f; }
        .contact-layout label { display: grid; gap: 8px; color: #bbbbae; font-size: 10px; }
        .contact-layout input, .contact-layout textarea { width: 100%; border: 1px solid #4b4d48; background: #20221f; color: white; padding: 14px 16px; outline: none; font: 13px Arial, sans-serif; resize: none; }
        .contact-layout input:focus, .contact-layout textarea:focus { border-color: var(--gold); }
        .contact-layout form button { height: 50px; border: 0; background: var(--cream); color: var(--ink); display: flex; align-items: center; justify-content: center; gap: 10px; font-size: 12px; font-weight: 800; cursor: pointer; }
        .success { min-height: 380px; display: grid; place-items: center; align-content: center; text-align: center; border-left: 1px solid #3e403f; }
        .success svg { color: var(--gold); font-size: 38px; }
        .success p { color: #bbbbae; }
        .success button { border: 1px solid #5a5c55; background: transparent; color: white; padding: 12px 18px; }
        .contact-links { display: grid; grid-template-columns: repeat(3, 1fr); border-bottom: 1px solid #3e403f; }
        .contact-links a { min-height: 110px; display: flex; align-items: center; gap: 16px; padding: 20px 24px 20px 0; color: white; text-decoration: none; border-right: 1px solid #3e403f; }
        .contact-links a:last-child { border-right: 0; padding-left: 24px; }
        .contact-links a:nth-child(2) { padding-left: 24px; }
        .contact-links svg { color: var(--gold); }
        .contact-links span { display: flex; flex-direction: column; gap: 6px; font-size: 12px; }
        .contact-links small { color: #888b82; font-size: 9px; text-transform: uppercase; }
        footer { height: 100px; display: flex; align-items: end; justify-content: space-between; padding-bottom: 25px; color: #888b82; font-size: 10px; }
        footer a { display: flex; align-items: center; gap: 8px; color: #888b82; text-decoration: none; }
        footer a svg { width: 9px; }

        @media (max-width: 900px) {
          .header { height: 72px; grid-template-columns: 1fr auto; padding: 0 18px; }
          .identity strong { font-size: 20px; }
          .header nav { display: none; }
          .header-cta { font-size: 11px; }
          .hero { min-height: auto; grid-template-columns: 1fr; padding-top: 72px; }
          .hero-copy { min-height: 520px; align-content: end; padding: 80px 18px 45px; }
          .hero h1 { font-size: clamp(48px, 15vw, 74px); }
          .hero-lede { font-size: 16px; }
          .hero-portrait { min-height: 520px; }
          .section { padding: 82px 18px; }
          .section-label { position: static; width: auto; margin-bottom: 32px; }
          .about-section, .services-section, .portfolio-section, .experience-section, .contact-section { padding-left: 18px; }
          .about-heading h2, .services-heading h2, .portfolio-heading h2, .experience-heading h2, .contact-layout h2 { font-size: clamp(42px, 13vw, 64px); }
          .about-copy { grid-template-columns: 1fr; gap: 12px; }
          .value-grid { grid-template-columns: 1fr 1fr; }
          .value-grid article:nth-child(2) { border-right: 0; }
          .value-grid article { border-bottom: 1px solid var(--line); }
          .services-heading { grid-template-columns: 1fr; }
          .services-list article { grid-template-columns: 50px 1fr; padding: 24px 0; }
          .services-list p { grid-column: 2; margin-top: 12px; }
          .portfolio-heading { align-items: end; }
          .project-grid { grid-template-columns: 1fr; }
          .project-image { height: 280px; }
          .experience-layout { grid-template-columns: 1fr; gap: 32px; }
          .resume-grid { grid-template-columns: 1fr; }
          .resume-grid article, .resume-grid article:not(:first-child) { min-height: 140px; border-right: 0; border-bottom: 1px solid var(--line); padding: 24px 0; }
          .contact-layout { grid-template-columns: 1fr; }
          .contact-layout form, .success { border-left: 0; border-top: 1px solid #3e403f; padding: 30px 0 50px; }
          .contact-layout > div:first-child { padding-right: 0; }
          .contact-links { grid-template-columns: 1fr; }
          .contact-links a, .contact-links a:nth-child(2), .contact-links a:last-child { border-right: 0; border-bottom: 1px solid #3e403f; padding: 20px 0; }
        }

        @media (max-width: 520px) {
          .hero-copy { min-height: 500px; }
          .hero-actions { align-items: stretch; flex-direction: column; }
          .button { width: 100%; }
          .hero-portrait { min-height: 470px; }
          .portrait-label { width: 90px; height: 90px; }
          .value-grid { grid-template-columns: 1fr; }
          .value-grid article { border-right: 0; }
          .portfolio-heading { display: block; }
          .portfolio-heading a { width: max-content; margin-top: 25px; }
          .project-image { height: 220px; }
          .project-info { min-height: 230px; }
        }
      `}</style>
    </main>
  );
}

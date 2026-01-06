import { useEffect, useState } from "react";
import { Github, Linkedin, Mail } from "lucide-react";
import { motion } from "framer-motion";
import { projects } from "./data";


export default function App() {
  const [active, setActive] = useState("about");

  useEffect(() => {
    const sections = document.querySelectorAll("section[id]");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { threshold: 0.6 }
    );
    sections.forEach((section) => observer.observe(section));

    const links = document.querySelectorAll('a[href^="#"]');
    links.forEach(link => {
      link.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        target.scrollIntoView({ behavior: 'smooth' });
      });
    });

    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen scroll-smooth">
      {/* Navbar */}
      <header className="fixed top-0 w-full bg-white/80 backdrop-blur border-b border-slate-200 z-50">
        <nav className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
          <span className="font-bold text-sky-500 text-lg">{`>>`}</span>
          <ul className="flex gap-6 text-sm font-medium">
            {["about", "skills", "projects", "contact"].map((section) => (
              <li key={section}>
                <a
                  href={`#${section}`}
                  className={`transition capitalize ${active === section ? "text-sky-500" : "text-slate-600 hover:text-sky-500"}`}
                >
                  {section}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </header>

      {/* Hero / About */}
      <section id="about" className="relative overflow-hidden max-w-6xl mx-auto px-6 pt-40 pb-32 grid md:grid-cols-2 gap-12 items-center">
        {/* Animated background blobs */}
        <motion.div
          className="absolute -top-32 -left-32 w-96 h-96 bg-sky-400/30 rounded-full blur-3xl"
          animate={{ x: [0, 40, 0], y: [0, 30, 0] }}
          transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute top-1/2 -right-32 w-[28rem] h-[28rem] bg-indigo-400/30 rounded-full blur-3xl"
          animate={{ x: [0, -40, 0], y: [0, -30, 0] }}
          transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
        />

        <motion.div className="order-2 md:order-1 relative z-10"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.8,
            delay: 0.4,
            ease: "easeOut"
          }}
        >
          <h1 className="text-5xl font-extrabold leading-tight mb-6">
            I’m <span className="text-sky-500">Bernou yazid</span>
          </h1>
          <p className="text-slate-600 leading-relaxed mb-8">
            I’m a passionate Full Stack Developer, building modern, scalable, and high-performance web applications. I work with React, Next.js, Node.js, and Laravel, and I integrate AI solutions to create smart and efficient digital products.
          </p>
          <div className="flex gap-4">
            <a href="#projects" className="px-6 py-3 bg-sky-500 hover:bg-sky-600 text-white rounded-xl font-medium">
              View My Projects
            </a>
            <a href="#contact" className="px-6 py-3 border border-slate-300 hover:border-sky-400 rounded-xl">
              Contact Me
            </a>
          </div>
        </motion.div>

        <div className="order-1 md:order-2 flex justify-center relative z-10">
          <motion.div
            className="relative w-80 h-80 md:w-96 md:h-96 flex items-center justify-center"
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          >
            <img
              src="images/profile.png"
              alt="Photo de profil"
              className="w-full h-full object-contain drop-shadow-2xl"
            />
          </motion.div>
        </div>
      </section>

      {/* Skills */}
      <section id="skills" className="bg-slate-100 py-28 relative z-10">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-4xl font-bold mb-16 text-center">Skills</h2>
          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-8">
            {["React / Next.js", "Node.js / Express", "Laravel / Django", "PostgreSQL / MySQL", "Docker / DevOps", "GIS / Web Mapping"].map(
              (skill, i) => (
                <div key={i} className="p-8 rounded-3xl bg-white border border-slate-200 hover:-translate-y-1 hover:border-sky-400 transition">
                  <h3 className="text-xl font-semibold mb-2 text-sky-500">{skill}</h3>
                  <p className="text-sm text-slate-600">Expérience professionnelle et projets concrets dans ce domaine.</p>
                </div>
              )
            )}
          </div>
        </div>
      </section>

      {/* Projects */}

      <section id="projects" className="max-w-6xl mx-auto px-6 py-28 relative z-10 space-y-20">
        <h2 className="text-4xl font-bold mb-16 text-center">Projects</h2>

        {projects.map((project, index) => (
          <motion.div
            key={project.id}
            className="flex flex-col md:flex-row bg-white rounded-3xl shadow-lg overflow-hidden border border-slate-200"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: index * 0.3 }}
          >
            {/* ===== Image ===== */}
            <motion.img
              src={project.image}
              alt={project.title}
              className="md:w-1/2 h-96 object-cover"
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.3 }}
            />

            {/* ===== Contenu ===== */}
            <div className="md:w-1/2 p-10 flex flex-col justify-between">
              <div>
                <h3 className="text-3xl font-bold mb-6 text-sky-500">{project.title}</h3>
                <p className="text-slate-600 mb-6 leading-relaxed">{project.description}</p>

                {/* Technologies */}
                <div className="flex flex-wrap gap-3 mb-6">
                  {project.techs.map((tech, idx) => (
                    <motion.span
                      key={idx}
                      className="px-4 py-2 bg-sky-100 text-sky-700 rounded-full font-medium text-sm shadow"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.4, delay: idx * 0.1 }}
                    >
                      {tech}
                    </motion.span>
                  ))}
                </div>
              </div>

              {/* Buttons */}
              <div className="flex gap-4">
                <motion.a
                  href={project.github}
                  target="_blank"
                  className="px-6 py-3 bg-slate-800 hover:bg-slate-900 text-white rounded-xl font-medium shadow-lg"
                  whileHover={{ scale: 1.05 }}
                >
                  Code
                </motion.a>
                <motion.a
                  href={project.live}
                  target="_blank"
                  className="px-6 py-3 bg-sky-500 hover:bg-sky-600 text-white rounded-xl font-medium shadow-lg"
                  whileHover={{ scale: 1.05 }}
                >
                  Live Demo
                </motion.a>
              </div>
            </div>
          </motion.div>
        ))}
      </section>






      {/* Contact */}
      <section id="contact" className="bg-slate-100 py-28 relative z-10">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-4xl font-bold mb-6">Contact</h2>
          <p className="text-slate-600 mb-10">Vous avez un projet ou une opportunité ? Discutons ensemble.</p>
          <div className="flex justify-center gap-8">
            <a href="#" className="hover:text-sky-500"><Mail size={28} /></a>
            <a href="#" className="hover:text-sky-500"><Github size={28} /></a>
            <a href="#" className="hover:text-sky-500"><Linkedin size={28} /></a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="text-center text-slate-500 text-sm py-6 border-t border-slate-200 relative z-10">
        © {new Date().getFullYear()} Adem Abdelmalek — Portfolio
      </footer>
    </div>
  );
}

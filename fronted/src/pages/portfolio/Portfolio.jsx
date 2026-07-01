import React from "react";

const skillGroups = [
  {
    title: "Frontend",
    items: ["React.js", "JavaScript", "TailwindCSS"],
  },
  {
    title: "Backend",
    items: ["Node.js", "Express.js"],
  },
  {
    title: "Database",
    items: ["MySQL"],
  },
  {
    title: "Other",
    items: ["ChatApp (WebSocket/Realtime)"],
  },
];

const projects = [
  {
    title: "ChatApp (WhatsApp Clone)",
    description:
      "A realtime chat application with user authentication, single & group chat features.",
    stack: ["React", "Node.js", "MySQL", "WebSockets"],
    links: [
      { label: "GitHub", href: "#" },
      { label: "Live Demo", href: "#" },
    ],
  },
  {
    title: "Portfolio Website (This Page)",
    description:
      "A clean portfolio built inside your existing React + Vite project structure.",
    stack: ["React", "TailwindCSS"],
    links: [{ label: "GitHub", href: "#" }],
  },
];

const socialLinks = [
  { label: "GitHub", href: "#" },
  { label: "LinkedIn", href: "#" },
  { label: "Email", href: "mailto:your-email@example.com" },
];

function SkillCard({ title, items }) {
  return (
    <div className="rounded-2xl border border-black/10 bg-white p-6 shadow-sm">
      <h3 className="text-lg font-semibold mb-3">{title}</h3>
      <div className="flex flex-wrap gap-2">
        {items.map((s) => (
          <span
            key={s}
            className="rounded-full bg-black text-white px-3 py-1 text-sm"
          >
            {s}
          </span>
        ))}
      </div>
    </div>
  );
}

function ProjectCard({ project }) {
  return (
    <div className="rounded-2xl border border-black/10 bg-white p-6 shadow-sm">
      <h3 className="text-xl font-semibold mb-2">{project.title}</h3>
      <p className="text-gray-700 leading-relaxed">{project.description}</p>

      <div className="mt-4">
        <p className="text-sm font-semibold text-gray-900 mb-2">Tech Stack</p>
        <div className="flex flex-wrap gap-2">
          {project.stack.map((t) => (
            <span
              key={t}
              className="rounded-full bg-gray-100 px-3 py-1 text-sm text-gray-800"
            >
              {t}
            </span>
          ))}
        </div>
      </div>

      <div className="mt-5 flex flex-wrap gap-2">
        {project.links.map((l) => (
          <a
            key={l.label}
            href={l.href}
            className="inline-flex items-center justify-center rounded-full bg-black text-white px-4 py-2 text-sm hover:opacity-90 transition"
            target={l.href.startsWith("#") ? undefined : "_blank"}
            rel={l.href.startsWith("#") ? undefined : "noreferrer"}
          >
            {l.label}
          </a>
        ))}
      </div>
    </div>
  );
}

export default function Portfolio() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      {/* Navbar */}
      <header className="sticky top-0 z-10 bg-white/80 backdrop-blur border-b border-black/5">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-black text-white flex items-center justify-center font-bold">
              S
            </div>
            <div>
              <p className="font-bold leading-tight">Suman</p>
              <p className="text-xs text-gray-500 -mt-1">Web Developer</p>
            </div>
          </div>

          <nav className="hidden sm:flex gap-6 text-sm font-medium">
            <a
              href="#about"
              className="text-gray-700 hover:text-black transition"
            >
              About
            </a>
            <a
              href="#skills"
              className="text-gray-700 hover:text-black transition"
            >
              Skills
            </a>
            <a
              href="#projects"
              className="text-gray-700 hover:text-black transition"
            >
              Projects
            </a>
            <a
              href="#contact"
              className="text-gray-700 hover:text-black transition"
            >
              Contact
            </a>
          </nav>

          <div className="flex items-center gap-2">
            <a
              href="/chat"
              className="rounded-full bg-black text-white px-4 py-2 text-sm hover:opacity-90 transition"
            >
              Open ChatApp
            </a>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="max-w-6xl mx-auto px-4 pt-14 pb-10">
        <div className="grid lg:grid-cols-2 gap-10 items-center">
          <div>
            <p className="inline-flex items-center rounded-full bg-black text-white px-3 py-1 text-xs">
              Web Developer • React.js • Node.js • MySQL
            </p>
            <h1 className="mt-5 text-4xl md:text-5xl font-extrabold leading-tight">
              Building clean, modern web applications.
            </h1>
            <p className="mt-4 text-gray-700 leading-relaxed">
              I’m Suman, a web developer focused on building realtime and responsive
              applications using React, Node.js, and MySQL.
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href="#projects"
                className="rounded-full bg-black text-white px-5 py-2 text-sm hover:opacity-90 transition"
              >
                View Projects
              </a>
              <a
                href="#contact"
                className="rounded-full border border-black/15 px-5 py-2 text-sm hover:bg-black hover:text-white transition"
              >
                Contact Me
              </a>
            </div>

            <div className="mt-8 grid grid-cols-3 gap-3">
              <div className="rounded-2xl border border-black/10 bg-white p-4 text-center">
                <p className="text-2xl font-bold">React</p>
                <p className="text-xs text-gray-500">UI</p>
              </div>
              <div className="rounded-2xl border border-black/10 bg-white p-4 text-center">
                <p className="text-2xl font-bold">Node</p>
                <p className="text-xs text-gray-500">API</p>
              </div>
              <div className="rounded-2xl border border-black/10 bg-white p-4 text-center">
                <p className="text-2xl font-bold">MySQL</p>
                <p className="text-xs text-gray-500">DB</p>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="absolute -inset-2 bg-gradient-to-r from-black to-gray-800 rounded-[28px] blur opacity-20" />
            <div className="relative rounded-[28px] bg-white border border-black/10 shadow-sm p-7">
              <h2 className="text-xl font-bold">Quick Summary</h2>
              <div className="mt-4 space-y-3 text-sm text-gray-700">
                <p>
                  <span className="font-semibold text-gray-900">Role:</span> Web Developer
                </p>
                <p>
                  <span className="font-semibold text-gray-900">Focus:</span> React UI + Node backend + MySQL
                </p>
                <p>
                  <span className="font-semibold text-gray-900">Experience:</span> ChatApp / realtime web projects
                </p>
                <p>
                  <span className="font-semibold text-gray-900">Strengths:</span> Clean code, responsive UI, API integration
                </p>
              </div>

              <div className="mt-6 flex flex-wrap gap-2">
                {["React", "Node", "MySQL", "ChatApp"].map((x) => (
                  <span
                    key={x}
                    className="rounded-full bg-gray-100 px-3 py-1 text-sm text-gray-800"
                  >
                    {x}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="max-w-6xl mx-auto px-4 py-12">
        <div className="flex items-end justify-between gap-4 flex-wrap">
          <div>
            <h2 className="text-3xl font-bold">About Me</h2>
            <p className="text-gray-600 mt-2">
              A brief introduction about who I am and what I do.
            </p>
          </div>
        </div>

        <div className="mt-8 grid md:grid-cols-3 gap-6">
          <div className="md:col-span-2 rounded-2xl border border-black/10 bg-white p-7 shadow-sm">
            <p className="text-gray-700 leading-relaxed">
              {"Hi, I'm Suman — a web developer passionate about building modern web applications."}
              <br />
              <br />
              I work with <span className="font-semibold">React.js</span> for the frontend and
              <span className="font-semibold"> Node.js</span> for backend APIs.
              <br />
              I use <span className="font-semibold">MySQL</span> to store and manage application data.
              <br />
              I enjoy building realtime features and integrating chat-style experiences.
              <br />
              My goal is to deliver fast, user-friendly products with clean code and good UX.
            </p>
          </div>

          <div className="rounded-2xl border border-black/10 bg-white p-7 shadow-sm">
            <h3 className="font-semibold">Highlights</h3>
            <ul className="mt-4 space-y-3 text-sm text-gray-700">
              <li>✅ React UI development</li>
              <li>✅ Node.js backend services</li>
              <li>✅ MySQL database design</li>
              <li>✅ ChatApp / realtime ideas</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Skills */}
      <section id="skills" className="max-w-6xl mx-auto px-4 py-12">
        <h2 className="text-3xl font-bold">Skills</h2>
        <p className="text-gray-600 mt-2">
          Technologies I work with regularly.
        </p>

        <div className="mt-8 grid md:grid-cols-2 gap-6">
          {skillGroups.map((g) => (
            <SkillCard key={g.title} title={g.title} items={g.items} />
          ))}
        </div>
      </section>

      {/* Projects */}
      <section id="projects" className="max-w-6xl mx-auto px-4 py-12">
        <h2 className="text-3xl font-bold">Projects</h2>
        <p className="text-gray-600 mt-2">
          A few projects that showcase my work.
        </p>

        <div className="mt-8 grid lg:grid-cols-2 gap-6">
          {projects.map((p) => (
            <ProjectCard key={p.title} project={p} />
          ))}
        </div>

        <div className="mt-8 rounded-2xl border border-black/10 bg-white p-7 shadow-sm">
          <p className="text-sm text-gray-700">
            Update the project links (“GitHub” / “Live Demo”) and descriptions with
            your real URLs and details.
          </p>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="max-w-6xl mx-auto px-4 py-12 pb-16">
        <div className="rounded-[28px] bg-black text-white p-8 md:p-10">
          <h2 className="text-3xl font-bold">Contact</h2>
          <p className="text-white/80 mt-2">
            Want to collaborate? Reach out.
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            {socialLinks.map((s) => (
              <a
                key={s.label}
                href={s.href}
                className="rounded-full bg-white/10 border border-white/15 px-5 py-2 text-sm hover:bg-white/15 transition"
                target={s.href.startsWith("#") ? undefined : "_blank"}
                rel={s.href.startsWith("#") ? undefined : "noreferrer"}
              >
                {s.label}
              </a>
            ))}
          </div>

          <p className="mt-8 text-sm text-white/70">
            Tip: Replace the placeholders in this file (email + social + project links).
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-black/5">
        <div className="max-w-6xl mx-auto px-4 py-8 flex flex-wrap items-center justify-between gap-3">
          <p className="text-sm text-gray-600">
            © {new Date().getFullYear()} Suman. All rights reserved.
          </p>
          <a
            href="/portfolio"
            className="text-sm font-medium text-gray-700 hover:text-black transition"
          >
            Back to Portfolio
          </a>
        </div>
      </footer>
    </div>
  );
}


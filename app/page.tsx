"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

const profileImage = "/images/kosi.png";

export default function Home() {
  const [isDark, setIsDark] = useState(true);
  const [hasMounted, setHasMounted] = useState(false);
  const resolvedDark = hasMounted ? isDark : true;

  const appClasses = resolvedDark
    ? "bg-zinc-950 text-zinc-50"
    : "bg-zinc-50 text-zinc-900";
  const heroClasses = resolvedDark
    ? "border-white/10 bg-gradient-to-br from-sky-600/50 via-slate-950 to-slate-900"
    : "border-blue-200 bg-gradient-to-br from-blue-700/40 via-blue-500/20 to-white";
  const navLinkClasses = resolvedDark
    ? "text-zinc-200 transition hover:text-white"
    : "text-zinc-700 transition hover:text-zinc-900";
  const heroTextClasses = resolvedDark ? "text-white" : "text-zinc-900";
  const heroMutedTextClasses = resolvedDark ? "text-zinc-300" : "text-zinc-700";
  const heroButtonClasses = resolvedDark
    ? "border-blue-700 bg-blue-950/30 text-blue-100"
    : "border-blue-300 bg-blue-50/90 text-blue-900";
  const projectSectionClasses = resolvedDark
    ? "from-zinc-950 via-zinc-900 to-zinc-800 text-white"
    : "from-blue-50 via-blue-100 to-white text-zinc-900";
  const projectCardClasses = resolvedDark
    ? "border-white/10 bg-white/10 text-zinc-300"
    : "border-zinc-200 bg-white/80 text-zinc-700";
  const skillsSectionClasses = resolvedDark
    ? "from-zinc-950 via-zinc-900 to-zinc-800"
    : "from-blue-50 via-blue-100 to-white";
  const skillsCardClasses = resolvedDark
    ? "border-zinc-700 bg-zinc-900/80 text-zinc-100"
    : "border-zinc-200 bg-white/80 text-zinc-700";
  const contactSectionClasses = resolvedDark
    ? "from-zinc-950 via-zinc-900 to-zinc-800 text-zinc-50"
    : "from-blue-50 via-blue-100 to-white text-zinc-900";
  const contactCardClasses = resolvedDark
    ? "border-zinc-700 bg-zinc-900/80 shadow-black/20"
    : "border-zinc-200 bg-white/80 shadow-zinc-200/60";
  const contactInputClasses = resolvedDark
    ? "border-zinc-700 placeholder:text-zinc-500"
    : "border-zinc-300 placeholder:text-zinc-500";

  useEffect(() => {
    const savedTheme = window.localStorage.getItem("theme");
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    const shouldUseDark = savedTheme ? savedTheme === "dark" : prefersDark;
    setIsDark(shouldUseDark);
    setHasMounted(true);
    document.documentElement.classList.toggle("dark", shouldUseDark);
  }, []);

  useEffect(() => {
    if (!hasMounted) return;
    document.documentElement.classList.toggle("dark", isDark);
    window.localStorage.setItem("theme", isDark ? "dark" : "light");
  }, [hasMounted, isDark]);

  return (
    <div className={`min-h-screen flex flex-col transition-colors duration-300 ${appClasses}`}>
      <main className="flex-1 w-full">
        <section
          id="hero"
          className={`relative isolate overflow-hidden border-b ${heroClasses} px-6 py-6 transition-colors duration-300 sm:px-8 lg:px-10`}
        >
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(255,255,255,0.12),_transparent_35%)]" />
          <div className="hero-orb absolute -left-10 top-10 h-64 w-64 rounded-full bg-sky-500/30 blur-3xl" />
          <div className="hero-orb hero-orb-delay absolute bottom-0 right-0 h-72 w-72 rounded-full bg-blue-400/20 blur-3xl" />

          <div className="relative z-10 mx-auto flex min-h-[100vh] max-w-6xl flex-col gap-8 lg:flex-row lg:items-center lg:justify-center">
            <div className="absolute inset-x-0 top-0 flex items-center justify-between px-0 sm:px-2">
              <div className={`text-xl font-bold italic ${heroTextClasses} kunstler-font`}>OFODUM KOSISOCHUKWU</div>
              <div className="flex items-center gap-4 sm:gap-6">
                <a href="#about" className={`text-sm ${navLinkClasses}`}>
                  About
                </a>
                <a href="#projects" className={`text-sm ${navLinkClasses}`}>
                  Projects
                </a>
                <a href="#skills" className={`text-sm ${navLinkClasses}`}>
                  Skills
                </a>
                <a href="#contact" className={`text-sm ${navLinkClasses}`}>
                  Contact
                </a>
                <button
                  type="button"
                  onClick={() => setIsDark((prev) => !prev)}
                  className={`flex h-9 w-9 items-center justify-center rounded-full border ${resolvedDark ? "border-white/15 bg-white/10 hover:bg-white/20" : "border-zinc-300 bg-white/80 hover:bg-zinc-100"} text-lg backdrop-blur transition`}
                  aria-label="Toggle theme"
                >
                  {resolvedDark ? "☀️" : "🌙"}
                </button>
              </div>
            </div>
            <div id="stars-container">
              <div id="stars"></div>
              <div id="stars2"></div>
              <div id="stars3"></div>
            </div>
            <div className="max-w-2xl pt-16 text-center lg:pt-0 lg:text-left">
              <p className={`mb-4 inline-flex items-center rounded-full border border-white/15 bg-white/10 px-3 py-1 text-sm ${heroMutedTextClasses} backdrop-blur`}>
                Frontend Developer • React • Next.js
              </p>
              <h1 className={`hero-fade text-4xl font-extrabold tracking-tight ${heroTextClasses} sm:text-5xl lg:text-6xl`}>
                Hi, I&apos;m Kosi
              </h1>
              <p className={`hero-fade-delay mt-5 text-lg leading-8 ${heroMutedTextClasses} sm:text-xl`}>
                I build accessible, performant web applications with a strong eye
                for design, motion, and user experience.
              </p>
              <div className="mt-8 flex flex-wrap justify-center gap-3 lg:justify-start">
                <a
                  href="#projects"
                  className="inline-flex items-center gap-2 rounded-full bg-sky-700 px-5 py-3 font-medium text-white transition hover:-translate-y-1 hover:opacity-95"
                >
                  See Projects
                </a>
                <a
                  href="mailto:ofodumkosisochukwu7@example.com"
                  className={`inline-flex items-center gap-2 rounded-full border px-5 py-3 font-medium backdrop-blur transition hover:-translate-y-1 ${heroButtonClasses}`}
                >
                  Contact Me
                </a>
              </div>
            </div>
              <Image
                src={profileImage}
                alt="Profile"
                width={600}
                height={700}
                className="hero-image h-auto w-full rounded-[1.5rem] object-cover"
              />
          </div>
        </section>

        <section id="about" className="relative min-h-[100vh] overflow-hidden px-[6rem] py-[4rem]">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(59,130,246,0.18),_transparent_35%),radial-gradient(circle_at_bottom_right,_rgba(59,130,246,0.16),_transparent_35%)]" />
          <div className="relative mx-auto flex min-h-[100vh] max-w-6xl flex-col justify-center lg:flex-row lg:items-center lg:gap-12">
            <div className="max-w-3xl">
              <p className="mb-4 text-sm uppercase tracking-[0.3em] text-zinc-500 dark:text-zinc-400">About Me</p>
              <h2 className={`text-3xl font-semibold sm:text-4xl ${isDark ? "text-white" : "text-zinc-900"}`}>Software Developer Experience</h2>
              <p className={`mt-6 text-lg leading-8 ${isDark ? "text-zinc-400" : "text-zinc-700"}`}>
                I am a software developer with a strong focus on building modern, user-centered web applications. My experience spans frontend development, responsive UI design, and creating polished user experiences with React, Next.js, and TypeScript.
              </p>
              <p className={`mt-4 text-lg leading-8 ${isDark ? "text-zinc-400" : "text-zinc-700"}`}>
                I enjoy turning ideas into practical digital products by combining clean code, thoughtful design, and performance-minded development. Over time, I have developed a passion for writing reliable interfaces and solving real-world problems through technology.
              </p>
              <p className={`mt-4 text-lg leading-8 ${isDark ? "text-zinc-400" : "text-zinc-700"}`}>
                My goal is to keep growing as a developer by building intuitive products, learning new tools, and contributing to meaningful projects that make an impact.
              </p>
            </div>

            <div className="mt-10 flex-1 lg:mt-0">
              <div className="relative mx-auto flex h-[280px] w-full max-w-[320px] items-center justify-center overflow-hidden rounded-[2rem] bg-gradient-to-br from-sky-800/40 via-blue-600/25 to-cyan-600/20 shadow-2xl shadow-blue-900/20">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(255,255,255,0.35),_transparent_40%)]" />
                <div className="absolute h-24 w-24 animate-bounce rounded-full bg-white/20 blur-2xl" />
                <div className="relative flex h-40 w-40 items-center justify-center rounded-full border border-white/20 bg-white/10 backdrop-blur-xl">
                  <div className="text-5xl font-semibold text-white">⌘</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section
          id="projects"
          className={`relative min-h-[100vh] overflow-hidden bg-gradient-to-br ${projectSectionClasses} px-[6rem] py-[4rem] transition-colors duration-300`}
        >
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(59,130,246,0.28),_transparent_40%),radial-gradient(circle_at_bottom_right,_rgba(59,130,246,0.2),_transparent_35%)]" />
          <div className="relative mx-auto flex min-h-[100vh] max-w-6xl flex-col justify-center">
            <p className={`mb-4 text-sm uppercase tracking-[0.3em] ${isDark ? "text-zinc-400" : "text-zinc-600"}`}>Selected Work</p>
            <h2 className={`text-3xl font-semibold sm:text-4xl ${isDark ? "text-white" : "text-zinc-900"}`}>Projects</h2>
            <div className="mt-8 grid gap-6 lg:grid-cols-2">
              <a
                className="group rounded-2xl border border-white/10 bg-white/10 p-6 backdrop-blur transition duration-300 hover:-translate-y-1 hover:bg-white/15"
                href="http://localhost:3001"
                target="My First Portfolio"
                rel="noopener noreferrer"
              >
                <h3 className={`text-xl font-medium ${isDark ? "text-white" : "text-zinc-900"}`}>My First Portfolio</h3>
                <p className={`mt-3 text-sm leading-7 ${isDark ? "text-zinc-300" : "text-zinc-700"}`}>
                  This website was my first step into the world of web development. It showcases my skills and projects, and serves as a personal branding tool.
                </p>
              </a>

              <a
                className="group rounded-2xl border border-white/10 bg-white/10 p-6 backdrop-blur transition duration-300 hover:-translate-y-1 hover:bg-white/15"
                href="http://localhost:3000"
                target="Tik-Tak-Toe"
                rel="noopener noreferrer"
              >
                <h3 className={`text-xl font-medium ${isDark ? "text-white" : "text-zinc-900"}`}>Tik-Tak-Toe</h3>
                <p className={`mt-3 text-sm leading-7 ${isDark ? "text-zinc-300" : "text-zinc-700"}`}>
                  This is my first actual project, a simple yet fun game built with React featuring the classic Tik-Tak-Toe game. It demonstrates my ability to create interactive applications and manage state effectively.
                </p>
              </a>
            </div>
          </div>
        </section>

        <section
          id="skills"
          className={`relative min-h-[100vh] overflow-hidden bg-gradient-to-br ${skillsSectionClasses} px-[6rem] py-[4rem] transition-colors duration-300`}
        >
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(59,130,246,0.16),_transparent_35%),radial-gradient(circle_at_bottom_right,_rgba(59,130,246,0.18),_transparent_35%)]" />
          <div className="relative mx-auto flex min-h-[100vh] max-w-6xl flex-col justify-center">
            <p className={`mb-4 text-sm uppercase tracking-[0.3em] ${isDark ? "text-zinc-400" : "text-zinc-600"}`}>Core Strengths</p>
            <h3 className={`text-3xl font-semibold sm:text-4xl ${isDark ? "text-white" : "text-zinc-900"}`}>Skills</h3>
            <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
              {[
                "React",
                "Next.js",
                "TypeScript",
                "Tailwind CSS",
                "Accessibility",
                "UI Design",
              ].map((s) => (
                <div
                  key={s}
                  className={`flex h-32 items-center justify-center rounded-2xl border text-lg font-medium shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-md ${skillsCardClasses}`}
                >
                  {s}
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer
        id="contact"
        className={`relative min-h-[100vh] overflow-hidden bg-gradient-to-br ${contactSectionClasses} px-[6rem] py-[4rem] transition-colors duration-300`}
      >
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(59,130,246,0.18),_transparent_35%),radial-gradient(circle_at_bottom_right,_rgba(59,130,246,0.16),_transparent_35%)]" />
        <div className="relative mx-auto flex min-h-[100vh] max-w-6xl flex-col justify-center lg:flex-row lg:items-center lg:gap-12">
          <div className="max-w-2xl text-center lg:text-left">
            <p className={`mb-4 text-sm uppercase tracking-[0.3em] ${isDark ? "text-zinc-400" : "text-zinc-600"}`}>Let&apos;s Connect</p>
            <h2 className={`text-3xl font-semibold sm:text-4xl ${isDark ? "text-white" : "text-zinc-900"}`}>Contact</h2>
            <p className={`mt-5 text-lg leading-8 ${isDark ? "text-zinc-300" : "text-zinc-700"}`}>
              I&apos;m always open to new opportunities, collaborations, and meaningful projects.
            </p>
            <a
              href="mailto:ofodumkosisochukwu7@example.com"
              className="mt-8 inline-flex items-center rounded-full bg-sky-700 px-6 py-3 font-medium text-white transition duration-300 hover:-translate-y-1 hover:opacity-95"
            >
              Say Hello
            </a>
          </div>

          <form className={`mt-10 w-full max-w-xl rounded-2xl border p-6 shadow-lg backdrop-blur lg:mt-0 ${contactCardClasses}`}>
            <div className="grid gap-4">
              <input
                type="text"
                placeholder="Your Name"
                className="rounded-xl border border-zinc-200 bg-transparent px-4 py-3 outline-none ring-0 placeholder:text-zinc-500 dark:border-zinc-700"
              />
              <input
                type="email"
                placeholder="Your Email"
                className="rounded-xl border border-zinc-200 bg-transparent px-4 py-3 outline-none ring-0 placeholder:text-zinc-500 dark:border-zinc-700"
              />
              <textarea
                rows={5}
                placeholder="Your Message"
                className="rounded-xl border border-zinc-200 bg-transparent px-4 py-3 outline-none ring-0 placeholder:text-zinc-500 dark:border-zinc-700"
              />
              <button
                type="submit"
                className="rounded-full bg-sky-700 px-5 py-3 font-medium text-white transition duration-300 hover:-translate-y-1 hover:opacity-95"
              >
                Send Message
              </button>
            </div>
          </form>
        </div>
      </footer>
    </div>
  );
}

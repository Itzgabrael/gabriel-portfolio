
import gabrielImage from "../assets/gabriel.jpg";
import { TypeAnimation } from "react-type-animation";

function Hero() {
  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center px-6 pt-28 pb-16 bg-grid"
    >
      <div className="w-full max-w-7xl grid grid-cols-1 lg:grid-cols-2 items-center gap-12 lg:gap-16">

        {/* LEFT: Introduction */}
        <div className="max-w-xl text-center lg:text-left">
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-cyan-400">
            Software Development / Engineering Journey
          </p>

          <p className="text-cyan-400 text-xl mt-6">
            Hello, I'm
          </p>

          <h1 className="text-4xl md:text-5xl font-bold mt-2 leading-tight text-white">
            Ayeola Mayowa Gabriel
          </h1>

          <div className="mt-4 h-20 md:h-12 flex items-center justify-center lg:justify-start">
            <TypeAnimation
              sequence={[
                "Software Developer",
                2000,
                "Frontend Developer",
                2000,
                "React Developer",
                2000,
                "Aspiring Full Stack Developer",
                2000,
              ]}
              wrapper="h2"
              speed={50}
              repeat={Infinity}
              className="text-2xl md:text-3xl font-medium text-cyan-300"
            />
          </div>

          <p className="text-slate-300 text-lg mt-5 leading-8">
            I build responsive, modern web applications using React,
            JavaScript, and Tailwind CSS. I'm expanding my engineering
            skills through real projects while learning Java and
            exploring full-stack development.
          </p>

          <div className="mt-8 flex flex-wrap gap-4 justify-center lg:justify-start">
            <a
              href="#contact"
              className="inline-flex items-center justify-center rounded-lg bg-cyan-400 px-6 py-3 font-semibold text-slate-950 transition-colors duration-200 hover:bg-cyan-300"
            >
              Let's Connect
            </a>

            <button
              type="button"
              disabled
              title="CV coming soon"
              aria-label="CV download is not available yet"
              className="inline-flex cursor-not-allowed items-center justify-center rounded-lg border border-slate-600 px-6 py-3 font-semibold text-slate-500"
            >
              CV Coming Soon
            </button>
          </div>
        </div>

        {/* RIGHT: Engineering Overview */}
        <div className="w-full max-w-lg mx-auto lg:ml-auto">
          <div className="overflow-hidden rounded-2xl border border-cyan-400/20 bg-slate-950/80 shadow-2xl shadow-cyan-950/20">

            {/* Panel Header */}
            <div className="flex items-center justify-between gap-4 border-b border-slate-700 px-5 py-4">
              <div>
                <p className="text-xs font-mono uppercase tracking-widest text-cyan-400">
                  Developer Overview
                </p>
                <p className="mt-1 text-sm text-slate-400">
                  Profile / 001
                </p>
              </div>

              <span className="rounded-full border border-cyan-400/20 bg-cyan-400/10 px-3 py-1 text-xs font-medium text-cyan-300">
                In Progress
              </span>
            </div>

            {/* Profile */}
            <div className="flex items-center gap-4 border-b border-slate-800 p-5">
              <img
                src={gabrielImage}
                alt="Ayeola Mayowa Gabriel"
                className="h-20 w-20 shrink-0 rounded-xl border border-cyan-400/30 object-cover object-[center_5%]"
              />

              <div className="min-w-0">
                <h2 className="text-xl font-bold text-white">
                  Ayeola Gabriel
                </h2>
                <p className="mt-1 text-sm text-slate-400">
                  Computer Science Student
                </p>
                <p className="mt-2 text-xs font-mono text-cyan-300">
                  Building. Testing. Learning.
                </p>
              </div>
            </div>

            {/* Technical Details */}
            <div className="space-y-5 p-5">
              <div>
                <div className="flex items-center justify-between gap-3">
                  <h3 className="text-sm font-semibold text-slate-200">
                    Frontend
                  </h3>
                  <span className="text-xs font-mono text-cyan-400">
                    ACTIVE
                  </span>
                </div>
                <p className="mt-2 text-sm leading-6 text-slate-400">
                  React · JavaScript · Tailwind CSS · Responsive UI
                </p>
              </div>

              <div className="border-t border-slate-800 pt-4">
                <div className="flex items-center justify-between gap-3">
                  <h3 className="text-sm font-semibold text-slate-200">
                    Data & Services
                  </h3>
                  <span className="text-xs font-mono text-cyan-400">
                    PROJECTS
                  </span>
                </div>
                <p className="mt-2 text-sm leading-6 text-slate-400">
                  Firebase Authentication · Cloud Firestore · Storage
                </p>
              </div>

              <div className="border-t border-slate-800 pt-4">
                <div className="flex items-center justify-between gap-3">
                  <h3 className="text-sm font-semibold text-slate-200">
                    Current Focus
                  </h3>
                  <span className="text-xs font-mono text-blue-400">
                    LEARNING
                  </span>
                </div>
                <p className="mt-2 text-sm leading-6 text-slate-400">
                  Java · Backend Development · Full-Stack Engineering
                </p>
              </div>
            </div>

            {/* Panel Footer */}
            <div className="border-t border-slate-700 bg-slate-900/70 px-5 py-3">
              <p className="font-mono text-xs text-slate-500">
                SYSTEM_NOTE: Progress through real projects
              </p>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}

export default Hero;

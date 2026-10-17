import projects from "../data/projects";
function About() {
  const highlights = [
    {
      label: "Current Role",
      value: "Software Developer",
      detail: "Frontend-focused",
    },
    {
      label: "Core Stack",
      value: "React + JavaScript",
      detail: "Building web applications",
    },
    {
        label: "Projects",
        value: `${projects.length}`,
        detail: "Projects in my portfolio",
    },
    
    {
      label: "Expanding Into",
      value: "Java + Backend",
      detail: "Growing toward full-stack",
    },
  ];

  const technologies = [
    "React",
    "JavaScript",
    "Tailwind CSS",
    "Java",
    "Firebase",
    "Git & GitHub",
  ];

  return (
    <section
      id="about"
      className="bg-slate-900 px-6 py-20 text-white sm:px-8 lg:py-28"
    >
      <div className="mx-auto max-w-7xl">
        {/* Section Heading */}
        <div className="mb-12">
          <p className="font-mono text-xs uppercase tracking-[0.25em] text-cyan-400">
            Profile / 002
          </p>

          <h2 className="mt-3 text-4xl font-bold tracking-tight sm:text-5xl">
            About <span className="text-cyan-400">Me</span>
          </h2>

          <p className="mt-4 max-w-2xl leading-7 text-slate-400">
            A little about who I am, what I build, and where I'm heading.
          </p>
        </div>

        {/* Main About Layout */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          {/* Introduction */}
          <div className="rounded-2xl border border-cyan-400/15 bg-slate-950/70 p-6 sm:p-8 lg:col-span-2">
            <p className="font-mono text-sm text-cyan-400">
              HELLO, I'M
            </p>

            <h3 className="mt-3 text-3xl font-bold sm:text-4xl">
              Ayeola Mayowa Gabriel
            </h3>

            <p className="mt-2 text-lg text-slate-400">
              Computer Science Student & Software Developer
            </p>

            <div className="mt-7 space-y-5 leading-8 text-slate-300">
              <p>
                I'm a Computer Science student who enjoys turning ideas into
                clean, modern, and responsive web applications. I learn best
                by building real projects, testing what I create, and
                improving through feedback and problem-solving.
              </p>

              <p>
                My current focus is frontend development with React,
                JavaScript, and Tailwind CSS. I've also worked with Firebase
                Authentication, Cloud Firestore, and Storage while building
                projects such as Just Recipes and LiteLife.
              </p>

              <p>
                I'm expanding my knowledge of Java and backend development
                as I work toward full-stack engineering. Beyond web
                development, I'm interested in game development and enjoy
                collaborating with others to learn, solve problems, and
                build useful software.
              </p>
            </div>

            {/* Technology Tags */}
            <div className="mt-8">
              <p className="mb-3 font-mono text-xs uppercase tracking-widest text-slate-500">
                Technologies & Tools
              </p>

              <div className="flex flex-wrap gap-2">
                {technologies.map((technology) => (
                  <span
                    key={technology}
                    className="rounded-lg border border-cyan-400/20 bg-cyan-400/5 px-3 py-2 text-sm font-medium text-cyan-200"
                  >
                    {technology}
                  </span>
                ))}
              </div>
            </div>

            {/* Action Links */}
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#projects"
                className="inline-flex items-center justify-center rounded-lg bg-cyan-400 px-5 py-3 font-semibold text-slate-950 transition-colors duration-200 hover:bg-cyan-300"
              >
                View My Projects
              </a>

              <a
                href="#contact"
                className="inline-flex items-center justify-center rounded-lg border border-slate-600 px-5 py-3 font-semibold text-slate-200 transition-colors duration-200 hover:border-cyan-400 hover:text-cyan-300"
              >
                Get In Touch
              </a>
            </div>
          </div>

          {/* Developer Overview */}
          <aside className="rounded-2xl border border-slate-700/80 bg-slate-950/70 p-6 sm:p-8">
            <div className="flex items-center justify-between gap-3 border-b border-slate-800 pb-4">
              <h3 className="font-mono text-sm uppercase tracking-wider text-cyan-400">
                Development Profile
              </h3>

              <span className="rounded-full border border-cyan-400/20 bg-cyan-400/10 px-2.5 py-1 text-xs text-cyan-300">
                Evolving
              </span>
            </div>

            <div className="mt-2 divide-y divide-slate-800">
              {highlights.map((item) => (
                <div key={item.label} className="py-5">
                  <p className="font-mono text-xs uppercase tracking-wider text-slate-500">
                    {item.label}
                  </p>

                  <p className="mt-2 text-lg font-semibold text-white">
                    {item.value}
                  </p>

                  <p className="mt-1 text-sm leading-6 text-slate-400">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-2 rounded-xl border border-blue-400/15 bg-blue-400/5 p-4">
              <p className="font-mono text-xs uppercase tracking-wider text-blue-300">
                Personal Principle
              </p>

              <p className="mt-2 leading-7 text-slate-300">
                Build with purpose. Test with care. Keep learning.
              </p>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}

export default About;

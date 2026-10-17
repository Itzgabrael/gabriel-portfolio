
import {
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaReact,
  FaJava,
  FaGitAlt,
} from "react-icons/fa";
import { SiFirebase, SiTailwindcss } from "react-icons/si";

function Skills() {
  const skillGroups = [
    {
      id: "frontend",
      number: "01",
      title: "Frontend Development",
      status: "PRIMARY FOCUS",
      description:
        "Building responsive interfaces and interactive web applications.",
      skills: [
        {
          icon: <FaHtml5 aria-hidden="true" />,
          name: "HTML5",
          description: "Semantic web structure",
        },
        {
          icon: <FaCss3Alt aria-hidden="true" />,
          name: "CSS3",
          description: "Responsive layouts and styling",
        },
        {
          icon: <FaJs aria-hidden="true" />,
          name: "JavaScript",
          description: "Web logic and interactivity",
        },
        {
          icon: <FaReact aria-hidden="true" />,
          name: "React",
          description: "Reusable, component-based interfaces",
        },
        {
          icon: <SiTailwindcss aria-hidden="true" />,
          name: "Tailwind CSS",
          description: "Utility-first styling",
        },
      ],
    },
    {
      id: "data-services",
      number: "02",
      title: "Data & Services",
      status: "PROJECT EXPERIENCE",
      description:
        "Working with cloud services to support application functionality.",
      skills: [
        {
          icon: <SiFirebase aria-hidden="true" />,
          name: "Firebase",
          description: "Authentication and cloud data services",
        },
      ],
    },
    {
      id: "development-tools",
      number: "03",
      title: "Development Tools",
      status: "WORKFLOW",
      description:
        "Tools that support source control and collaborative development.",
      skills: [
        {
          icon: <FaGitAlt aria-hidden="true" />,
          name: "Git & GitHub",
          description: "Version control and code collaboration",
        },
      ],
    },
    {
      id: "learning",
      number: "04",
      title: "Currently Learning",
      status: "IN PROGRESS",
      description:
        "Expanding my programming knowledge toward backend and full-stack development.",
      skills: [
        {
          icon: <FaJava aria-hidden="true" />,
          name: "Java",
          description: "Object-oriented programming fundamentals",
        },
      ],
    },
  ];

  return (
    <section
      id="skills"
      className="bg-slate-900 px-6 py-20 text-white sm:px-8 lg:py-28"
    >
      <div className="mx-auto max-w-7xl">
        {/* Section Heading */}
        <div className="mb-12">
          <p className="font-mono text-xs uppercase tracking-[0.25em] text-cyan-400">
            Technical Profile / 003
          </p>

          <h2 className="mt-3 text-4xl font-bold tracking-tight sm:text-5xl">
            Skills & <span className="text-cyan-400">Technologies</span>
          </h2>

          <p className="mt-4 max-w-2xl leading-7 text-slate-400">
            The technologies I use to build applications, the tools that
            support my workflow, and the skills I'm developing next.
          </p>
        </div>

        {/* Skill Categories */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {skillGroups.map((group) => (
            <article
              key={group.id}
              className="rounded-2xl border border-slate-700/80 bg-slate-950/70 p-6 transition-colors duration-200 hover:border-cyan-400/40 sm:p-7 motion-reduce:transition-none"
            >
              {/* Category Header */}
              <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-800 pb-5">
                <div>
                  <p className="font-mono text-xs text-cyan-400">
                    CATEGORY / {group.number}
                  </p>

                  <h3 className="mt-2 text-xl font-bold sm:text-2xl">
                    {group.title}
                  </h3>
                </div>

                <span className="rounded-full border border-cyan-400/20 bg-cyan-400/5 px-3 py-1.5 font-mono text-[10px] tracking-wider text-cyan-300">
                  {group.status}
                </span>
              </div>

              <p className="mt-4 text-sm leading-6 text-slate-400">
                {group.description}
              </p>

              {/* Individual Skills */}
              <div className="mt-5 space-y-3">
                {group.skills.map((skill) => (
                  <div
                    key={skill.name}
                    className="flex items-start gap-4 rounded-xl border border-slate-800 bg-slate-900/70 p-4"
                  >
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-cyan-400/15 bg-cyan-400/5 text-2xl text-cyan-300">
                      {skill.icon}
                    </div>

                    <div className="min-w-0">
                      <h4 className="font-semibold text-slate-100">
                        {skill.name}
                      </h4>

                      <p className="mt-1 text-sm leading-6 text-slate-400">
                        {skill.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </article>
          ))}
        </div>

        {/* Closing Note */}
        <div className="mt-8 rounded-xl border border-blue-400/15 bg-blue-400/5 p-5 sm:p-6">
          <p className="font-mono text-xs uppercase tracking-widest text-blue-300">
            Development Mindset
          </p>

          <p className="mt-2 leading-7 text-slate-300">
            Building real projects, testing solutions, and learning
            continuously are central to how I develop my skills.
          </p>
        </div>
      </div>
    </section>
  );
}

export default Skills;

function LearningJourney() {
  const milestones = [
    {
      number: "01",
      status: "FOUNDATION",
      title: "Frontend Foundations",
      description:
        "Developing a strong foundation in HTML, CSS, JavaScript, and React while learning to build responsive and interactive user interfaces.",
      technologies: ["HTML", "CSS", "JavaScript", "React"],
    },
    {
      number: "02",
      status: "PROJECT EXPERIENCE",
      title: "Building Real Projects",
      description:
        "Applying my knowledge through projects such as Just Recipes and LiteLife, improving my ability to structure applications and solve practical problems.",
      technologies: ["React", "Tailwind CSS", "Firebase", "Git"],
    },
    {
      number: "03",
      status: "IN PROGRESS",
      title: "Expanding My Programming Skills",
      description:
        "Learning Java and strengthening my understanding of programming fundamentals, object-oriented programming, and problem-solving.",
      technologies: ["Java", "OOP", "Problem-Solving"],
    },
    {
      number: "04",
      status: "NEXT DIRECTION",
      title: "Growing Toward Full-Stack",
      description:
        "Building on my frontend experience to understand backend development, application architecture, and how different parts of a software system work together.",
      technologies: ["Backend Development", "APIs", "Full-Stack"],
    },
  ];

  return (
    <section
      id="journey"
      className="bg-slate-950 px-6 py-20 text-white sm:px-8 lg:py-28"
    >
      <div className="mx-auto max-w-7xl">
        {/* Section Heading */}
        <div className="mb-12">
          <p className="font-mono text-xs uppercase tracking-[0.25em] text-cyan-400">
            Development Path / 005
          </p>

          <h2 className="mt-3 text-4xl font-bold tracking-tight sm:text-5xl">
            My Learning{" "}
            <span className="text-cyan-400">Journey</span>
          </h2>

          <p className="mt-4 max-w-2xl leading-7 text-slate-400">
            Every project is an opportunity to learn, solve problems, and
            develop the skills needed to build better software.
          </p>
        </div>

        {/* Journey Timeline */}
        <div className="relative grid grid-cols-1 gap-6 md:grid-cols-2">
          {milestones.map((milestone) => (
            <article
              key={milestone.number}
              className="rounded-2xl border border-slate-700/80 bg-slate-900/70 p-6 transition-colors duration-200 hover:border-cyan-400/40 motion-reduce:transition-none sm:p-8"
            >
              {/* Milestone Header */}
              <div className="flex items-start justify-between gap-4">
                <span className="font-mono text-3xl font-bold text-cyan-400/70">
                  {milestone.number}
                </span>

                <span className="rounded-full border border-cyan-400/20 bg-cyan-400/5 px-3 py-1.5 font-mono text-[10px] tracking-wider text-cyan-300">
                  {milestone.status}
                </span>
              </div>

              {/* Milestone Content */}
              <h3 className="mt-6 text-xl font-bold sm:text-2xl">
                {milestone.title}
              </h3>

              <p className="mt-4 leading-7 text-slate-400">
                {milestone.description}
              </p>

              {/* Related Technologies */}
              <div className="mt-6 flex flex-wrap gap-2">
                {milestone.technologies.map((technology) => (
                  <span
                    key={technology}
                    className="rounded-lg border border-slate-700 bg-slate-950 px-3 py-1.5 text-sm text-slate-300"
                  >
                    {technology}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>

        {/* Closing Statement */}
        <div className="mt-8 rounded-xl border border-blue-400/15 bg-blue-400/5 p-5 sm:p-6">
          <p className="font-mono text-xs uppercase tracking-widest text-blue-300">
            Guiding Principle
          </p>

          <p className="mt-2 leading-7 text-slate-300">
            Learn the fundamentals. Build practical solutions. Understand
            the systems behind the code.
          </p>
        </div>
      </div>
    </section>
  );
}

export default LearningJourney;
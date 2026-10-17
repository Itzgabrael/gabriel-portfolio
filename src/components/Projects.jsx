import projects from "../data/projects";

function Projects() {
  return (
    <section
      id="projects"
      className="bg-slate-900 px-6 py-20 text-white sm:px-8 lg:py-28"
    >
      <div className="mx-auto max-w-7xl">
        {/* Section Heading */}
        <div className="mb-12">
          <p className="font-mono text-xs uppercase tracking-[0.25em] text-cyan-400">
            Selected Work / 004
          </p>

          <h2 className="mt-3 text-4xl font-bold tracking-tight sm:text-5xl">
            Projects & <span className="text-cyan-400">Applications</span>
          </h2>

          <p className="mt-4 max-w-2xl leading-7 text-slate-400">
            A selection of projects I've built while developing my software
            development skills through practical work.
          </p>
        </div>

        {/* Project Grid */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {projects.map((project) => (
            <article
              key={project.name}
              className="group overflow-hidden rounded-2xl border border-slate-700/80 bg-slate-950/70 shadow-xl shadow-slate-950/20 transition-all duration-300 hover:-translate-y-1 hover:border-cyan-400/40 motion-reduce:transition-none"
            >
              {/* Project Image */}
              <div className="aspect-video overflow-hidden border-b border-slate-800 bg-slate-950">
                <img
                  src={project.image}
                  alt={`${project.name} project preview`}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.02] motion-reduce:transition-none"
                />
              </div>

              {/* Project Content */}
              <div className="p-6 sm:p-7">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <p className="font-mono text-xs uppercase tracking-wider text-cyan-400">
                      Project
                    </p>

                    <h3 className="mt-2 text-2xl font-bold sm:text-3xl">
                        {project.name === "Just Recipes" ? (
                            <>
                            Just <span className="text-green-500">Recipes</span>
                            </>
                            ) : (
                                project.name)}
                                </h3>
                  </div>

                  <span className="rounded-full border border-cyan-400/20 bg-cyan-400/5 px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-cyan-300">
                    Built
                  </span>
                </div>

                <p className="mt-4 leading-7 text-slate-300">
                  {project.description}
                </p>

                {/* Technologies */}
                <div className="mt-6">
                  <p className="mb-3 font-mono text-xs uppercase tracking-widest text-slate-500">
                    Technologies
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {project.tech.map((technology) => (
                      <span
                        key={technology}
                        className="rounded-lg border border-cyan-400/20 bg-cyan-400/5 px-3 py-1.5 text-sm text-cyan-200"
                      >
                        {technology}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Project Links */}
                <div className="mt-7 flex flex-wrap gap-3">
                  {project.live && (
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center rounded-lg bg-cyan-400 px-5 py-3 font-semibold text-slate-950 transition-colors duration-200 hover:bg-cyan-300 focus-visible:outline-2 focus-visible:outline-cyan-400 focus-visible:outline-offset-2"
                    >
                      Live Demo
                    </a>
                  )}

                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center rounded-lg border border-slate-600 px-5 py-3 font-semibold text-slate-200 transition-colors duration-200 hover:border-cyan-400 hover:text-cyan-300 focus-visible:outline-2 focus-visible:outline-cyan-400 focus-visible:outline-offset-2"
                    >
                      GitHub
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;
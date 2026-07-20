function Projects(){
    const projects=[
        {
            name:"Just Recipes",
            description:"A recipe web application where users can discover, save, and upload their favorite recipes.",
            tech:"React • JavaScript • CSS • Firebase",
            image:"/recipes.png",
            live:"#",
            github:"#"
        },
        {
        name:"LiteLife",
        description:"A health tips platform designed to help users discover, save, and explore useful health information across different categories.",
        tech:"Html • CSS • JavaScript • Firebase",
        image:"/Litelife.png",
        live:"#",
        github:"#"
        }
    ]
    return(
        <section id="projects" className="min-h-screen bg-slate-900 text-white px-10 py-20">
            <h1 className="text-5xl font-bold text-cyan-300 text-center mb-8">My Projects</h1>
            <p className="text-2xl font-semibold text-gray-500 text-center mb-14">Here are some of the projects I've worked on. Each one taught me something new and helped me grow as a developer.</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                {projects.map((project)=>(
                    <div key={project.name}
                    className="bg-slate-950 bg-grid rounded-xl overflow-hidden border border-slate-700 hover:scale-105 transition duration-300">
                        <img 
                        src="{project.image}"
                        alt="{project.name}"
                        className="w-full h-48 sm:h-56 object-cover"
                        />
                        <div className="p-6">
                            <h2 className="text-3xl font-bold mb-4">
                                {project.name}
                            </h2>
                            <p className="text-gray-300 mb-4">
                                {project.description}
                            </p>
                            <p className="text-cyan-300 mb-5">
                                {project.tech}
                            </p>
                            <div className="flex gap-4">
                                <a 
                                href="{project.live}"
                                className="bg-cyan-500 px-5 py-3 rounded-lg hover:bg-cyan-900">
                                    Live Demo
                                </a>
                                 <a
                  href={project.github}
                  className="border border-cyan-400 px-5 py-3 rounded-lg hover:bg-cyan-400 hover:text-slate-900"
                >
                  GitHub
                </a>
                            </div>
                        </div>
                        </div>
                ))
                }
            </div>
        </section>
    );
}
export default Projects
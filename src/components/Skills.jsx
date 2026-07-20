import {
    FaHtml5,
    FaCss3Alt,
    FaJs,
    FaReact,
    FaJava,
    FaGitAlt,
} from "react-icons/fa";
import {SiFirebase, SiTailwindcss} from "react-icons/si";
function Skills(){
    const skills = [
  {
    icon:<FaHtml5/>,
    name: "HTML5",
    description: "Structure of websites",
  },
  {
    icon:<FaCss3Alt/>,
    name: "CSS3",
    description: "Responsive and modern styling",
  },
  {
    icon:<FaJs/>,
    name: "JavaScript",
    description: "Interactivity and web logic",
  },
  {
    icon:<FaReact/>,
    name: "React",
    description: "Component-based User Interface",
  },
  {
    icon:<SiTailwindcss/>,
    name: "Tailwind CSS",
    description: "Utility-first CSS framework",
  },
  {
    icon:<FaJava/>,
    name: "Java",
    description: "Backend and object-oriented programming",
  },
  {
    icon:<FaGitAlt/>,
    name: "Git & GitHub",
    description: "Version control and collaboration",
  },
  {
    icon:<SiFirebase/>,
    name: "Firebase",
    description: "Cloud database and user authentication",
  },
];
    return(
         <section id="skills" className="min-h-screen bg-slate-900 text-white px-10 py-20">

      <h1 className="text-5xl font-bold text-cyan-300 text-center mb-16">
        My Skills
      </h1>

    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
{skills.map((skill) => (
  <div
    key={skill.name}
    className="group bg-slate-800 p-6 rounded-xl text-center hover:bg-cyan-500 hover:scale-105 transition duration-300 shadow-lg"
  >
    <div className="text-4xl text-cyan-400 mb-2 group-hover:scale-110 transition duration-300">{skill.icon}</div>
    <h2 className="text-2xl font-bold">{skill.name}</h2>

    <p className="mt-4 text-gray-300 group-hover:text-white transition">
      {skill.description}
    </p>
  </div>
))}
</div>
    </section>
    );
}
export default Skills;
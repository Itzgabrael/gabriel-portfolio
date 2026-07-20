import{
    FaEnvelope,
    FaGithub,
    FaLinkedin,
}from "react-icons/fa";
function Footer() {
  return (
    <footer className="bg-slate-950 bg-grid text-white px-10 py-8">

      <div className="flex flex-col md:flex-row justify-between items-center gap-4">

        <h2 className="text-2xl font-bold text-cyan-300">
         Ayeola Gabriel
        </h2>

        <p className="text-gray-400 text-center">
          Frontend developer learning, building, and growing every day.
        </p>

       
            <p className="mb-4 flex items-center gap-3">
             <FaGithub className="text-cyan-400"></FaGithub>
          <a
            href="https://github.com/Itzgabrael"
            target="_blank"
            rel="noreferrer"
            className="text-gray-400 hover:text-cyan-300 transition"
          >
            GitHub
          </a>
          </p>
          <p className="mb-4 flex items-center gap-3">
           <FaEnvelope className="text-cyan-400"></FaEnvelope>
          <a
            href="mailto:ayeolamayowa8@gmail.com"
            className="text-gray-400 hover:text-cyan-300 transition"
          >
            Email
          </a>
          </p>
          <p className="mb-4 flex items-center gap-3">
          <FaLinkedin className="text-cyan-400"></FaLinkedin>
          <a 
          href="https://www.linkedin.com/in/ayeola-mayowa-68a365216"
          target="_blank"
          rel="noreferrer"
          className="text-gray-400 hover:text-cyan-300 transition">
            LinkedIn
          </a>
          </p>


      </div>

      <div className="border-t border-gray-700 mt-6 pt-5 text-center">

        <p className="text-gray-500 text-sm">
          &copy; 2026 Gabriel. All rights reserved.
        </p>

      </div>

    </footer>
  );
}

export default Footer;
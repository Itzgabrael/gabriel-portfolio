import { useState } from "react";
import { FaBars, FaTimes } from "react-icons/fa";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 w-full z-50 flex flex-wrap justify-between items-center px-10 py-6 bg-slate-950 text-white bg-grid">

      <h1 className="text-3xl font-bold text-blue-600">
        Ayeola
      </h1>

      {/* Desktop Menu */}
      <ul className="hidden md:flex gap-8 font-medium">
        <li> <a href="#home" className="hover:text-cyan-400 cursor-pointer">Home</a></li>
        <li> <a href="#about" className="hover:text-cyan-400 cursor-pointer">About</a></li>
        <li> <a href="#skills" className="hover:text-cyan-400 cursor-pointer">Skills</a></li>
        <li> <a href="#projects" className="hover:text-cyan-400 cursor-pointer">Projects</a></li>
        <li> <a href="#contact" className="hover:text-cyan-400 cursor-pointer">Contact</a></li>
      </ul>

      {/* Mobile Menu Button */}
      <button
        className="md:hidden text-2xl text-cyan-400"
        onClick={() => setMenuOpen(!menuOpen)}
      >
        {menuOpen ? <FaTimes /> : <FaBars />}
      </button>

      {/* Mobile Menu */}
      {menuOpen && (
        <ul className="w-full flex flex-cols items-center gap-6 mt-6 md-hidden">
          <li> <a href="#home" onClick={()=>setMenuOpen(false)} className="hover:text-cyan-400 cursor-pointer">Home</a></li>
          <li> <a href="#about" onClick={()=>setMenuOpen(false)} className="hover:text-cyan-400 cursor-pointer">About</a></li>
          <li> <a href="#skills" onClick={()=>setMenuOpen(false)} className="hover:text-cyan-400 cursor-pointer">Skills</a></li>
          <li> <a href="#projects" onClick={()=>setMenuOpen(false)} className="hover:text-cyan-400 cursor-pointer">Projects</a></li>
          <li> <a href="#contact" onClick={()=>setMenuOpen(false)} className="hover:text-cyan-400 cursor-pointer">Contact</a></li>
        </ul>
      )}

    </nav>
  );
}
export default Navbar;
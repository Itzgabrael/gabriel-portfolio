
import { useState } from "react";
import { FaBars, FaTimes } from "react-icons/fa";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const navLinks = [
    { label: "Home", href: "#home" },
    { label: "About", href: "#about" },
    { label: "Skills", href: "#skills" },
    { label: "Projects", href: "#projects" },
    { label: "Contact", href: "#contact" },
  ];

  return (
    <nav
      aria-label="Main navigation"
      className="fixed inset-x-0 top-0 z-50 flex flex-wrap items-center justify-between gap-y-3 border-b border-cyan-400/15 bg-slate-950/95 px-6 py-4 text-white shadow-lg shadow-slate-950/20 backdrop-blur-md bg-grid md:px-10 md:py-5"
    >
      {/* Brand */}
      <a
        href="#home"
        className="text-2xl font-bold tracking-wide text-blue-500 transition-colors duration-200 hover:text-cyan-400 md:text-3xl"
      >
        Ayeola<span className="text-cyan-400">.</span>
      </a>

      {/* Desktop Navigation */}
      <ul className="hidden items-center gap-8 font-medium md:flex">
        {navLinks.map((link) => (
          <li key={link.href}>
            <a
              href={link.href}
              className="text-slate-300 transition-colors duration-200 hover:text-cyan-400"
            >
              {link.label}
            </a>
          </li>
        ))}
      </ul>

      {/* Mobile Menu Button */}
      <button
        type="button"
        className="rounded-md p-2 text-2xl text-cyan-400 transition-colors duration-200 hover:bg-slate-800 hover:text-white md:hidden"
        onClick={() => setMenuOpen((previous) => !previous)}
        aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
        aria-expanded={menuOpen}
        aria-controls="mobile-navigation"
      >
        {menuOpen ? (
          <FaTimes aria-hidden="true" />
        ) : (
          <FaBars aria-hidden="true" />
        )}
      </button>

      {/* Mobile Navigation */}
      <ul
        id="mobile-navigation"
        className={`${menuOpen ? "flex" : "hidden"} w-full flex-col items-center gap-5 border-t border-slate-700/70 pt-5 md:hidden`}
      >
        {navLinks.map((link) => (
          <li key={link.href}>
            <a
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="block py-1 font-medium text-slate-300 transition-colors duration-200 hover:text-cyan-400"
            >
              {link.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export default Navbar;

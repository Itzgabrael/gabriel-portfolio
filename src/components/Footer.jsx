import {
  FaEnvelope,
  FaGithub,
  FaLinkedin,
} from "react-icons/fa";

function Footer() {
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    {
      label: "GitHub",
      href: "https://github.com/Itzgabrael",
      icon: <FaGithub aria-hidden="true" />,
      external: true,
    },
    {
      label: "Email",
      href: "mailto:ayeolamayowa8@gmail.com",
      icon: <FaEnvelope aria-hidden="true" />,
      external: false,
    },
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/ayeola-mayowa-68a365216",
      icon: <FaLinkedin aria-hidden="true" />,
      external: true,
    },
  ];

  return (
    <footer className="border-t border-cyan-400/15 bg-slate-950 px-6 py-10 text-white sm:px-8">
      <div className="mx-auto max-w-7xl">
        {/* Main Footer Content */}
        <div className="flex flex-col items-center justify-between gap-8 text-center md:flex-row md:text-left">
          {/* Brand */}
          <div>
            <a
              href="#home"
              className="text-2xl font-bold tracking-wide transition-colors hover:text-cyan-300 focus-visible:outline-2 focus-visible:outline-cyan-400 focus-visible:outline-offset-4"
            >
              Ayeola<span className="text-cyan-400">.</span>
            </a>

            <p className="mt-2 text-sm text-slate-400">
              Software Developer
            </p>
          </div>

          {/* Description */}
          <p className="max-w-sm leading-7 text-slate-400">
            Building, learning, and growing through practical software
            development.
          </p>

          {/* Social Links */}
          <nav aria-label="Footer links">
            <ul className="flex flex-wrap items-center justify-center gap-5">
              {socialLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    {...(link.external
                      ? {
                          target: "_blank",
                          rel: "noopener noreferrer",
                        }
                      : {})}
                    className="inline-flex items-center gap-2 text-slate-400 transition-colors hover:text-cyan-300 focus-visible:outline-2 focus-visible:outline-cyan-400 focus-visible:outline-offset-4"
                  >
                    <span className="text-lg">{link.icon}</span>
                    <span>{link.label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        {/* Copyright */}
        <div className="mt-8 border-t border-slate-800 pt-6 text-center">
          <p className="text-sm text-slate-500">
            &copy; {currentYear} Ayeola Gabriel. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
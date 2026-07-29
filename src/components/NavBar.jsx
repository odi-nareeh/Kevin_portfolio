import { useState, useEffect } from "react";
import { navLinks } from "../constants";
import { FiDownload, FiMenu, FiX } from "react-icons/fi";

const NavBar = () => {
  // Track if the user has scrolled down the page
  const [scrolled, setScrolled] = useState(false);
  // Track if the mobile CV menu dropdown is open
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const isScrolled = window.scrollY > 10;
      setScrolled(isScrolled);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className={`navbar ${scrolled ? "scrolled" : "not-scrolled"} relative`}>
      <div className="inner flex items-center justify-between w-full">
        <a href="#hero" className="logo">
          Kevin KIPKEMOI
        </a>

        {/* Desktop Main Navigation Links */}
        <nav className="desktop">
          <ul>
            {navLinks.map(({ link, name }) => (
              <li key={name} className="group">
                <a href={link}>
                  <span>{name}</span>
                  <span className="underline" />
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* Desktop + Mobile: "Contact me" stays visible everywhere */}
        <div className="flex items-center gap-2">
          <a href="#contact" className="contact-btn group">
            <div className="inner">
              <span className="whitespace-nowrap text-sm md:text-base">Contact me</span>
            </div>
          </a>

          {/* Desktop Only CV Buttons */}
          <a
            href="/KEVIN_KIPKEMOI_CVITAE-1.pdf"
            download
            className="contact-btn group hidden md:inline-flex"
          >
            <div className="inner flex items-center gap-2">
              <FiDownload />
              <span>Download CV</span>
            </div>
          </a>
          <a
            href="/KEVIN_KIPKEMOI_CVITAE-1.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="contact-btn group hidden md:inline-flex"
          >
            <div className="inner">
              <span>View CV</span>
            </div>
          </a>

          {/* Mobile Only: Hamburger Toggle Button */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="block md:hidden p-2 text-white text-2xl focus:outline-none"
            aria-label="Toggle CV Menu"
          >
            {menuOpen ? <FiX /> : <FiMenu />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Menu for CV Actions */}
{menuOpen && (
  <div className="absolute top-full left-0 w-full bg-transparent backdrop-blur-md p-4 flex flex-col gap-3 md:hidden z-50">
    <a
      href="/KEVIN_KIPKEMOI_CVITAE-1.pdf"
      download
      onClick={() => setMenuOpen(false)}
      className="contact-btn group w-full text-center"
    >
      <div className="inner flex items-center justify-center gap-2 py-3">
        <FiDownload />
        <span>Download CV</span>
      </div>
    </a>
    <a
      href="/KEVIN%20KIPKEMOI%20CV.pdf"
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => setMenuOpen(false)}
      className="contact-btn group w-full text-center"
    >
      <div className="inner flex items-center justify-center py-3">
        <span>View CV</span>
      </div>
    </a>
  </div>
)}
    </header>
  );
};

export default NavBar;
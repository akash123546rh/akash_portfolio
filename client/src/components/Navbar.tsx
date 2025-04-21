import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useTheme } from "./ThemeProvider";
import { useScrollspy } from "../hooks/useScrollspy";

export default function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const activeSection = useScrollspy([
    "hero",
    "skills",
    "projects",
    "contact"
  ], 100);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMobileMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen);
  };

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'py-2' : 'py-4'}`}>
      <nav className={`
        backdrop-blur-md 
        ${theme === 'dark' 
          ? 'bg-dark-card/70 shadow-[0_8px_32px_0_rgba(0,0,0,0.37)]' 
          : 'bg-light-card/70 shadow-[0_8px_32px_0_rgba(31,38,135,0.1)]'
        }
        py-4 px-6 md:px-16 flex justify-between items-center
      `}>
        <div className="font-poppins font-bold text-xl md:text-2xl">
          <a href="#hero" className="text-primary">
            Rakesh<span className="text-secondary">.</span>
          </a>
        </div>
        
        <div className="hidden md:flex space-x-8 font-medium">
          <a 
            href="#hero" 
            className={`hover:text-primary transition-colors ${activeSection === 'hero' ? 'text-primary font-semibold' : ''}`}
          >
            Home
          </a>
          <a 
            href="#skills" 
            className={`hover:text-primary transition-colors ${activeSection === 'skills' ? 'text-primary font-semibold' : ''}`}
          >
            Skills
          </a>
          <a 
            href="#projects" 
            className={`hover:text-primary transition-colors ${activeSection === 'projects' ? 'text-primary font-semibold' : ''}`}
          >
            Projects
          </a>
          <a 
            href="#contact" 
            className={`hover:text-primary transition-colors ${activeSection === 'contact' ? 'text-primary font-semibold' : ''}`}
          >
            Contact
          </a>
        </div>
        
        <div className="flex items-center space-x-4">
          <button 
            onClick={toggleTheme}
            className="p-2 rounded-full bg-light-card dark:bg-dark-card hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
            aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
          >
            {theme === "dark" ? (
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-sun"><circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/></svg>
            ) : (
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-moon"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>
            )}
          </button>
          
          <button 
            onClick={toggleMobileMenu}
            className="md:hidden p-2 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
            aria-label="Toggle mobile menu"
          >
            {mobileMenuOpen ? (
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-x"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>
            ) : (
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-align-justify"><line x1="3" x2="21" y1="6" y2="6"/><line x1="3" x2="21" y1="12" y2="12"/><line x1="3" x2="21" y1="18" y2="18"/></svg>
            )}
          </button>
        </div>
      </nav>
      
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className={`
              md:hidden backdrop-blur-md
              ${theme === 'dark' 
                ? 'bg-dark-card/70' 
                : 'bg-light-card/70'
              }
              mt-1 py-4 px-6 space-y-4 font-medium text-center
            `}
          >
            <a 
              href="#hero" 
              className={`block py-2 hover:text-primary transition-colors ${activeSection === 'hero' ? 'text-primary' : ''}`}
              onClick={() => setMobileMenuOpen(false)}
            >
              Home
            </a>
            <a 
              href="#skills" 
              className={`block py-2 hover:text-primary transition-colors ${activeSection === 'skills' ? 'text-primary' : ''}`}
              onClick={() => setMobileMenuOpen(false)}
            >
              Skills
            </a>
            <a 
              href="#projects" 
              className={`block py-2 hover:text-primary transition-colors ${activeSection === 'projects' ? 'text-primary' : ''}`}
              onClick={() => setMobileMenuOpen(false)}
            >
              Projects
            </a>
            <a 
              href="#contact" 
              className={`block py-2 hover:text-primary transition-colors ${activeSection === 'contact' ? 'text-primary' : ''}`}
              onClick={() => setMobileMenuOpen(false)}
            >
              Contact
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

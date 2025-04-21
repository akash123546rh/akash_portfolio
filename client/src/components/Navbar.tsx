import React, { useState } from 'react';
import { Link } from 'wouter';
import ThemeToggle from './ThemeToggle';
import { Button } from '@/components/ui/button';
import { Menu, X } from 'lucide-react';

const NAV_LINKS = [
  { href: '#home', label: 'Home' },
  { href: '#skills', label: 'Skills' },
  { href: '#education', label: 'Education' },
  { href: '#projects', label: 'Projects' },
  { href: '#contact', label: 'Contact' }
];

const Navbar: React.FC = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen);
  };

  const closeMobileMenu = () => {
    setMobileMenuOpen(false);
  };

  return (
    <header className="fixed w-full z-50 glass">
      <nav className="container mx-auto px-6 py-4 flex justify-between items-center">
        {/* Logo */}
        <Link href="/">
          <a className="font-heading font-bold text-2xl text-primary dark:text-primary">
            Rakesh<span className="text-slate-800 dark:text-white">.dev</span>
          </a>
        </Link>
        
        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center space-x-8">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="font-medium hover:text-primary dark:hover:text-primary transition-colors"
            >
              {link.label}
            </a>
          ))}
          
          <ThemeToggle />
        </div>
        
        {/* Mobile Menu Button */}
        <Button
          variant="ghost"
          size="icon"
          className="md:hidden"
          onClick={toggleMobileMenu}
          aria-label="Toggle mobile menu"
        >
          {mobileMenuOpen ? (
            <X className="h-6 w-6" />
          ) : (
            <Menu className="h-6 w-6" />
          )}
        </Button>
      </nav>
      
      {/* Mobile Menu */}
      <div className={`md:hidden bg-white dark:bg-slate-900 shadow-lg ${mobileMenuOpen ? 'block' : 'hidden'}`}>
        <div className="px-4 py-3 space-y-3">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="block font-medium hover:text-primary dark:hover:text-primary transition-colors"
              onClick={closeMobileMenu}
            >
              {link.label}
            </a>
          ))}
          
          <div className="flex items-center justify-between">
            <span>Dark Mode</span>
            <ThemeToggle isMobile />
          </div>
        </div>
      </div>
    </header>
  );
};

export default Navbar;

import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';

interface NavbarProps {
  currentView: 'home' | 'about';
  onNavigate: (view: 'home' | 'about') => void;
}

const Navbar: React.FC<NavbarProps> = ({ currentView, onNavigate }) => {
  const [isOpen, setIsOpen] = useState(false);

  const handleNavClick = (e: React.MouseEvent, href: string) => {
    e.preventDefault();
    setIsOpen(false);

    if (href === '#about') {
      onNavigate('about');
      return;
    }

    if (currentView === 'about') {
      onNavigate('home');
      setTimeout(() => {
        const element = document.querySelector(href);
        if (element) element.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    } else {
      const element = document.querySelector(href);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      } else if (href === '#') {
          window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    }
  };

  const navLinks = [
    { name: 'Expertise', href: '#programs' },
    { name: 'Work', href: '#showcase' },
    { name: 'About', href: '#about' },
    { name: 'Intelligence', href: '#ai-advisor' },
  ];

  return (
    <nav className="fixed top-0 w-full z-50 px-4 pt-4 pointer-events-none">
      <div className="max-w-7xl mx-auto flex items-center justify-between pointer-events-auto">
        {/* Logo Block */}
        <div 
          className="bg-white border-4 border-black px-4 py-2 shadow-neo cursor-pointer active:translate-x-[2px] active:translate-y-[2px] active:shadow-none transition-all"
          onClick={() => onNavigate('home')}
        >
          <span className="font-display font-black text-2xl tracking-tighter text-black">
            CDM<span className="text-neo-blue">OUM</span>
          </span>
        </div>
        
        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-4 bg-white border-4 border-black p-2 shadow-neo">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={(e) => handleNavClick(e, link.href)}
              className={`px-4 py-2 font-mono font-bold text-sm uppercase transition-all hover:bg-neo-yellow ${
                  (link.href === '#about' && currentView === 'about') ? 'bg-black text-white hover:bg-black hover:text-white' : 'text-black'
              }`}
            >
              {link.name}
            </a>
          ))}
        </div>

        {/* CTA Button */}
        <div className="hidden md:block pointer-events-auto">
            <button className="flex items-center gap-2 bg-neo-lime border-4 border-black px-6 py-3 font-display font-bold uppercase shadow-neo hover:shadow-none hover:translate-x-[5px] hover:translate-y-[5px] transition-all">
              Apply Now
              <ArrowUpRight size={20} className="stroke-[3px]" />
            </button>
        </div>
        
        {/* Mobile Toggle */}
        <div className="md:hidden pointer-events-auto">
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="bg-neo-pink border-4 border-black p-2 shadow-neo active:shadow-none active:translate-x-[2px] active:translate-y-[2px] transition-all"
          >
            {isOpen ? <X size={24} strokeWidth={3} /> : <Menu size={24} strokeWidth={3} />}
          </button>
        </div>
      </div>

      {/* Mobile menu overlay */}
      {isOpen && (
        <div className="fixed inset-0 top-0 bg-neo-yellow z-40 flex flex-col pt-32 px-6 md:hidden pointer-events-auto">
          <div className="space-y-6">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className="block text-5xl font-display font-black text-black border-b-4 border-black pb-2 hover:pl-4 transition-all"
              >
                {link.name}
              </a>
            ))}
            <a href="#" className="inline-block mt-8 px-8 py-4 bg-black text-white font-display font-bold text-xl shadow-neo border-4 border-white">
              Start Application
            </a>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
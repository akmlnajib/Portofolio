'use client';

import React, { useState, useEffect } from 'react';
import { useLanguage } from './LanguageProvider';
import { Home, User, Briefcase, GraduationCap, Code2, FolderOpen, Download } from 'lucide-react';

export const Navbar = () => {
  const { lang, setLang, t } = useLanguage();
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: t.nav.home, href: '#home', icon: Home },
    { name: t.nav.about, href: '#about', icon: User },
    { name: t.nav.experience, href: '#experience', icon: Briefcase },
    { name: t.nav.education, href: '#education', icon: GraduationCap },
    { name: t.nav.skills, href: '#skills', icon: Code2 },
    { name: t.nav.projects, href: '#projects', icon: FolderOpen },
  ];

  return (
    <header
      className={`fixed top-4 md:top-6 left-1/2 -translate-x-1/2 z-[9999] transition-all duration-300 w-[95%] md:w-[90%] max-w-[1100px] ${
        isScrolled ? 'py-2 md:py-3 px-3 md:px-6 bg-white/95 backdrop-blur-md' : 'py-3 md:py-4 px-4 md:px-8 bg-white/90 backdrop-blur-sm'
      } border-4 border-neo-black rounded-full shadow-[4px_4px_0px_#000] md:shadow-[8px_8px_0px_#000] flex items-center justify-between`}
    >
      <a href="#home" className="hidden sm:block font-heading font-bold text-xl md:text-2xl tracking-tighter hover:-translate-y-1 transition-transform">
        AKMAL.
      </a>

      {/* Nav Links */}
      <nav className="flex items-center gap-1 sm:gap-2 md:gap-6 font-medium text-sm">
        {navLinks.map((link) => {
          const Icon = link.icon;
          return (
            <a key={link.name} href={link.href} className="hover:text-neo-blue transition-colors p-2 md:p-0 flex items-center justify-center rounded-full md:rounded-none hover:bg-gray-100 md:hover:bg-transparent" title={link.name}>
              <span className="hidden lg:block">{link.name}</span>
              <Icon className="w-5 h-5 lg:hidden" strokeWidth={2.5} />
            </a>
          );
        })}
      </nav>

      <div className="flex items-center gap-2 md:gap-4">
        <div className="flex border-[2px] md:border-[3px] border-neo-black rounded-full p-0.5 overflow-hidden shadow-[2px_2px_0_#000] md:shadow-[4px_4px_0_#000] bg-white text-xs md:text-sm font-bold">
          <button
            onClick={() => setLang('en')}
            className={`px-2 md:px-3 py-1 rounded-full transition-all ${
              lang === 'en' ? 'bg-neo-yellow text-neo-black shadow-sm' : 'hover:bg-gray-100'
            }`}
          >
            EN
          </button>
          <button
            onClick={() => setLang('id')}
            className={`px-2 md:px-3 py-1 rounded-full transition-all ${
              lang === 'id' ? 'bg-neo-yellow text-neo-black shadow-sm' : 'hover:bg-gray-100'
            }`}
          >
            ID
          </button>
        </div>
        <a href="https://drive.usercontent.google.com/download?id=1zdYyTK4HstwYpJt6fNYJNFNy63X4Gn5t&export=download&authuser=0&confirm=t&uuid=569dc60c-6711-4a2f-9bac-39a4270b2956&at=ABswASbvrom2JTTjSsWyIMaI_aYY:1784091928599" className="neo-btn !py-1.5 !px-3 md:!py-2 md:!px-4 text-xs md:text-sm hidden sm:flex">
          {t.nav.resume}
        </a>
      </div>
    </header>
  );
};

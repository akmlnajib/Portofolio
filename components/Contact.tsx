'use client';

import React from 'react';
import { useLanguage } from './LanguageProvider';
import { Mail, Github, Linkedin, Download } from 'lucide-react';

export const Contact = () => {
  const { t } = useLanguage();

  return (
    <section id="contact" className="py-16 px-6 max-w-[1280px] mx-auto">
      <div className="neo-card bg-neo-yellow p-10 md:p-16 text-center border-8">
        <h2 className="text-4xl md:text-5xl font-heading mb-6">
          {t.contact.title}
        </h2>
        
        <p className="text-lg md:text-xl font-medium mb-10 max-w-2xl mx-auto">
          Currently open for new opportunities in Data Engineering. 
          Feel free to reach out for collaborations or just a friendly hello!
        </p>

        <div className="flex flex-col sm:flex-row justify-center gap-5 mb-12">
          <a href={`mailto:${t.contact.email}`} className="neo-btn bg-neo-pink text-lg !py-3">
            <Mail className="w-5 h-5" strokeWidth={2.5} />
            Email Me
          </a>
          <a href="https://drive.usercontent.google.com/download?id=1zdYyTK4HstwYpJt6fNYJNFNy63X4Gn5t&export=download&authuser=0&confirm=t&uuid=569dc60c-6711-4a2f-9bac-39a4270b2956&at=ABswASbvrom2JTTjSsWyIMaI_aYY:1784091928599" className="neo-btn bg-neo-black hover:bg-neo-blue text-white text-lg !py-3">
            <Download className="w-5 h-5" strokeWidth={2.5} />
            {t.nav.resume}
          </a>
        </div>

        <div className="flex justify-center gap-6">
          <a href={`https://github.com/${t.contact.github}`} target="_blank" rel="noopener noreferrer" className="p-3 bg-white neo-card hover:bg-neo-green hover:rotate-6">
            <Github className="w-8 h-8" strokeWidth={2.5} />
          </a>
          <a href={`https://linkedin.com/in/${t.contact.linkedin}`} target="_blank" rel="noopener noreferrer" className="p-3 bg-white neo-card hover:bg-neo-blue hover:-rotate-6">
            <Linkedin className="w-8 h-8" strokeWidth={2.5} />
          </a>
        </div>
      </div>
    </section>
  );
};

export const Footer = () => {
  return (
    <footer className="bg-neo-black text-white py-10 px-6 border-t-8 border-neo-black">
      <div className="max-w-[1280px] mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
        <p className="font-bold text-lg">© 2026 Akmal Najib.</p>
        <div className="flex items-center gap-2 font-medium text-sm md:text-base">
          Built with 
          <span className="bg-white text-neo-black px-2 py-1 border-2 border-neo-black font-bold rotate-2">Next.js</span>
          <span className="bg-neo-blue text-white px-2 py-1 border-2 border-neo-black font-bold -rotate-2">Tailwind CSS</span>
        </div>
      </div>
    </footer>
  );
};

'use client';

import React from 'react';
import { useLanguage } from './LanguageProvider';
import { Download, ArrowRight, Github, Linkedin, Mail } from 'lucide-react';
import { motion } from 'motion/react';

export const Hero = () => {
  const { t } = useLanguage();

  return (
    <section id="home" className="min-h-screen pt-32 pb-16 px-6 max-w-[1280px] mx-auto flex flex-col lg:flex-row items-center gap-12">
      
      {/* Left Content */}
      <div className="flex-1 flex flex-col gap-6 relative z-10">
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h1 className="text-4xl md:text-5xl font-heading leading-tight tracking-tight mb-4">
            {t.hero.greeting}
          </h1>
          <div className="inline-block bg-neo-yellow px-5 py-2 border-4 border-neo-black shadow-[4px_4px_0_#000] -rotate-2 mb-6">
            <h2 className="text-2xl md:text-4xl font-heading">{t.hero.role}</h2>
          </div>
          <p className="text-lg max-w-xl text-neo-text/80 leading-[160%]">
            {t.hero.description}
          </p>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="flex flex-wrap gap-6 mt-4"
        >
          <a href="https://drive.usercontent.google.com/download?id=1zdYyTK4HstwYpJt6fNYJNFNy63X4Gn5t&export=download&authuser=0&confirm=t&uuid=569dc60c-6711-4a2f-9bac-39a4270b2956&at=ABswASbvrom2JTTjSsWyIMaI_aYY:1784091928599" className="neo-btn">
            <Download className="w-6 h-6" strokeWidth={2.5} />
            {t.nav.resume}
          </a>
          <a href="#projects" className="neo-btn-secondary">
            {t.hero.viewProjects}
            <ArrowRight className="w-6 h-6" strokeWidth={2.5} />
          </a>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="flex gap-4 mt-8"
        >
          <a href="https://github.com/akmlnajib" target="_blank" rel="noopener noreferrer" className="p-3 bg-white neo-card hover:bg-neo-pink">
            <Github className="w-8 h-8" strokeWidth={2.5} />
          </a>
          <a href="https://www.linkedin.com/in/akmalnajib/" target="_blank" rel="noopener noreferrer" className="p-3 bg-white neo-card hover:bg-neo-blue">
            <Linkedin className="w-8 h-8" strokeWidth={2.5} />
          </a>
          <a href="mailto:akmlnajib13@gmail.com" className="p-3 bg-white neo-card hover:bg-neo-green">
            <Mail className="w-8 h-8" strokeWidth={2.5} />
          </a>
        </motion.div>
      </div>

      {/* Right Content - Illustration / Floating Cards */}
      <div className="flex-1 relative w-full h-[500px] hidden lg:block">
        {/* Background Decorations */}
        <div className="absolute top-10 left-10 w-32 h-32 bg-neo-pink border-4 border-neo-black rounded-full -z-10 animate-[bounce_5s_infinite]"></div>
        <div className="absolute bottom-20 right-10 w-40 h-40 bg-neo-green border-4 border-neo-black rotate-12 -z-10"></div>
        <div className="absolute top-1/2 left-1/2 w-64 h-64 bg-neo-blue border-4 border-neo-black rounded-xl -rotate-6 -z-10 -translate-x-1/2 -translate-y-1/2"></div>
        
        {/* Floating Tech Cards */}
        <motion.div 
          animate={{ y: [-10, 10, -10] }}
          transition={{ repeat: 9999, duration: 4, ease: "easeInOut" }}
          className="absolute top-[15%] left-[20%] bg-white neo-card px-6 py-4 font-bold text-xl rotate-[-5deg]"
        >
          Python
        </motion.div>
        
        <motion.div 
          animate={{ y: [10, -10, 10] }}
          transition={{ repeat: 9999, duration: 5, ease: "easeInOut" }}
          className="absolute top-[30%] right-[10%] bg-neo-yellow neo-card px-6 py-4 font-bold text-xl rotate-[8deg]"
        >
          PostgreSQL
        </motion.div>

        <motion.div 
          animate={{ y: [-8, 8, -8] }}
          transition={{ repeat: 9999, duration: 4.5, ease: "easeInOut" }}
          className="absolute bottom-[20%] left-[30%] bg-neo-white neo-card px-6 py-4 font-bold text-xl rotate-[3deg]"
        >
          Docker
        </motion.div>

        <motion.div 
          animate={{ y: [8, -8, 8] }}
          transition={{ repeat: 9999, duration: 3.5, ease: "easeInOut" }}
          className="absolute bottom-[40%] right-[30%] bg-neo-pink neo-card px-6 py-4 font-bold text-xl rotate-[-12deg]"
        >
          Airflow
        </motion.div>
      </div>
    </section>
  );
};

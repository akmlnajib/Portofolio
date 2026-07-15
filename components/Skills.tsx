'use client';

import React from 'react';
import { useLanguage } from './LanguageProvider';
import { Code2, Database, BarChart3, Users } from 'lucide-react';

export const Skills = () => {
  const { t } = useLanguage();

  const getCategoryIcon = (name: string) => {
    if (name.includes('Programming') || name.includes('Pemrograman')) return <Code2 className="w-6 h-6 md:w-8 md:h-8" strokeWidth={2.5} />;
    if (name.includes('Data Engineering')) return <Database className="w-6 h-6 md:w-8 md:h-8" strokeWidth={2.5} />;
    if (name.includes('Analytics') || name.includes('Analitik')) return <BarChart3 className="w-6 h-6 md:w-8 md:h-8" strokeWidth={2.5} />;
    return <Users className="w-6 h-6 md:w-8 md:h-8" strokeWidth={2.5} />;
  };

  return (
    <section id="skills" className="py-16 px-6 max-w-[1280px] mx-auto">
      <div className="flex justify-center mb-12">
        <h2 className="text-3xl md:text-4xl font-heading inline-block bg-neo-green px-5 py-2 border-4 border-neo-black shadow-[6px_6px_0_#000] rotate-[1deg]">
          {t.skills.title}
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
        {t.skills.categories.map((category, index) => (
          <div key={index} className={`neo-card p-6 md:p-8 ${category.color} flex flex-col`}>
            <div className="flex items-center gap-4 mb-8">
              <div className="bg-white p-3 border-4 border-neo-black shadow-[4px_4px_0_#000] rotate-3">
                {getCategoryIcon(category.name)}
              </div>
              <h3 className="text-2xl md:text-3xl font-heading bg-white px-4 py-2 border-4 border-neo-black shadow-[4px_4px_0_#000] inline-block -rotate-2">
                {category.name}
              </h3>
            </div>
            <div className="flex flex-wrap gap-3">
              {category.skills.map((skill, i) => (
                <span 
                  key={i} 
                  className="bg-white px-4 py-2 border-[3px] border-neo-black rounded-lg text-sm md:text-base font-bold shadow-[2px_2px_0_#000] hover:-translate-y-1 hover:shadow-[4px_4px_0_#000] transition-all cursor-default text-neo-black"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

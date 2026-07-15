'use client';

import React from 'react';
import { useLanguage } from './LanguageProvider';
import { Briefcase } from 'lucide-react';

export const Experience = () => {
  const { t } = useLanguage();

  return (
    <section id="experience" className="py-16 px-6 max-w-[1000px] mx-auto">
      <div className="flex justify-start mb-12">
        <h2 className="text-3xl md:text-4xl font-heading inline-flex items-center gap-3 bg-neo-pink text-white px-5 py-2 border-4 border-neo-black shadow-[6px_6px_0_#000] rotate-[-2deg]">
          <Briefcase className="w-8 h-8" strokeWidth={2.5} />
          {t.experience.title}
        </h2>
      </div>

      <div className="relative border-l-8 border-neo-black ml-4 md:ml-8 py-4 space-y-12">
        {t.experience.jobs.map((job, index) => (
          <div key={index} className="relative group pl-8 md:pl-12">
            {/* Timeline Dot */}
            <div className="absolute -left-[20px] top-8 w-8 h-8 bg-white border-4 border-neo-black rounded-full z-10 group-hover:bg-neo-yellow group-hover:scale-110 transition-transform"></div>

            {/* Content */}
            <div className={`neo-card p-6 md:p-8 ${job.color}`}>
              <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-4 mb-6">
                <div>
                  <h3 className="text-2xl md:text-3xl font-heading mb-3">{job.role}</h3>
                  <h4 className="text-lg font-bold bg-white text-neo-black inline-block px-3 py-1 border-2 border-neo-black rounded-md">{job.company}</h4>
                </div>
                <div className="bg-white/80 text-neo-black px-4 py-2 border-2 border-neo-black font-bold rounded-md whitespace-nowrap self-start md:mt-2">
                  {job.date}
                </div>
              </div>
              <ul className="flex flex-col gap-3 font-medium text-base md:text-lg leading-[160%] text-neo-text/90">
                {job.achievements.map((ach, i) => (
                  <li key={i} className="flex gap-3 items-start">
                    <span className="block mt-[10px] w-2 h-2 bg-neo-black shrink-0 rounded-sm"></span>
                    <span>{ach}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};


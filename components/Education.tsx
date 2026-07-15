'use client';

import React from 'react';
import { useLanguage } from './LanguageProvider';
import { GraduationCap, Award } from 'lucide-react';

export const Education = () => {
  const { t } = useLanguage();

  return (
    <section id="education" className="py-16 px-6 max-w-[1280px] mx-auto">
      <h2 className="text-3xl md:text-4xl font-heading mb-12 inline-block bg-neo-yellow px-5 py-2 border-4 border-neo-black shadow-[6px_6px_0_#000] rotate-[-2deg]">
        {t.education.title} & {t.certification.title}
      </h2>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
        {/* Education */}
        <div className="flex flex-col gap-6">
          <div className="flex items-center gap-3 text-2xl font-heading mb-2">
            <GraduationCap className="w-8 h-8" strokeWidth={2.5} />
            <h3>{t.education.title}</h3>
          </div>
          {t.education.items.map((edu, index) => (
            <div key={index} className={`neo-card p-6 ${edu.color}`}>
              <h4 className="text-xl font-heading mb-2">{edu.degree}</h4>
              <p className="text-lg font-bold bg-neo-blue text-white inline-block px-3 py-1 border-2 border-neo-black mb-4">{edu.school}</p>
              <div className="flex justify-between font-bold text-base mb-4 text-neo-text/80">
                <span>{edu.date}</span>
                <span>{edu.gpa}</span>
              </div>
              <div className="flex flex-wrap gap-2 mt-4">
                  <span key={index} className="bg-white px-3 py-1 border-2 border-neo-black text-xs font-bold shadow-[2px_2px_0_#000]">
                    {edu.thesis}
                  </span>
              </div>
            </div>
          ))}
        </div>

        {/* Certifications */}
        <div className="flex flex-col gap-6">
          <div className="flex items-center gap-3 text-2xl font-heading mb-2">
            <Award className="w-8 h-8" strokeWidth={2.5} />
            <h3>{t.certification.title}</h3>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {t.certification.items.map((cert, index) => (
              <div key={index} className={`neo-card p-5 ${cert.color} flex flex-col justify-between`}>
                <div>
                  <h4 className="text-lg font-bold leading-tight mb-3">{cert.name}</h4>
                  <p className="font-medium bg-white inline-block px-2 py-1 border-2 border-neo-black text-xs">{cert.issuer}</p>
                </div>
                {cert.date && (
                  <div className="mt-4 font-bold text-xs text-neo-text/80">
                    {cert.date}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

'use client';

import React from 'react';
import { useLanguage } from './LanguageProvider';
import { MapPin, Briefcase } from 'lucide-react';
import Image from 'next/image';
import foto from '@/assets/foto.jpg';
export const About = () => {
  const { t } = useLanguage();

  return (
    <section id="about" className="py-16 px-6 max-w-[1280px] mx-auto">
      <h2 className="text-3xl md:text-4xl font-heading mb-12 inline-block bg-neo-blue text-white px-5 py-2 border-4 border-neo-black shadow-[6px_6px_0_#000] rotate-[-2deg]">
        {t.about.title}
      </h2>
      
      <div className="flex flex-col lg:flex-row gap-12 items-start">
        {/* Image Frame */}
        <div className="w-full lg:w-5/12">
          <div className="relative w-full aspect-square neo-card bg-neo-yellow overflow-hidden p-4">
            <div className="absolute inset-0 border-4 border-neo-black rounded-[10px] m-4 overflow-hidden">
              <Image src={foto} alt="Foto Akmal Najib" fill className="object-cover transition-all duration-500 hover:scale-105" />
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="w-full lg:w-7/12 flex flex-col gap-6">
          <div className="neo-card bg-neo-pink p-6 md:p-8">
            <p className="text-lg leading-[160%] font-medium">
              {t.about.description}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="neo-card bg-white p-5 flex items-start gap-4">
              <div className="bg-neo-black p-3 rounded-xl">
                <MapPin className="text-neo-white w-6 h-6" />
              </div>
              <div>
                <h3 className="font-heading text-lg mb-1">Location</h3>
                <p className="font-medium text-neo-text/80 text-sm md:text-base">{t.about.location}</p>
              </div>
            </div>

            <div className="neo-card bg-white p-5 flex items-start gap-4">
              <div className="bg-neo-black p-3 rounded-xl">
                <Briefcase className="text-neo-white w-6 h-6" />
              </div>
              <div>
                <h3 className="font-heading text-lg mb-1">Current Focus</h3>
                <p className="font-medium text-neo-text/80 text-sm md:text-base">Data Engineering, ETL, Cloud</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

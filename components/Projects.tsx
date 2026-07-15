'use client';

import React from 'react';
import { useLanguage } from './LanguageProvider';
import { Github, ExternalLink } from 'lucide-react';
import projectDefaultImg from '@/assets/nyc/metabase.png';
import airflowDagsImg from '@/assets/nyc/airflow-dags.png';
import tableauImg from '@/assets/tableau/seoul-bike-rentals.png';
import Image from 'next/image';

import Link from 'next/link';

export const Projects = () => {
  const { t } = useLanguage();

  return (
    <section id="projects" className="py-16 px-6 max-w-[1280px] mx-auto">
      <h2 className="text-3xl md:text-4xl font-heading mb-12 inline-block bg-neo-blue text-white px-5 py-2 border-4 border-neo-black shadow-[6px_6px_0_#000] rotate-[-2deg]">
        {t.projects.title}
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {t.projects.items.map((project, index) => (
          <div key={index} className={`neo-card overflow-hidden flex flex-col ${project.color}`}>
            <div className="h-48 md:h-56 bg-neo-black relative overflow-hidden border-b-4 border-neo-black">
              <Image
                src={project.image === '/assets/nyc/airflow-dags.png' 
                  ? airflowDagsImg 
                  : project.image === '/assets/tableau/seoul-bike-rentals.png'
                  ? tableauImg
                  : projectDefaultImg}
                alt={`${project.title} image`}
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 opacity-80 mix-blend-luminosity hover:mix-blend-normal transition-all duration-500 bg-cover bg-center"></div>
            </div>
            
            <div className="p-6 flex-1 flex flex-col">
              <h3 className="text-2xl font-heading mb-3">{project.title}</h3>
              <p className="text-base font-medium leading-[160%] mb-6 flex-1 text-neo-text/90">
                {project.description}
              </p>
              
              <div className="flex flex-wrap gap-2 mb-6">
                {project.tech.map((tech, i) => (
                  <span key={i} className="bg-white px-3 py-1 border-2 border-neo-black rounded-md text-xs font-bold shadow-[2px_2px_0_#000]">
                    {tech}
                  </span>
                ))}
              </div>

              <div className="flex gap-4 mt-auto">              
                {project.detailLink ? (
                    <>
                      <a
                        href={project.link}
                        className="neo-btn flex-1 bg-white hover:bg-neo-yellow text-neo-black py-2 px-4 text-sm"
                      >
                        <Github className="w-4 h-4" strokeWidth={2.5} />
                        Code
                      </a>

                      <Link
                        href={project.detailLink}
                        className="neo-btn flex-1 bg-neo-black hover:bg-neo-blue text-white py-2 px-4 text-sm"
                      >
                        <ExternalLink className="w-4 h-4" strokeWidth={2.5} />
                        Detail
                      </Link>
                    </>
                  ) : (
                    <a
                      href={project.link}
                      className="neo-btn flex-1 bg-neo-black hover:bg-neo-blue text-white py-2 px-4 text-sm"
                    >
                      <ExternalLink className="w-4 h-4" strokeWidth={2.5} />
                      Demo
                    </a>
                  )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

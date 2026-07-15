'use client';

import React, { useEffect } from 'react';
import { useLanguage } from '@/components/LanguageProvider';
import { ArrowLeft, ExternalLink, Github, Layers, Database, Workflow, BarChart } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';

import architectureImg from '@/assets/nyc/architecture.png';
import erdImg from '@/assets/nyc/ERD.png';
import martImg from '@/assets/nyc/mart.png';
import airflowDagsImg from '@/assets/nyc/airflow-dags.png';
import dagsIngestionImg from '@/assets/nyc/dags-ingestion.png';
import dagsLogsIngestionImg from '@/assets/nyc/dags-logs-ingestion.png';
import dagsTransformImg from '@/assets/nyc/dags-transform.png';
import metabaseImg from '@/assets/nyc/metabase.png';

export default function NYCProject() {
  const { lang, setLang } = useLanguage();
  const isId = lang === 'id';

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen pb-20">
      {/* Detail Navbar */}
      <header className="fixed top-4 md:top-6 left-1/2 -translate-x-1/2 z-[9999] transition-all duration-300 w-[95%] md:w-[90%] max-w-[1100px] py-3 px-4 md:px-8 bg-white/95 backdrop-blur-md border-4 border-neo-black rounded-full shadow-[4px_4px_0px_#000] md:shadow-[8px_8px_0px_#000] flex items-center justify-between">
        <Link href="/" className="neo-btn !py-1.5 !px-3 md:!py-2 md:!px-4 text-xs md:text-sm bg-neo-yellow">
          <ArrowLeft className="w-4 h-4 md:mr-1" strokeWidth={2.5} />
          <span className="hidden md:inline">{isId ? 'Kembali' : 'Back'}</span>
        </Link>
        <span className="font-heading font-bold text-base md:text-xl absolute left-1/2 -translate-x-1/2 whitespace-nowrap">
          NYC Taxi Pipeline
        </span>
        <div className="flex border-[2px] md:border-[3px] border-neo-black rounded-full p-0.5 overflow-hidden shadow-[2px_2px_0_#000] bg-white text-xs md:text-sm font-bold">
          <button
            onClick={() => setLang('en')}
            className={`px-2 md:px-3 py-1 rounded-full transition-all ${lang === 'en' ? 'bg-neo-yellow text-neo-black' : 'hover:bg-gray-100'}`}
          >
            EN
          </button>
          <button
            onClick={() => setLang('id')}
            className={`px-2 md:px-3 py-1 rounded-full transition-all ${lang === 'id' ? 'bg-neo-yellow text-neo-black' : 'hover:bg-gray-100'}`}
          >
            ID
          </button>
        </div>
      </header>

      <main className="pt-32 px-6 max-w-[1000px] mx-auto">
        {/* Header Section */}
        <div className="neo-card bg-neo-yellow p-8 md:p-12 mb-12">
          <h1 className="text-4xl md:text-5xl font-heading mb-6 leading-tight">
            NYC Taxi Data Engineering Pipeline
          </h1>
          <p className="text-lg md:text-xl font-medium text-neo-black/80 mb-8 leading-[160%]">
            {isId 
              ? 'Proyek ini membangun pipeline data End-to-End untuk memproses dan menganalisis dataset taksi New York City (NYC). Melibatkan ekstraksi data, transformasi, pemuatan (ETL), pemodelan data, dan orkestrasi.'
              : 'This project builds an End-to-End data pipeline to process and analyze the New York City (NYC) taxi dataset. It involves data extraction, transformation, loading (ETL), data modeling, and orchestration.'}
          </p>
          <div className="flex flex-wrap gap-4">
            <a href="#" className="neo-btn bg-neo-pink hover:bg-neo-pink">
              <Github className="w-5 h-5 mr-2" strokeWidth={2.5} />
              Repository
            </a>
          </div>
        </div>

        {/* Tech Stack */}
        <div className="mb-16">
          <h2 className="text-2xl font-heading mb-6 flex items-center gap-3">
            <Layers className="w-8 h-8" strokeWidth={2.5} />
            {isId ? 'Teknologi yang Digunakan' : 'Tech Stack'}
          </h2>
          <div className="flex flex-wrap gap-3">
            {['Python', 'Apache Airflow', 'Docker', 'PostgreSQL', 'dbt', 'Metabase'].map((tech) => (
              <span key={tech} className="neo-card bg-white px-4 py-2 text-sm md:text-base font-bold !rounded-lg !shadow-[2px_2px_0_#000]">
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* Content Sections */}
        <div className="space-y-16">
          
          {/* Architecture */}
          <section>
            <h2 className="text-2xl font-heading mb-6 inline-block bg-neo-pink text-white px-4 py-1 border-4 border-neo-black shadow-[4px_4px_0_#000] -rotate-1">
              1. Architecture
            </h2>
            <div className="neo-card bg-white p-4 md:p-6 mb-6">
              <Image src={architectureImg} alt="Architecture Diagram" className="w-full h-auto border-4 border-neo-black rounded-lg" />
            </div>
            <p className="text-lg font-medium leading-[160%] text-neo-text/80">
              {isId 
                ? 'Arsitektur ini didesain menggunakan Docker untuk kontainerisasi layanan. Data ditarik (ingest) menggunakan skrip Python yang diorkestrasi oleh Apache Airflow, kemudian disimpan di PostgreSQL. dbt digunakan untuk transformasi data di dalam data warehouse, dan divisualisasikan dengan Metabase.'
                : 'The architecture is containerized using Docker. Data is ingested via Python scripts orchestrated by Apache Airflow, then stored in PostgreSQL. dbt is utilized for in-warehouse data transformation, and Metabase for visualization.'}
            </p>
          </section>

          {/* Data Modeling */}
          <section>
            <h2 className="text-2xl font-heading mb-6 inline-block bg-neo-blue text-white px-4 py-1 border-4 border-neo-black shadow-[4px_4px_0_#000] rotate-1">
              2. Data Modeling & ERD
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              <div className="neo-card bg-white p-4 md:p-6">
                <h3 className="font-heading text-lg mb-4 text-center">Entity Relationship Diagram (ERD)</h3>
                <Image src={erdImg} alt="ERD" className="w-full h-auto border-4 border-neo-black rounded-lg" />
              </div>
              <div className="neo-card bg-white p-4 md:p-6">
                <h3 className="font-heading text-lg mb-4 text-center">Data Marts</h3>
                <Image src={martImg} alt="Data Marts" className="w-full h-auto border-4 border-neo-black rounded-lg" />
              </div>
            </div>
            <p className="text-lg font-medium leading-[160%] text-neo-text/80">
              {isId
                ? 'Model data dirancang mengikuti prinsip star schema. Tabel fakta berisi transaksi perjalanan taksi, dikelilingi oleh tabel dimensi seperti lokasi, waktu, dan jenis pembayaran. Layer Data Mart dibangun untuk melayani kebutuhan analitik spesifik.'
                : 'The data model follows star schema principles. The fact table contains taxi trip transactions, surrounded by dimension tables like location, time, and payment type. The Data Mart layer is built to serve specific analytical needs.'}
            </p>
          </section>

          {/* Orchestration */}
          <section>
            <h2 className="text-2xl font-heading mb-6 inline-block bg-neo-green px-4 py-1 border-4 border-neo-black shadow-[4px_4px_0_#000] -rotate-1">
              3. Orchestration with Airflow
            </h2>
            <div className="space-y-8 mb-6">
              <div className="neo-card bg-white p-4 md:p-6">
                <h3 className="font-heading text-lg mb-4 text-center">All DAGs</h3>
                <Image src={airflowDagsImg} alt="Airflow DAGs" className="w-full h-auto border-4 border-neo-black rounded-lg" />
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <div className="neo-card bg-white p-4">
                  <h4 className="font-bold mb-3 text-center text-sm">Data Ingestion DAG</h4>
                  <Image src={dagsIngestionImg} alt="Ingestion DAG" className="w-full h-auto border-2 border-neo-black rounded" />
                </div>
                <div className="neo-card bg-white p-4">
                  <h4 className="font-bold mb-3 text-center text-sm">Logs Ingestion DAG</h4>
                  <Image src={dagsLogsIngestionImg} alt="Logs Ingestion DAG" className="w-full h-auto border-2 border-neo-black rounded" />
                </div>
                <div className="neo-card bg-white p-4">
                  <h4 className="font-bold mb-3 text-center text-sm">dbt Transform DAG</h4>
                  <Image src={dagsTransformImg} alt="Transform DAG" className="w-full h-auto border-2 border-neo-black rounded" />
                </div>
              </div>
            </div>
            <p className="text-lg font-medium leading-[160%] text-neo-text/80">
              {isId
                ? 'Apache Airflow digunakan untuk menjadwalkan dan memonitor alur kerja. Terdapat beberapa DAG (Directed Acyclic Graph): untuk ekstraksi data harian, ekstraksi log, dan eksekusi model dbt untuk melakukan transformasi data di dalam warehouse.'
                : 'Apache Airflow is used to schedule and monitor workflows. Several DAGs are defined: for daily data extraction, log extraction, and executing dbt models to perform in-warehouse data transformations.'}
            </p>
          </section>

          {/* Analytics Dashboard */}
          <section>
            <h2 className="text-2xl font-heading mb-6 inline-block bg-neo-yellow px-4 py-1 border-4 border-neo-black shadow-[4px_4px_0_#000] rotate-1">
              4. Analytics & Dashboard
            </h2>
            <div className="neo-card bg-white p-4 md:p-6 mb-6">
              <Image src={metabaseImg} alt="Metabase Dashboard" className="w-full h-auto border-4 border-neo-black rounded-lg" />
            </div>
            <p className="text-lg font-medium leading-[160%] text-neo-text/80">
              {isId
                ? 'Metabase dihubungkan langsung ke PostgreSQL Data Mart untuk menyajikan visualisasi data yang interaktif. Dashboard ini memberikan insight terkait tren perjalanan taksi, area tersibuk, dan analisis pendapatan.'
                : 'Metabase connects directly to the PostgreSQL Data Mart to serve interactive data visualizations. This dashboard provides insights into taxi trip trends, busiest areas, and revenue analysis.'}
            </p>
          </section>

        </div>
      </main>
    </div>
  );
}

export const id = {
  nav: {
    home: "Beranda",
    about: "Tentang",
    experience: "Pengalaman",
    education: "Pendidikan",
    certification: "Sertifikasi",
    skills: "Keahlian",
    projects: "Proyek",
    contact: "Kontak",
    resume: "Unduh CV"
  },
  hero: {
    greeting: "Hai, Saya Akmal Najib",
    role: "Data Engineer",
    description: "Membangun data pipeline yang andal, alur kerja ETL, dan solusi data siap pakai untuk analitik.",
    viewProjects: "Lihat Proyek"
  },
  about: {
    title: "Tentang Saya",
    description: "Lulusan S1 Informatika dengan pemahaman SQL, Python, sistem basis data, dan pemrosesan data. Saat ini sedang memperdalam keahlian di bidang Data Engineering melalui pembelajaran langsung dalam pengembangan ETL, PostgreSQL, Docker, Apache Airflow, dan konsep data warehouse. Bersemangat untuk berkontribusi, belajar dengan cepat, dan membangun solusi data yang skalabel di lingkungan profesional.",
    location: "Jakarta Pusat, DKI Jakarta"
  },
  experience: {
    title: "Pengalaman Kerja",
    jobs: [
      {
        company: "PT Pegadaian",
        role: "Digital Representative Intern",
        date: "Mei 2025 - Des 2025",
        achievements: [
          "Membantu pelanggan dalam mengadopsi layanan keuangan digital dan aplikasi mobile.",
          "Mengumpulkan umpan balik pengguna untuk meningkatkan kegunaan aplikasi.",
          "Menganalisis masalah pelanggan dan memberikan rekomendasi untuk perbaikan layanan.",
          "Mendukung inisiatif transformasi digital melalui edukasi pengguna dan optimasi sistem."
        ],
        color: "bg-neo-blue"
      },
      {
        company: "PT Vinet Permata Regensi",
        role: "Web Developer Intern",
        date: "Maret 2023 - Mei 2023",
        achievements: [
          "Mengembangkan sistem tiket berbasis web untuk permintaan bantuan IT.",
          "Menerapkan modul pembuatan, pelacakan, dan manajemen tiket.",
          "Melakukan pengujian perangkat lunak dan debugging untuk memastikan keandalan aplikasi.",
          "Berkolaborasi dengan tim pengembang di seluruh siklus hidup pengembangan perangkat lunak."
        ],
        color: "bg-neo-yellow"
      },
      {
        company: "PT Shopee International",
        role: "Junior Analyst",
        date: "Maret 2020 - Juni 2020",
        achievements: [
          "Memverifikasi akurasi inventaris keluar menggunakan Warehouse Management System (WMS).",
          "Memvalidasi konsistensi SKU dan kuantitas antara inventaris fisik dan catatan sistem.",
          "Meningkatkan akurasi inventaris melalui verifikasi dan pelacakan yang sistematis."
        ],
        color: "bg-neo-pink"
      }
    ]
  },
  education: {
    title: "Pendidikan",
    items: [
      {
        school: "Universitas Bhayangkara Jakarta Raya",
        degree: "S1 Informatika",
        date: "Agustus 2020 – Juli 2024",
        gpa: "IPK: 3.50/4.00",
        thesis: "Penerapan Algoritma SMART Dalam Sistem Pendung Keputusan Penilaian Karyawan Terbaik di PT Raharja Jaya Mandiri",
        color: "bg-white"
      }
    ]
  },
  certification: {
    title: "Sertifikasi",
    items: [
      {
        name: "Data Engineering Professional Certificate",
        issuer: "DeepLearning.AI (Coursera)",
        date: "Jul 2026",
        color: "bg-neo-green"
      },
      {
        name: "Google Advanced Data Analytics Professional Certificate",
        issuer: "Google (Coursera)",
        date: "Jan 2025",
        color: "bg-neo-blue"
      },
      {
        name: "IT Support Professional Certificate",
        issuer: "Coursera",
        date: "",
        color: "bg-white"
      },
      {
        name: "Junior Web Developer",
        issuer: "BNSP",
        date: "",
        color: "bg-neo-yellow"
      },
      {
        name: "Ahli Keselamatan dan Kesehatan Kerja Umum (AK3U)",
        issuer: "Kementerian Ketenagakerjaan RI",
        date: "",
        color: "bg-neo-pink"
      }
    ]
  },
  skills: {
    title: "Keahlian",
    categories: [
      {
        name: "Pemrograman",
        skills: ["Python", "PHP", "JavaScript"],
        color: "bg-neo-blue"
      },
      {
        name: "Data Engineering",
        skills: ["SQL", "PostgreSQL", "MySQL", "Apache Airflow", "Docker", "Pandas", "ETL Concepts", "Data Modeling", "Data Warehousing", "Data Cleaning", "Data Validation"],
        color: "bg-neo-green"
      },
      {
        name: "Analitik & Vis",
        skills: ["Tableau", "Microsoft Excel"],
        color: "bg-neo-yellow"
      },
      {
        name: "Soft Skills",
        skills: ["Berpikir Analitis", "Pemecahan Masalah", "Perhatian terhadap Detail", "Komunikasi", "Kerja Tim", "Manajemen Waktu", "Mudah Beradaptasi"],
        color: "bg-neo-pink"
      }
    ]
  },
  projects: {
    title: "Proyek Unggulan",
    items: [
      {
        title: "NYC Taxi Data Engineering Pipeline",
        description: "Membangun data pipeline end-to-end yang memproses data taksi NYC. Diekstrak dari API publik, ditransformasi menggunakan Pandas/dbt, dan dimuat ke PostgreSQL menggunakan Docker dan Apache Airflow.",
        tech: ["Python", "Airflow", "Docker", "PostgreSQL", "dbt"],
        color: "bg-neo-white",
        image: "/assets/nyc/airflow-dags.png",
        link: "https://github.com/akmlnajib/End-to-End-NYC-Taxi-Data-Engineering-Pipeline",
        detailLink: "/projects/nyc"
      },
      {
        title: "Seoul Average Bike Rentals per Hour on Weekdays in 2018",
        description:
          "Menganalisis data penyewaan sepeda di Seoul pada tahun 2018 untuk menemukan rata-rata penyewaan per jam pada hari kerja. Data ini divisualisasikan menggunakan Tableau untuk memberikan wawasan yang jelas tentang tren penyewaan sepeda.",
        tech: ["Tableau", "Data Analysis", "Data Visualization"],
        color: "bg-neo-yellow",
        image: "/assets/tableau/seoul-bike-rentals.png", // sesuaikan dengan lokasi gambar Anda
        link: "https://public.tableau.com/app/profile/akmal.najib/viz/Coursera-SeoulAverageBikeRentalsperHouronWeekdaysin2018_17358436382800/Sheet1",
        detailLink: ""
      }
    ]
  },
  contact: {
    title: "Mari Terhubung",
    email: "akmlnajib13@gmail.com",
    linkedin: "akmlnajib",
    github: "akmlnajib"
  }
};

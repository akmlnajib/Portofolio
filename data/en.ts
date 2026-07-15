export const en = {
  nav: {
    home: "Home",
    about: "About",
    experience: "Experience",
    education: "Education",
    certification: "Certification",
    skills: "Skills",
    projects: "Projects",
    contact: "Contact",
    resume: "Download CV"
  },
  hero: {
    greeting: "Hi, I'm Akmal Najib",
    role: "Data Engineer",
    description: "Building reliable data pipelines, ETL workflows, and analytics-ready data solutions.",
    viewProjects: "View Projects"
  },
  about: {
    title: "About Me",
    description: "Bachelor's degree in Informatics with knowledge of SQL, Python, database systems, and data processing. Currently expanding expertise in Data Engineering through hands-on learning in ETL development, PostgreSQL, Docker, Apache Airflow, and data warehouse concepts. Eager to contribute, learn quickly, and build scalable data solutions in a professional environment.",
    location: "Central Jakarta, DKI Jakarta"
  },
  experience: {
    title: "Experience",
    jobs: [
      {
        company: "PT Pegadaian",
        role: "Digital Representative Intern",
        date: "May 2025 - Dec 2025",
        achievements: [
          "Assisted customers in adopting digital financial services and mobile applications.",
          "Collected user feedback to improve application usability.",
          "Analyzed customer issues and provided recommendations for service improvement.",
          "Supported digital transformation initiatives through user education and system optimization."
        ],
        color: "bg-neo-blue"
      },
      {
        company: "PT Vinet Permata Regensi",
        role: "Web Developer Intern",
        date: "March 2023 - May 2023",
        achievements: [
          "Developed a web-based ticketing system for IT troubleshooting requests.",
          "Implemented ticket creation, tracking, and management modules.",
          "Performed software testing and debugging to ensure application reliability.",
          "Collaborated with the development team throughout the software development lifecycle."
        ],
        color: "bg-neo-yellow"
      },
      {
        company: "PT Shopee International",
        role: "Junior Analyst",
        date: "March 2020 - June 2020",
        achievements: [
          "Verified outbound inventory accuracy using Warehouse Management System (WMS).",
          "Validated SKU and quantity consistency between physical inventory and system records.",
          "Improved inventory accuracy through systematic verification and tracking."
        ],
        color: "bg-neo-pink"
      }
    ]
  },
  education: {
    title: "Education",
    items: [
      {
        school: "Bhayangkara Jakarta Raya of University",
        degree: "Bachelor of Informatics",
        date: "August 2020 – July 2024",
        gpa: "GPA: 3.50/4.00",
        thesis: "Implementation of SMART Algorithm in Decision Support System for Employee Performance Assessment at PT Raharja Jaya Mandiri",
        color: "bg-white"
      }
    ]
  },
  certification: {
    title: "Certifications",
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
        name: "General Occupational Health and Safety Expert (K3)",
        issuer: "Ministry of Manpower of Indonesia",
        date: "",
        color: "bg-neo-pink"
      }
    ]
  },
  skills: {
    title: "Skills",
    categories: [
      {
        name: "Programming",
        skills: ["Python", "PHP", "JavaScript"],
        color: "bg-neo-blue"
      },
      {
        name: "Data Engineering",
        skills: ["SQL", "PostgreSQL", "MySQL", "Apache Airflow", "Docker", "Pandas", "ETL Concepts", "Data Modeling", "Data Warehousing", "Data Cleaning", "Data Validation"],
        color: "bg-neo-green"
      },
      {
        name: "Analytics & Vis",
        skills: ["Tableau", "Microsoft Excel"],
        color: "bg-neo-yellow"
      },
      {
        name: "Soft Skills",
        skills: ["Analytical Thinking", "Problem Solving", "Attention to Detail", "Communication", "Teamwork", "Time Management", "Adaptability"],
        color: "bg-neo-pink"
      }
    ]
  },
  projects: {
    title: "Featured Projects",
    items: [
      {
        title: "NYC Taxi Data Engineering Pipeline",
        description: "Built an end-to-end data pipeline processing NYC taxi data. Extracted from public API, transformed using Pandas/dbt, and loaded into PostgreSQL using Docker and Apache Airflow.",
        tech: ["Python", "Airflow", "Docker", "PostgreSQL", "dbt"],
        color: "bg-neo-white",
        image: "/assets/nyc/airflow-dags.png",
        link: "https://github.com/akmlnajib/End-to-End-NYC-Taxi-Data-Engineering-Pipeline",
        detailLink: "/projects/nyc"
      },
      {
        title: "Seoul Average Bike Rentals per Hour on Weekdays in 2018",
        description:
          "Created an interactive Tableau dashboard to analyze average hourly bike rentals on weekdays in Seoul during 2018. The visualization highlights rental patterns throughout the day to identify peak usage periods and support data-driven insights.",
        tech: ["Tableau", "Data Visualization", "Data Analysis"],
        color: "bg-neo-yellow",
        image: "/assets/tableau/seoul-bike-rentals.png", // sesuaikan dengan lokasi gambar Anda
        link: "https://public.tableau.com/app/profile/akmal.najib/viz/Coursera-SeoulAverageBikeRentalsperHouronWeekdaysin2018_17358436382800/Sheet1",
        detailLink: ""
      }
    ]
  },
  contact: {
    title: "Let's Connect",
    email: "akmlnajib13@gmail.com",
    linkedin: "akmlnajib",
    github: "akmlnajib"
  }
};

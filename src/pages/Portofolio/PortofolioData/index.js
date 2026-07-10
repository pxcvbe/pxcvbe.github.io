export const PROFILE = {
  name: "Ivan Kurniawan",
  photo: "src/assets/images/profile/profile.jpg",
  email: "ivankurniawan20020604@gmail.com",
  location: "Kota Bekasi, Indonesia",
  phone: "+62 898-7047-258",
};

export const EDUCATION = [
  {
    degree: "S1 Informatika",
    school: "Universitas Borobudur",
    period: "2020 – 2025",
  },
  {
    degree: "SMA Martia Bhakti",
    school: "SMA",
    period: "2017 – 2020",
  }
];

export const EXPERIENCE = [
  {
    role: "Web Developer Intern",
    organization: "Badan Kebijakan Pembangunan Kesehatan — Kemenkes RI (2023)",
    description: "Mengembangkan landing page menggunakan PHP Native & JQuery.",
  },
  {
    role: "Junior Web Developer",
    organization: "BBPVP Bekasi (2025)",
    description: "Belajar tentang dasar HTML, CSS, Javascript, membangun website, Fetch Public API dengan JQuery, Version Control dengan Git & GitHub.",
  },
  {
    role: "Java Development Trainee (JDT) Batch 16",
    organization: "Indivara Group (2025)",
    description: "Belajar tentang Dasar Java sampai Tingkat Lanjut (Dasar OOP, Maven, Backend SpringBoot), Frontend dengan React [Fetch API] (Deploy Vercel), Git &amp; Gitlab, Docker, Linux Command Dasar, CI/CD Jenkins.",
  }
];

export const PROJECTS = [
  {
    title: "SATUPINTU / JALUMART LOYALTY POINT APPS",
    description: "Aplikasi Loyalty Point Berdasarkan Penjualan Telur dengan Active Users 50+",
    links: [
      {
        label: "[VIEW GALLERY] →",
        to: "/portofolio/jalumart",
        internal: true
      }
    ],
  },
  {
    title: "Telegram AI ChatBot",
    description: "Bot Telegram Chat dengan kemampuan AI menggunakan Groq API (LLaMA 3.3 70B), mendukung Chat Session / Context Memory.",
    links: [
      {
        label: "[REPO]",
        href: "https://github.com/pxcvbe/telegram-ai-bot",
      }
    ],
  },
  {
    title: "Youtube Downloader",
    description: "Aplikasi untuk mempermudah pengguna mengunduh konten video atau audio dari platform YouTube.",
    links: [
      {
        label: "[REPO]",
        href: "https://github.com/pxcvbe/youtube-downloader-v2",
      }
    ],
  },
  {
    title: "PXCVBE URL Shortener",
    description: "Aplikasi sederhana untuk memendekkan URL dengan fitur tracking clicks.",
    links: [
      {
        label: "[BE]",
        href: "https://github.com/pxcvbe/pxcvbe-shortener",
      },
      {
        label: "[FE]",
        href: "https://github.com/pxcvbe/pxcvbe-shortener-fe",
      }
    ],
  },
  {
    title: "Simple TodoList CLI App",
    description: "Aplikasi Command-Line-Interface (CLI) untuk mengelola daftar tugas dengan fitur menambah, melihat, menandai selesai, menghapus, dan filter tugas.",
    links: [
      {
        label: "[REPO]",
        href: "https://github.com/pxcvbe/todo-cli-node-v2",
      }
    ],
  },
  {
    title: "Movie Info App",
    description: "Tugas Frontend JDT Batch 16 — aplikasi Movie Information App dengan Public API (TMDB), fitur now playing, search, dan movie detail.",
    links: [
      {
        label: "[DEMO]",
        href: "https://pxcvbe-movie-app.web.app/",
      }
    ],
  },
  {
    title: "PokeCatch That!",
    description: "Tugas Frontend JDT Batch 16 — Pokédex App dengan PokeAPI, fitur menampilkan pokemon, search, menangkap, dan inventory.",
    links: [
      {
        label: "[DEMO]",
        href: "https://pxcvbe-poke-app.web.app/",
      }
    ],
  }
];

export const SKILLS = [
  "HTML / CSS / JS", "Node.js", "C++", "Python", "Java",
  "Intellij IDEA", "Android Studio", "VS / VSCODE", "DBeaver", "Supabase",
  "MySQL / PostgreSQL", "PortSwigger — Burp Suite", "Postman", "Git (GitHub/GitLab)", "Docker",
  "WSL", "React, Vite", "Figma", "Canva", "Excalidraw",
];

export const CV_DOCS = [
  { label: "Download CV [ID]", href: "src/assets/data/cv-docs/CV_ATS_IvanK_ID.pdf" },
  { label: "Download CV [EN]", href: "src/assets/data/cv-docs/CV_ATS_IvanK_English.pdf" },
];

export const CERTIFICATES = [
  {
    organization: "BBPVP - BEKASI",
    title: "JUNIOR WEB DEVELOPER - 2025",
    href: "src/assets/data/certificate-docs/279 SERTIFIKAT IVAN KURNIAWAN-7-11.pdf",
  },
  {
    organization: "MUDA MUDI FEST 1.0",
    title: "VOLUNTEER CERTIFICATE - 2023",
    href: "src/assets/data/certificate-docs/sertifikat_mudamudifest.pdf",
  },
  {
    organization: "INSTITUT SHANTI BHUANA",
    title: "ARTIFICIAL INTELLIGENCE UNTUK MENUNJANG PEKERJAAN - 2023",
    href: "src/assets/data/certificate-docs/Sertifikat_KuliahUmum_IvanKurniawan.pdf",
  },
  {
    organization: "BADAN KEBIJAKAN PEMBANGUNAN KESEHATAN KEMENKES RI",
    title: "PROOF OF INTERNSHIP DOCS - 2023",
    href: "src/assets/data/certificate-docs/SuratKeteranganMagang.pdf",
  },
  {
    organization: "SOLOLEARN",
    title: "C++ TUTORIAL COURSE - 2018",
    href: "src/assets/data/certificate-docs/C++_Learn.jpg",
  }
];
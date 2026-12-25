const translations = {
  en: {
    skipToContent: "Skip to main content",

    intro: {
      greeting: "Muhammad Faiz Bintang Pratama",
      role: "Web, Mobile & UI/UX Developer",
      location: "Tangerang, Indonesia",
      bioPrimary:
        "Software engineer with production experience in Flutter, Laravel, and React, specializing in full-stack web systems and cross-platform mobile applications.",
      bioSecondary:
        "Built real-time provincial scholarship monitoring for Banten Province, multi-warehouse RBAC POS and accounting software, and automated Python/ArcGIS pipelines, backed by enterprise internships at PT Krakatau Information Technology and PT Sumi Indo Kabel Tbk.",
      ctaLead: "View my",
      ctaCv: "CV",
      ctaOr: ", email me at",
      ctaConnectLead: "Also on",
      ctaAnd: "and",
    },

    tabs: {
      ariaLabel: "Portfolio sections",
      work: "Work",
      experience: "Experience",
      skills: "Skills",
      contact: "Contact",
    },

    work: {
      projectsHeading: "Selected projects",
      countLabel: (count) => `${count} ${count === 1 ? "project" : "projects"}`,
      filterLabel: "Filter projects by category",
      filters: {
        all: "All",
        mobile: "Mobile",
        web: "Web",
        ml: "AI & ML",
        tools: "Tools & Plugins",
        gis: "GIS & Data",
      },
      emptyFilter: "No projects match this category.",
      resetFilter: "Show all projects",
      morePrompt: "More code and experiments live on",
      whatIBuildHeading: "What I build",
      capabilities: [
        {
          title: "Mobile Applications",
          desc: "Cross-platform Flutter apps with REST APIs, Firebase, local SQLite/Drift storage, OCR receipt scanning, and clean state architecture.",
        },
        {
          title: "Full-Stack Web Systems",
          desc: "Laravel, Livewire, Filament, and React web platforms covering RBAC, multi-warehouse POS, accounting, and CMS dashboards.",
        },
        {
          title: "AI, ML & Spatial Tooling",
          desc: "Leakage-free scikit-learn and Streamlit pipelines, browser-native TensorFlow.js vision labs, Figma UI systems, and Python/ArcGIS cartography.",
        },
      ],
    },

    projectDetail: {
      backToProjects: "Back to projects",
      detailsLabel: "Project details",
      visitProject: "Open repository or live site",
      visitDemo: "Open live demo",
      visitRepo: "View GitHub repository",
      galleryHeading: "Screenshots & visuals",
      emptyGallery: "Screenshots for this project have not been added yet.",
      imageCaption: (title, index) => `${title}, screen ${index}`,
      openLightbox: (title, index) => `Enlarge ${title} image ${index}`,
      closeLightbox: "Close preview",
    },

    experience: {
      tabWorkExperience: "Work",
      tabEducation: "Education",
      tabOrganizations: "Organizations",
      tabAwards: "Certifications",

      sectionInternshipExperience: "Internship experience",
      sectionFreelanceExperience: "Freelance experience",
      sectionEducation: "Education & programs",
      sectionOrganizations: "Organizations",
      sectionCertifications: "Certifications & trainings",
      showAllCerts: (count) => `Show all ${count} certifications`,
      showFewerCerts: "Show fewer certifications",

      internships: [
        {
          logo: "kit.png",
          alt: "Krakatau IT Logo",
          period: "May 2026",
          title: "Digital Transformation Intern",
          company: "PT Krakatau Information Technology · Cilegon, Banten · On-site",
          bullets: [
            "Contributed to internal digital transformation initiatives and Flutter mobile application development.",
            "Collaborated with engineering teams to translate operational requirements into reusable mobile components.",
          ],
          tags: ["Flutter", "Mobile Applications"],
        },
        {
          logo: "SIK.png",
          alt: "Sumi Indo Kabel Logo",
          period: "Aug 2025 - Oct 2025",
          title: "IT Department Intern",
          company: "PT Sumi Indo Kabel Tbk · Tangerang, Banten · On-site",
          bullets: [
            "Developed the web-based STB Label system for Automobile Cable Plant 1 using Laravel and MySQL with barcode scanning and export workflows.",
            "Reduced manual labeling steps and data entry errors across production cable tracking.",
          ],
          tags: ["Laravel", "MySQL", "Bootstrap"],
        },
      ],

      freelance: [
        {
          logo: "Faiz.png",
          alt: "Freelance Developer",
          period: "Nov 2025 - Present",
          title: "Freelance Web & Mobile Developer",
          company: "Independent · Remote",
          bullets: [
            "Super Camp Banten Merebut Garuda (supercamp.prov-banten.id): Delivered real-time provincial scholarship readiness monitoring across 4 evaluation axes, 8 weighted SRS components, 6-month roadmaps, and 30-second cohort sync using Laravel, Tailwind CSS, and MySQL.",
            "Bank Sampah Desa Sindangheula: Digitized village waste deposits, balances, scheduled pickups, dynamic pricing, and verifiable digital receipts into one portal using Laravel, Livewire, Filament, and MySQL.",
            "GIS Limbah Jakarta 2023-2025: Automated production of 36 print-ready thematic and sector maps covering 2,886 reporting units across 5 Jakarta municipalities (99.36%-99.75% tonnage coverage) using Python and ArcGIS Pro 3.4.",
            "Hibiscus Efsya Accounting, POS & Inventory: Unified multi-warehouse POS, batch/expiry stock opname, thermal receipts, and 6 standard financial reports by architecting Laravel, MySQL, Flutter, and REST APIs with multi-tenant RBAC.",
            "Hibiscusefsya Web & MBK Bodycare Catalog: Launched 2 live production storefronts (hibiscusefsya.com, bodycare.hibiscusefsya.com) connected to a shared Laravel CMS admin panel using React and Tailwind CSS.",
            "Yulia APP: Digitized 4 core daily workforce workflows (attendance, activity logs, overtime requests, SPPD travel) for PLN outsourced personnel using Flutter, Laravel, and REST APIs.",
            "Amara Baby Shop: Structured retail stock tracking and daily point-of-sale recording by shipping an Android POS and inventory app with Flutter and Firebase.",
          ],
          tags: ["Flutter", "Laravel", "React", "Livewire", "ArcGIS Pro"],
        },
      ],

      education: [
        {
          logo: "Untirta.png",
          alt: "Universitas Sultan Ageng Tirtayasa",
          period: "2023 - Present",
          title: "Bachelor of Informatics (S1)",
          institution: "Universitas Sultan Ageng Tirtayasa · Cilegon, Banten",
          bullets: [
            "Cumulative GPA: 3.91 / 4.00",
            "Coursework focused on Software Engineering, Web & Mobile Development, and Database Systems",
            "Active in student organization media and engineering projects",
          ],
        },
        {
          logo: "DBS.png",
          alt: "DBS Foundation",
          period: "Feb 2026 - Jul 2026",
          title: "Full-Stack Web Developer Cohort",
          institution: "Coding Camp powered by DBS Foundation & Dicoding · Remote",
          bullets: [
            "Completed a 946-hour nationally selected intensive program covering full-stack software engineering and scalable web architecture.",
            "Built Finary, a behavior-based personal finance capstone platform using React and Laravel.",
          ],
        },
        {
          logo: "idccamp.png",
          alt: "IDCamp Indosat",
          period: "Mar 2026 - May 2026",
          title: "AI Multi-platform App Developer",
          institution: "IDCamp Indosat Ooredoo Hutchison · Remote",
          bullets: [
            "Completed Intermediate and Expert Flutter multi-platform tracks with machine learning integration.",
            "Built a real-time Food Recognizer app in Flutter combining on-device ML classification with nutrition APIs.",
          ],
        },
      ],

      organizations: [
        {
          logo: "HMIF.png",
          alt: "HMIF Untirta Logo",
          period: "Mar 2025 - Apr 2026",
          title: "Communications & Information Department",
          institution: "Informatics Student Association (HMIF), Universitas Sultan Ageng Tirtayasa",
          bullets: [
            "Produced digital publications and visual campaigns for internal and public student channels.",
            "Designed educational tech visuals and national commemorative graphics.",
            "Documented organizational events via photography and video to build a structured digital archive.",
          ],
        },
      ],
    },

    skills: {
      aboutHeading: "About",
      aboutCaption: "Informatics student and builder based in Tangerang, Indonesia.",
      aboutNote:
        "I care about software that stays responsive on real hardware, handles offline and error states cleanly, and avoids unnecessary visual noise. Most of my recent work sits between Flutter mobile engineering, Laravel backends, and React frontends.",
      stackHeading: "Technical stack",
      groups: [
        {
          label: "Mobile",
          items: ["Flutter", "Dart", "Riverpod", "Provider", "Drift / SQLite", "Firebase", "ML Kit OCR"],
        },
        {
          label: "Frontend",
          items: ["React", "Next.js", "TypeScript", "JavaScript", "HTML5", "CSS3", "Tailwind CSS", "Livewire"],
        },
        {
          label: "Backend & Data",
          items: ["Laravel", "PHP", "Filament", "Node.js", "Express", "MySQL", "MongoDB", "REST API"],
        },
        {
          label: "AI, ML & Spatial",
          items: ["Python", "scikit-learn", "Streamlit", "TensorFlow.js", "ArcGIS Pro", "Git & GitHub", "Figma"],
        },
      ],
    },

    contributions: {
      title: "GitHub contributions",
      activity: "GitHub activity",
      total: (count) => `${count.toLocaleString("en-US")} contributions`,
      yearFilter: "Filter contributions by year",
      calendar: (year) => `GitHub contribution calendar for ${year}`,
      day: (count, date) => `${count} contributions on ${date}`,
      summary: (count, year) => `${count.toLocaleString("en-US")} contributions in ${year}`,
      loading: (year) => `Loading GitHub contributions for ${year}...`,
      empty: (year) => `No public contributions recorded in ${year}.`,
      intensity: "Contribution intensity",
      less: "Less",
      more: "More",
      monday: "Mon",
      wednesday: "Wed",
      friday: "Fri",
      error: "Could not load GitHub contribution data right now.",
      retry: "Retry",
      profile: "Open GitHub profile",
    },

    contact: {
      heading: "Let's connect",
      intro:
        "Open to software engineering internships, freelance web or mobile builds, and product collaborations. Reach out by email or grab my latest CV below.",
      cvTitle: "Curriculum Vitae",
      cvSubtitle: "English, PDF",
    },

    footer: {
      switchToLight: "Switch to light mode",
      switchToDark: "Switch to dark mode",
      switchLang: "Switch to Bahasa Indonesia",
      locationTz: "WIB",
    },
  },

  id: {
    skipToContent: "Lompat ke konten utama",

    intro: {
      greeting: "Muhammad Faiz Bintang Pratama",
      role: "Pengembang Web, Mobile & UI/UX",
      location: "Tangerang, Indonesia",
      bioPrimary:
        "Software engineer dengan pengalaman produksi di Flutter, Laravel, dan React, berfokus pada sistem web full-stack dan aplikasi mobile lintas platform.",
      bioSecondary:
        "Membangun sistem pemantauan beasiswa real-time Provinsi Banten, perangkat lunak POS & akuntansi RBAC multi-gudang, serta otomasi peta Python/ArcGIS, dilengkapi pengalaman magang di PT Krakatau Information Technology dan PT Sumi Indo Kabel Tbk.",
      ctaLead: "Lihat",
      ctaCv: "CV",
      ctaOr: ", kirim email ke",
      ctaConnectLead: "Tersedia juga di",
      ctaAnd: "dan",
    },

    tabs: {
      ariaLabel: "Bagian portofolio",
      work: "Karya",
      experience: "Pengalaman",
      skills: "Keahlian",
      contact: "Kontak",
    },

    work: {
      projectsHeading: "Proyek pilihan",
      countLabel: (count) => `${count} proyek`,
      filterLabel: "Filter proyek berdasarkan kategori",
      filters: {
        all: "Semua",
        mobile: "Mobile",
        web: "Web",
        ml: "AI & ML",
        tools: "Tools & Plugin",
        gis: "GIS & Data",
      },
      emptyFilter: "Belum ada proyek pada kategori ini.",
      resetFilter: "Tampilkan semua proyek",
      morePrompt: "Kode dan eksperimen lainnya tersedia di",
      whatIBuildHeading: "Yang biasa saya bangun",
      capabilities: [
        {
          title: "Aplikasi Mobile",
          desc: "Aplikasi Flutter lintas platform dengan REST API, Firebase, penyimpanan lokal SQLite/Drift, scan struk OCR, dan arsitektur state yang rapi.",
        },
        {
          title: "Sistem Web Full-Stack",
          desc: "Platform Laravel, Livewire, Filament, dan React untuk RBAC, POS multi-gudang, akuntansi, dan dashboard CMS.",
        },
        {
          title: "AI, ML & Pemetaan Spasial",
          desc: "Pipeline scikit-learn & Streamlit bebas data leakage, lab computer vision TensorFlow.js di browser, desain Figma, serta kartografi Python/ArcGIS.",
        },
      ],
    },

    projectDetail: {
      backToProjects: "Kembali ke daftar proyek",
      detailsLabel: "Detail proyek",
      visitProject: "Buka repositori atau situs",
      visitDemo: "Buka live demo",
      visitRepo: "Lihat repositori GitHub",
      galleryHeading: "Tangkapan layar & visual",
      emptyGallery: "Gambar proyek ini belum tersedia.",
      imageCaption: (title, index) => `${title}, gambar ${index}`,
      openLightbox: (title, index) => `Perbesar gambar ${index} dari ${title}`,
      closeLightbox: "Tutup pratinjau",
    },

    experience: {
      tabWorkExperience: "Kerja",
      tabEducation: "Pendidikan",
      tabOrganizations: "Organisasi",
      tabAwards: "Sertifikasi",

      sectionInternshipExperience: "Pengalaman magang",
      sectionFreelanceExperience: "Pengalaman freelance",
      sectionEducation: "Pendidikan & program",
      sectionOrganizations: "Organisasi",
      sectionCertifications: "Sertifikasi & pelatihan",
      showAllCerts: (count) => `Tampilkan semua ${count} sertifikasi`,
      showFewerCerts: "Ringkas daftar sertifikasi",

      internships: [
        {
          logo: "kit.png",
          alt: "Logo Krakatau IT",
          period: "Mei 2026",
          title: "Magang Transformasi Digital",
          company: "PT Krakatau Information Technology · Cilegon, Banten · On-site",
          bullets: [
            "Berkontribusi dalam inisiatif transformasi digital internal dan pengembangan aplikasi mobile berbasis Flutter.",
            "Berkolaborasi dengan tim engineering menerjemahkan kebutuhan operasional menjadi komponen mobile yang dapat digunakan ulang.",
          ],
          tags: ["Flutter", "Aplikasi Mobile"],
        },
        {
          logo: "SIK.png",
          alt: "Logo Sumi Indo Kabel",
          period: "Agu 2025 - Okt 2025",
          title: "Magang Departemen IT",
          company: "PT Sumi Indo Kabel Tbk · Tangerang, Banten · On-site",
          bullets: [
            "Mengembangkan Sistem Website STB Label untuk Pabrik Kabel Otomotif Plant 1 menggunakan Laravel dan MySQL dengan fitur barcode scanning serta ekspor data.",
            "Mengurangi proses pelabelan manual dan kesalahan pencatatan data pada jalur produksi kabel.",
          ],
          tags: ["Laravel", "MySQL", "Bootstrap"],
        },
      ],

      freelance: [
        {
          logo: "Faiz.png",
          alt: "Developer Freelance",
          period: "Nov 2025 - Sekarang",
          title: "Freelance Web & Mobile Developer",
          company: "Independen · Remote",
          bullets: [
            "Super Camp Banten Merebut Garuda (supercamp.prov-banten.id): Menghadirkan pemantauan kesiapan beasiswa real-time Provinsi Banten pada 4 sumbu evaluasi, 8 komponen SRS, roadmap 6 bulan, dan sinkronisasi kohort 30 detik dengan Laravel, Tailwind CSS, dan MySQL.",
            "Bank Sampah Desa Sindangheula: Mendigitalisasi setoran warga, saldo, jadwal penjemputan, harga dinamis, dan bukti digital terverifikasi dalam satu portal menggunakan Laravel, Livewire, Filament, dan MySQL.",
            "GIS Limbah Jakarta 2023-2025: Mengotomasi produksi 36 lembar peta tematik dan sektor siap cetak mencakup 2.886 unit pelaporan di 5 kota Jakarta (cakupan tonase 99,36%-99,75%) dengan Python dan ArcGIS Pro 3.4.",
            "Hibiscus Efsya Accounting, POS & Inventory: Menyatukan POS multi-gudang, stock opname batch/kedaluwarsa, struk thermal, dan 6 laporan keuangan standar dengan arsitektur multi-tenant RBAC pada Laravel, MySQL, Flutter, dan REST API.",
            "Hibiscusefsya Web & Katalog MBK Bodycare: Merilis 2 situs produksi live (hibiscusefsya.com, bodycare.hibiscusefsya.com) yang terhubung ke admin panel CMS Laravel menggunakan React dan Tailwind CSS.",
            "Yulia APP: Mendigitalisasi 4 alur kerja harian tenaga alih daya PLN (absensi, log kegiatan, pengajuan lembur, perjalanan dinas SPPD) menggunakan Flutter, Laravel, dan REST API.",
            "Amara Baby Shop: Merapikan pencatatan stok dan transaksi kasir harian toko perlengkapan bayi lewat aplikasi POS dan inventaris mobile berbasis Flutter dan Firebase.",
          ],
          tags: ["Flutter", "Laravel", "React", "Livewire", "ArcGIS Pro"],
        },
      ],

      education: [
        {
          logo: "Untirta.png",
          alt: "Universitas Sultan Ageng Tirtayasa",
          period: "2023 - Sekarang",
          title: "S1 Informatika",
          institution: "Universitas Sultan Ageng Tirtayasa · Cilegon, Banten",
          bullets: [
            "IPK Kumulatif: 3,91 / 4,00",
            "Fokus pada Rekayasa Perangkat Lunak, Pengembangan Web & Mobile, serta Basis Data",
            "Aktif dalam kegiatan organisasi dan proyek perangkat lunak",
          ],
        },
        {
          logo: "DBS.png",
          alt: "DBS Foundation",
          period: "Feb 2026 - Jul 2026",
          title: "Coding Camp Full-Stack Web Developer",
          institution: "Coding Camp powered by DBS Foundation & Dicoding · Remote",
          bullets: [
            "Menyelesaikan program intensif 946 jam berbasis seleksi nasional untuk rekayasa perangkat lunak web end-to-end.",
            "Membangun Finary, platform manajemen keuangan pribadi berbasis analisis perilaku dengan React dan Laravel.",
          ],
        },
        {
          logo: "idccamp.png",
          alt: "IDCamp Indosat",
          period: "Mar 2026 - Mei 2026",
          title: "AI Multi-platform App Developer",
          institution: "IDCamp Indosat Ooredoo Hutchison · Remote",
          bullets: [
            "Menyelesaikan jalur Intermediate dan Expert untuk pengembangan aplikasi multi-platform Flutter dengan integrasi AI.",
            "Membangun aplikasi Food Recognizer berbasis Flutter dengan klasifikasi machine learning real-time dan API nutrisi.",
          ],
        },
      ],

      organizations: [
        {
          logo: "HMIF.png",
          alt: "Logo HMIF Untirta",
          period: "Mar 2025 - Apr 2026",
          title: "Departemen Komunikasi dan Informasi",
          institution: "Himpunan Mahasiswa Informatika (HMIF), Universitas Sultan Ageng Tirtayasa",
          bullets: [
            "Memproduksi konten digital untuk publikasi internal dan publik organisasi.",
            "Mendesain visual hari besar nasional, kampanye, dan konten edukasi teknologi.",
            "Mendokumentasikan seluruh kegiatan organisasi (foto/video) menjadi arsip digital terstruktur.",
          ],
        },
      ],
    },

    skills: {
      aboutHeading: "Tentang",
      aboutCaption: "Mahasiswa Informatika dan pengembang perangkat lunak di Tangerang, Indonesia.",
      aboutNote:
        "Saya mengutamakan perangkat lunak yang tetap ringan di perangkat nyata, menangani kondisi offline dan error dengan jelas, serta bebas dari dekorasi yang tidak perlu. Fokus utama saya berada di pengembangan mobile Flutter, backend Laravel, dan frontend React.",
      stackHeading: "Tech stack utama",
      groups: [
        {
          label: "Mobile",
          items: ["Flutter", "Dart", "Riverpod", "Provider", "Drift / SQLite", "Firebase", "ML Kit OCR"],
        },
        {
          label: "Frontend",
          items: ["React", "Next.js", "TypeScript", "JavaScript", "HTML5", "CSS3", "Tailwind CSS", "Livewire"],
        },
        {
          label: "Backend & Data",
          items: ["Laravel", "PHP", "Filament", "Node.js", "Express", "MySQL", "MongoDB", "REST API"],
        },
        {
          label: "AI, ML & Spasial",
          items: ["Python", "scikit-learn", "Streamlit", "TensorFlow.js", "ArcGIS Pro", "Git & GitHub", "Figma"],
        },
      ],
    },

    contributions: {
      title: "Kontribusi GitHub",
      activity: "Aktivitas GitHub",
      total: (count) => `${count.toLocaleString("id-ID")} kontribusi`,
      yearFilter: "Filter kontribusi berdasarkan tahun",
      calendar: (year) => `Kalender kontribusi GitHub tahun ${year}`,
      day: (count, date) => `${count} kontribusi pada ${date}`,
      summary: (count, year) => `${count.toLocaleString("id-ID")} kontribusi pada ${year}`,
      loading: (year) => `Memuat kontribusi GitHub tahun ${year}...`,
      empty: (year) => `Belum ada kontribusi publik tercatat pada ${year}.`,
      intensity: "Intensitas kontribusi",
      less: "Sedikit",
      more: "Banyak",
      monday: "Sen",
      wednesday: "Rab",
      friday: "Jum",
      error: "Data kontribusi GitHub tidak dapat dimuat saat ini.",
      retry: "Coba lagi",
      profile: "Buka profil GitHub",
    },

    contact: {
      heading: "Mari terhubung",
      intro:
        "Terbuka untuk kesempatan magang software engineering, proyek freelance web atau mobile, dan kolaborasi produk. Hubungi via email atau unduh CV terbaru saya di bawah.",
      cvTitle: "Curriculum Vitae",
      cvSubtitle: "Bahasa Inggris, PDF",
    },

    footer: {
      switchToLight: "Ganti ke mode terang",
      switchToDark: "Ganti ke mode gelap",
      switchLang: "Switch to English",
      locationTz: "WIB",
    },
  },
};

export default translations;

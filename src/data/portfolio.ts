export type Lang = "id" | "en";
export type SkillGroupKey = "all" | "network" | "systems" | "ops";

export interface ContentData {
  nav: {
    about: string;
    exp: string;
    edu: string;
    skills: string;
    projects: string;
    contact: string;
  };
  hero: {
    available: string;
    role: string;
    desc: string;
    ctaExp: string;
    ctaCv: string;
    ctaCvPending: string;
    ctaCvDone: string;
    ctaContact: string;
    stats: { num: string; label: string }[];
  };
  marquee: string[];
  about: {
    label: string;
    titleLead: string;
    titleEm: string;
    titleTail: string;
    paragraphs: string[];
    certs: { icon: string; name: string; meta: string }[];
  };
  experience: {
    label: string;
    titleLead: string;
    titleEm: string;
    items: {
      period: string;
      company: string;
      role: string;
      bullets: string[];
    }[];
  };
  education: {
    label: string;
    titleLead: string;
    titleEm: string;
    period: string;
    school: string;
    role: string;
  };
  cvBanner: {
    filename: string;
    subtitle: string;
    badge: string;
  };
  skills: {
    label: string;
    titleLead: string;
    titleEm: string;
    filters: { value: SkillGroupKey; label: string }[];
    categories: {
      group: Exclude<SkillGroupKey, "all">;
      title: string;
      tags: string[];
    }[];
  };
  projects: {
    label: string;
    titleLead: string;
    titleEm: string;
    openLabel: string;
    items: {
      index: string;
      name: string;
      desc: string;
      tech: string;
      url?: string;
    }[];
  };
  contact: {
    headingLead: string;
    headingEm: string;
    subtitle: string;
  };
}

export const portfolioContent: Record<Lang, ContentData> = {
  id: {
    nav: {
      about: "Tentang",
      exp: "Pengalaman",
      edu: "Pendidikan",
      skills: "Keahlian",
      projects: "Proyek",
      contact: "Kontak",
    },
    hero: {
      available: "Open to Work",
      role: "IT Support & Network Infrastructure Specialist",
      desc: "5+ tahun pengalaman menjaga operasional IT kantor tetap stabil — dari 200+ aset lintas 3 gedung, jaringan Mikrotik & UniFi, VPN antar kantor, monitoring proaktif, sampai support user, CCTV, printer, NAS, dan Accurate. Terbuka untuk role IT Support, IT Infrastructure, Network Support, Helpdesk, dan IT Operations.",
      ctaExp: "Lihat Pengalaman",
      ctaCv: "Download CV",
      ctaCvPending: "Menyiapkan…",
      ctaCvDone: "CV Terunduh",
      ctaContact: "Hubungi saya",
      stats: [
        { num: "5+", label: "Tahun pengalaman" },
        { num: "200+", label: "Perangkat dikelola" },
        { num: "3", label: "Gedung terhubung" },
        { num: "2", label: "Sertifikasi & training" },
      ],
    },
    marquee: [
      "Mikrotik VPN",
      "IT Asset Management",
      "Network Infrastructure",
      "Synology NAS",
      "Active Directory",
      "Proactive Monitoring",
      "UniFi Wireless",
      "Accurate 4/5 Support",
    ],
    about: {
      label: "Tentang",
      titleLead: "Menjaga ",
      titleEm: "operasional IT",
      titleTail: " tetap rapi dan stabil",
      paragraphs: [
        "IT professional dengan 5+ tahun pengalaman di support, jaringan, endpoint, monitoring, asset management, dan aplikasi operasional kantor — cocok untuk kebutuhan IT Support, IT Infrastructure, Network Support, Helpdesk, dan IT Operations.",
        "Di PT. Hidayah Insan Mulia, mengelola 200+ aset IT di tiga gedung berbeda — komputer, laptop, tablet, smartphone, TV, modem, printer, CCTV, lisensi, sparepart, dan perangkat pendukung lain dengan pencatatan asset berbasis barcode.",
        "Terbiasa bekerja dengan log pekerjaan yang rapi, monitoring proaktif, remote support untuk efisiensi waktu, dan troubleshooting lintas Windows, Linux, maupun macOS.",
      ],
      certs: [
        {
          icon: "🎓",
          name: "LAN Engineering",
          meta: "BNSP · Riwayat sertifikasi",
        },
        {
          icon: "🔐",
          name: "Mikrotik Certified Network Associate",
          meta: "MTCNA · Riwayat sertifikasi",
        },
      ],
    },
    experience: {
      label: "Pengalaman",
      titleLead: "Riwayat ",
      titleEm: "Kerja",
      items: [
        {
          period: "Aug 2019 – Dec 2024",
          company: "PT. Hidayah Insan Mulia",
          role: "Network & Infrastructure Staff",
          bullets: [
            "Meningkatkan kerapian asset tracking untuk 200+ aset IT di tiga gedung, termasuk komputer, laptop, tablet, smartphone, modem, TV, printer, CCTV, lisensi, dan sparepart dengan pencatatan berbasis barcode.",
            "Membuat histori pekerjaan dan masalah lebih mudah diaudit lewat pencatatan follow-up, report kerja, dan analisis masalah yang paling sering muncul.",
            "Menjaga akses jaringan antar gedung tetap tersedia dengan Mikrotik, managed switch, UniFi AP, routing, TCP/IP, dan VPN L2TP untuk lokasi yang tidak memungkinkan koneksi kabel atau tower.",
            "Membuat automasi Mikrotik untuk mempertahankan koneksi VPN kantor meski IP publik ISP berubah secara dinamis.",
            "Mempercepat respons gangguan dengan monitoring proaktif sehingga perangkat atau layanan bermasalah bisa diketahui sebelum menjadi komplain user.",
            "Menjaga sistem operasional kantor tetap berjalan, termasuk Accurate 4/5 offline, Synology NAS, Zentyal Active Directory, server fingerprint, CCTV, printer, scanner, dan remote support harian.",
            "Mempercepat deployment dan recovery endpoint melalui pemilihan spesifikasi, perakitan PC, cabling RJ45, instalasi OS massal berbasis cloning, backup/restore, data recovery, dan virus removal offline.",
          ],
        },
        {
          period: "2017 – 2018",
          company: "RSU. Hasanah Graha Afah",
          role: "IT Support",
          bullets: [
            "Instalasi dan pemeliharaan sistem komputer, software, dan jaringan untuk kebutuhan operasional rumah sakit.",
            "Menangani server, maintenance jaringan rutin, dan dukungan teknis untuk staf medis dan admin.",
          ],
        },
      ],
    },
    education: {
      label: "Pendidikan",
      titleLead: "Latar Belakang ",
      titleEm: "Pendidikan",
      period: "Lulus 2017",
      school: "SMK Muhammadiyah 2 Kuningan",
      role: "Teknik Komputer dan Jaringan (TKJ)",
    },
    cvBanner: {
      filename: "Angga_Saputra_CV_2026.pdf",
      subtitle: "IT Operations · Network Infrastructure · IT Asset Management · Updated 2026",
      badge: "2026",
    },
    skills: {
      label: "Keahlian",
      titleLead: "Yang Bisa ",
      titleEm: "Dilakukan",
      filters: [
        { value: "all", label: "Semua" },
        { value: "network", label: "Jaringan & VPN" },
        { value: "systems", label: "Sistem & Server" },
        { value: "ops", label: "Asset & Otomasi" },
      ],
      categories: [
        {
          group: "network",
          title: "Jaringan",
          tags: [
            "Mikrotik",
            "L2TP VPN",
            "Routing",
            "LAN / WAN",
            "TCP/IP",
            "UniFi WiFi",
            "Managed Switch",
            "Access Point",
            "WiFi Segmentation",
            "VPN Troubleshooting",
            "Dynamic IP Handling",
            "Wireless Optimization",
            "RJ45 Cabling",
            "Cable Crimping",
            "Cable Tester",
          ],
        },
        {
          group: "systems",
          title: "Sistem & Monitoring",
          tags: [
            "Windows",
            "Linux",
            "macOS",
            "Proactive Monitoring",
            "Remote Support",
            "OS Cloning",
            "Service Monitoring",
            "Endpoint Support",
            "User Support",
            "System Troubleshooting",
            "Multi-OS Support",
            "Preventive Maintenance",
          ],
        },
        {
          group: "ops",
          title: "Asset & Operasional",
          tags: [
            "IT Asset Tracking",
            "Barcode Asset",
            "Work Logging",
            "Inventory",
            "Reporting",
            "License Tracking",
            "Sparepart Stock",
            "Asset Audit",
            "Device Lifecycle",
            "Issue History",
            "Recurring Issue Analysis",
          ],
        },
        {
          group: "systems",
          title: "Aplikasi & Server",
          tags: [
            "Accurate 4/5",
            "Synology NAS",
            "Zentyal AD",
            "Fingerprint Server",
            "File Sharing",
            "Accounting App Support",
            "User Management",
            "Shared Storage",
            "Backup & Restore",
            "Access Permission",
            "Server Maintenance",
          ],
        },
        {
          group: "network",
          title: "Endpoint & Hardware",
          tags: [
            "PC Assembly",
            "Bulk OS Deployment",
            "Printer & Scanner",
            "CCTV",
            "Offline Virus Removal",
            "Hardware Sizing",
            "Laptop Support",
            "Mobile Device Support",
            "Data Recovery",
            "Deleted File Recovery",
            "Formatted Drive Recovery",
            "NVR / DVR",
            "Peripheral Troubleshooting",
          ],
        },
        {
          group: "ops",
          title: "Automation & Side Projects",
          tags: [
            "Mikrotik Automation",
            "Telegram Bot",
            "Web Tools",
            "Bot Automation",
            "Technical Research",
            "Scripted Workflow",
            "Alert Bot",
            "Simple Dashboard",
            "Process Automation",
            "Technical Documentation",
            "Utility Tools",
          ],
        },
      ],
    },
    projects: {
      label: "Proyek",
      titleLead: "Case Study ",
      titleEm: "Operasional",
      openLabel: "Buka",
      items: [
        {
          index: "01",
          name: "Multi-Site VPN Infrastructure",
          desc: "Membangun dan menjaga koneksi VPN L2TP antar 3 gedung menggunakan Mikrotik, termasuk automasi deteksi perubahan IP publik dinamis agar akses antar kantor tetap stabil.",
          tech: "Mikrotik · L2TP VPN · Dynamic IP",
        },
        {
          index: "02",
          name: "IT Asset Management System",
          desc: "Mengelola 200+ aset kantor dengan sistem barcode untuk mempercepat pencarian detail perangkat, status, lokasi, lisensi, histori aset, dan kebutuhan audit internal.",
          tech: "Barcode · Inventory · Asset History",
        },
        {
          index: "03",
          name: "Proactive Monitoring & IT Support Log",
          desc: "Menerapkan monitoring, pencatatan pekerjaan, follow-up, report, dan analisis pola gangguan agar masalah berulang bisa terlihat lebih cepat dan ditangani lebih terarah.",
          tech: "Monitoring · Work Log · Reporting",
        },
        {
          index: "04",
          name: "Endpoint Deployment & Recovery",
          desc: "Menyiapkan PC dari pemilihan spesifikasi, perakitan, OS deployment massal berbasis cloning, backup/restore, recovery file terhapus atau terformat, sampai penanganan virus berat lewat bootable antivirus agar setup dan recovery endpoint lebih cepat.",
          tech: "OS Cloning · Backup/Restore · Data Recovery",
        },
        {
          index: "05",
          name: "Office Systems Support",
          desc: "Mendukung sistem kantor harian seperti Accurate 4/5 offline, Synology NAS, Zentyal AD, printer, scanner, CCTV, fingerprint server, dan remote troubleshooting agar operasional user tetap berjalan.",
          tech: "Accurate · Synology · CCTV",
        },
        {
          index: "06",
          name: "Personal Web & Automation Tools",
          desc: "Membangun tools web dan bot sederhana untuk kebutuhan pribadi, termasuk Al-Quran digital, watchlist generator, dan Telegram price alert.",
          tech: "Web Tools · Telegram Bot",
          url: "https://quran.mungxbt.site/",
        },
      ],
    },
    contact: {
      headingLead: "Mari ",
      headingEm: "terhubung",
      subtitle: "Siap berdiskusi untuk kebutuhan IT Support, Network Infrastructure, atau IT Operations.",
    },
  },
  en: {
    nav: {
      about: "About",
      exp: "Experience",
      edu: "Education",
      skills: "Skills",
      projects: "Projects",
      contact: "Contact",
    },
    hero: {
      available: "Open to Work",
      role: "IT Support & Network Infrastructure Specialist",
      desc: "5+ years keeping office IT operations stable — covering 200+ assets across 3 buildings, Mikrotik and UniFi networks, inter-office VPN, proactive monitoring, user support, CCTV, printers, NAS, and Accurate accounting software. Open to IT Support, IT Infrastructure, Network Support, Helpdesk, and IT Operations roles.",
      ctaExp: "View Experience",
      ctaCv: "Download CV",
      ctaCvPending: "Preparing…",
      ctaCvDone: "CV Downloaded",
      ctaContact: "Contact me",
      stats: [
        { num: "5+", label: "Years of experience" },
        { num: "200+", label: "Devices managed" },
        { num: "3", label: "Buildings networked" },
        { num: "2", label: "Certifications & training" },
      ],
    },
    marquee: [
      "Mikrotik VPN",
      "IT Asset Management",
      "Network Infrastructure",
      "Synology NAS",
      "Active Directory",
      "Proactive Monitoring",
      "UniFi Wireless",
      "Accurate 4/5 Support",
    ],
    about: {
      label: "About",
      titleLead: "Keeping ",
      titleEm: "IT operations",
      titleTail: " organized and stable",
      paragraphs: [
        "I'm an IT professional with 5+ years of experience across support, networks, endpoints, monitoring, asset management, and office operations software — a fit for IT Support, IT Infrastructure, Network Support, Helpdesk, and IT Operations roles.",
        "At PT. Hidayah Insan Mulia, I managed 200+ IT assets across three office buildings — PCs, laptops, tablets, smartphones, TVs, modems, printers, CCTV, licenses, spare parts, and supporting devices with barcode-based asset tracking.",
        "I work with structured task logs, proactive monitoring, remote support for faster response, and hands-on troubleshooting across Windows, Linux, and macOS.",
      ],
      certs: [
        {
          icon: "🎓",
          name: "LAN Engineering",
          meta: "BNSP · Certification history",
        },
        {
          icon: "🔐",
          name: "Mikrotik Certified Network Associate",
          meta: "MTCNA · Certification history",
        },
      ],
    },
    experience: {
      label: "Experience",
      titleLead: "Work ",
      titleEm: "History",
      items: [
        {
          period: "Aug 2019 – Dec 2024",
          company: "PT. Hidayah Insan Mulia",
          role: "Network & Infrastructure Staff",
          bullets: [
            "Improved asset tracking hygiene for 200+ IT assets across three buildings, including computers, laptops, tablets, smartphones, modems, TVs, printers, CCTV, licenses, and spare parts using barcode-based tracking.",
            "Made task and issue history easier to audit through structured follow-up records, work reports, and recurring-issue analysis.",
            "Kept inter-building network access available with Mikrotik, managed switches, UniFi APs, routing, TCP/IP, and L2TP VPN for sites that could not be connected by cable or tower.",
            "Built Mikrotik automation to maintain office VPN connectivity despite dynamic ISP public IP changes.",
            "Improved incident response with proactive monitoring so problematic devices or services could be detected before becoming user complaints.",
            "Kept daily office systems running, including Accurate 4/5 offline, Synology NAS, Zentyal Active Directory, fingerprint servers, CCTV, printers, scanners, and remote support.",
            "Improved endpoint deployment and recovery through specification selection, PC assembly, RJ45 cabling, mass OS deployment with cloning, backup/restore, data recovery, and offline virus removal.",
          ],
        },
        {
          period: "2017 – 2018",
          company: "RSU. Hasanah Graha Afah",
          role: "IT Support",
          bullets: [
            "Installed, evaluated, and continuously improved computer systems, software, and network infrastructure for hospital operations.",
            "Responsible for server management, routine network maintenance, and technical support for clinical and administrative staff.",
          ],
        },
      ],
    },
    education: {
      label: "Education",
      titleLead: "Educational ",
      titleEm: "Background",
      period: "Graduated 2017",
      school: "SMK Muhammadiyah 2 Kuningan",
      role: "Computer Network Engineering (TKJ)",
    },
    cvBanner: {
      filename: "Angga_Saputra_CV_2026.pdf",
      subtitle: "IT Operations · Network Infrastructure · IT Asset Management · Updated 2026",
      badge: "2026",
    },
    skills: {
      label: "Skills",
      titleLead: "Technical ",
      titleEm: "Toolkit",
      filters: [
        { value: "all", label: "All" },
        { value: "network", label: "Network & VPN" },
        { value: "systems", label: "Systems & Server" },
        { value: "ops", label: "Asset & Automation" },
      ],
      categories: [
        {
          group: "network",
          title: "Network",
          tags: [
            "Mikrotik",
            "L2TP VPN",
            "Routing",
            "LAN / WAN",
            "TCP/IP",
            "UniFi WiFi",
            "Managed Switch",
            "Access Point",
            "WiFi Segmentation",
            "VPN Troubleshooting",
            "Dynamic IP Handling",
            "Wireless Optimization",
            "RJ45 Cabling",
            "Cable Crimping",
            "Cable Tester",
          ],
        },
        {
          group: "systems",
          title: "Systems & Monitoring",
          tags: [
            "Windows",
            "Linux",
            "macOS",
            "Proactive Monitoring",
            "Remote Support",
            "OS Cloning",
            "Service Monitoring",
            "Endpoint Support",
            "User Support",
            "System Troubleshooting",
            "Multi-OS Support",
            "Preventive Maintenance",
          ],
        },
        {
          group: "ops",
          title: "Asset & Operations",
          tags: [
            "IT Asset Tracking",
            "Barcode Asset",
            "Work Logging",
            "Inventory",
            "Reporting",
            "License Tracking",
            "Sparepart Stock",
            "Asset Audit",
            "Device Lifecycle",
            "Issue History",
            "Recurring Issue Analysis",
          ],
        },
        {
          group: "systems",
          title: "Apps & Servers",
          tags: [
            "Accurate 4/5",
            "Synology NAS",
            "Zentyal AD",
            "Fingerprint Server",
            "File Sharing",
            "Accounting App Support",
            "User Management",
            "Shared Storage",
            "Backup & Restore",
            "Access Permission",
            "Server Maintenance",
          ],
        },
        {
          group: "network",
          title: "Endpoint & Hardware",
          tags: [
            "PC Assembly",
            "Bulk OS Deployment",
            "Printer & Scanner",
            "CCTV",
            "Offline Virus Removal",
            "Hardware Sizing",
            "Laptop Support",
            "Mobile Device Support",
            "Data Recovery",
            "Deleted File Recovery",
            "Formatted Drive Recovery",
            "NVR / DVR",
            "Peripheral Troubleshooting",
          ],
        },
        {
          group: "ops",
          title: "Automation & Side Projects",
          tags: [
            "Mikrotik Automation",
            "Telegram Bot",
            "Web Tools",
            "Bot Automation",
            "Technical Research",
            "Scripted Workflow",
            "Alert Bot",
            "Simple Dashboard",
            "Process Automation",
            "Technical Documentation",
            "Utility Tools",
          ],
        },
      ],
    },
    projects: {
      label: "Projects",
      titleLead: "Operational ",
      titleEm: "Case Studies",
      openLabel: "Open",
      items: [
        {
          index: "01",
          name: "Multi-Site VPN Infrastructure",
          desc: "Built and maintained L2TP VPN connectivity across 3 office buildings using Mikrotik, including dynamic public IP automation to keep inter-office access stable.",
          tech: "Mikrotik · L2TP VPN · Dynamic IP",
        },
        {
          index: "02",
          name: "IT Asset Management System",
          desc: "Managed 200+ office assets with barcode tracking for faster lookup of device details, status, location, licenses, asset history, and internal audit needs.",
          tech: "Barcode · Inventory · Asset History",
        },
        {
          index: "03",
          name: "Proactive Monitoring & IT Support Log",
          desc: "Applied monitoring, task logging, follow-up, reporting, and recurring-issue analysis so repeated issues could be spotted earlier and handled more directly.",
          tech: "Monitoring · Work Log · Reporting",
        },
        {
          index: "04",
          name: "Endpoint Deployment & Recovery",
          desc: "Prepared PCs from specification selection and assembly to mass OS deployment with cloning, backup/restore, deleted or formatted file recovery, and severe malware cleanup to speed up endpoint setup and recovery.",
          tech: "OS Cloning · Backup/Restore · Data Recovery",
        },
        {
          index: "05",
          name: "Office Systems Support",
          desc: "Supported daily office systems including Accurate 4/5 offline, Synology NAS, Zentyal AD, printers, scanners, CCTV, fingerprint servers, and remote troubleshooting to keep user operations running.",
          tech: "Accurate · Synology · CCTV",
        },
        {
          index: "06",
          name: "Personal Web & Automation Tools",
          desc: "Built small personal web tools and bots, including a digital Quran app, watchlist generator, and Telegram price alert bot.",
          tech: "Web Tools · Telegram Bot",
          url: "https://quran.mungxbt.site/",
        },
      ],
    },
    contact: {
      headingLead: "Let's ",
      headingEm: "connect",
      subtitle: "Open to discussing IT Support, Network Infrastructure, or IT Operations roles.",
    },
  },
};

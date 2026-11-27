export const IDENTITY = {
  name: 'Habib Al Farizi',
  roleTag: 'Software, Infrastructure & Systems',
  location: 'Pekanbaru, Indonesia',
  email: 'habibalfrz07@gmail.com',
  phone: '+62 823-2324-2264',
  experienceSince: 'Since 2023',
  availability: 'Open for roles & projects',
  // Drop your portrait into public/images/profile/avatar.jpg and set portraitSrc to '/images/profile/avatar.jpg'
  portraitSrc: '/images/profile/profile.webp',
  portraitAlt: 'Portrait of Habib Al Farizi',
  // TODO: Paste your Google Drive CV/Resume link below (e.g. 'https://drive.google.com/file/d/.../view')
  resumeUrl: 'https://drive.google.com/file/d/1B8QCyR0UXSA9Iq-m_y8IF-UtlSgHvMUl/view?usp=sharing',
  // TODO: Paste your real profile URLs below when ready; empty links are hidden automatically
  githubUrl: 'https://github.com/habibalfrz',
  linkedinUrl: 'https://www.linkedin.com/in/habibalfrz/',
};

export const VALID_MODES = ['software', 'infra', 'systems'];

export const MODE_OPTIONS = [
  { id: 'software', label: 'Software' },
  { id: 'infra', label: 'Infra & IoT' },
  { id: 'systems', label: 'Systems' },
];

export const MODES = {
  software: {
    headline: 'Building web, mobile, and enterprise systems end to end.',
    summary:
      'I design and ship production applications across backend APIs, web dashboards, and Android mobile, backed by solid database engineering and deployment ownership.',
    projectOrder: [1, 2, 3, 4, 6, 5],
    pillars: [
      {
        role: 'core',
        label: 'Core Focus',
        title: 'Fullstack & Mobile Engineering',
        scope: 'Maintainable multi-platform systems from database schema to user interface.',
        items: [
          'C# & ASP.NET Core (Controller-based REST APIs)',
          'Laravel, Node.js, Vue 3 & TypeScript',
          'Kotlin (Android)',
          'Multi-tenant & RBAC systems',
        ],
      },
      {
        role: 'supporting',
        label: 'Supporting',
        title: 'Database & Concurrency',
        scope: 'Data integrity and reliable performance under operational load.',
        items: [
          'PostgreSQL & MySQL / MariaDB',
          'Query Optimization & Indexing',
          'Transactions & Pessimistic Locking',
          'Schema-based Authorization',
        ],
      },
      {
        role: 'supporting',
        label: 'Supporting',
        title: 'Deployment & Hardware Integration',
        scope: 'Taking software beyond localhost into production environments.',
        items: [
          'Docker, Proxmox LXC & Nginx Reverse Proxy',
          'GitHub Actions CI/CD',
          'Real-time Protocols (WebSockets, MQTT, ADMS)',
        ],
      },
    ],
  },

  infra: {
    headline: 'Bridging bare-metal servers, IoT hardware, and production apps.',
    summary:
      'I provision isolated server environments, configure enterprise networking, and engineer edge-computing middleware to keep operational systems online and observable.',
    projectOrder: [3, 1, 2, 4, 6, 5],
    pillars: [
      {
        role: 'core',
        label: 'Core Focus',
        title: 'Server, Virtualization & Networking',
        scope: 'On-premise virtualization, container isolation, and network reliability.',
        items: [
          'Proxmox VE (Production & Staging)',
          'Isolated LXC Containers, Docker & Nginx Reverse Proxy',
          'MikroTik (MTCNA), Router & Managed Switch Configuration',
          'LAN & CCTV Infrastructure',
        ],
      },
      {
        role: 'supporting',
        label: 'Supporting',
        title: 'Edge Computing & IoT Telemetry',
        scope: 'Connecting physical medical and biometric hardware directly to software pipelines.',
        items: [
          'NVIDIA Jetson Middleware',
          'HL7/TCP Raw Data Ingestion',
          'MQTT (Aedes) & WebSockets (Sub-second Latency)',
          'Watchdog Timers, Data Throttling & ZKTeco Biometric ADMS',
        ],
      },
      {
        role: 'supporting',
        label: 'Supporting',
        title: 'Production Backend Ownership',
        scope: 'Application internals tuned for clean hosting, routing, and uptime.',
        items: [
          'ASP.NET Core & Node.js Deployment',
          'PostgreSQL Isolation & Tuning',
          'GitHub Actions Automation',
          'Multi-service Hosting Architecture',
        ],
      },
    ],
  },

  systems: {
    headline: 'Turning manual operational bottlenecks into measurable software.',
    summary:
      'I translate complex organizational workflows into practical architectures, owning the full lifecycle from requirement analysis to daily production adoption.',
    projectOrder: [1, 4, 6, 2, 3, 5],
    pillars: [
      {
        role: 'core',
        label: 'Core Focus',
        title: 'Business Process Transformation',
        scope: 'Replacing manual workflows with structured, auditable digital systems.',
        items: [
          'Systems Analysis & Design',
          'Operational Workflow Automation',
          'Complex RBAC & Departmental Hierarchy Modeling',
          'Multi-Channel Business Ecosystem Scoping',
        ],
      },
      {
        role: 'supporting',
        label: 'Supporting',
        title: 'Full-Stack Technical Feasibility',
        scope: 'Grounding business requirements in realistic web, mobile, IoT, and server execution.',
        items: [
          'End-to-End Delivery (Web, Android, API, Infra)',
          'Enterprise Architecture & Integration',
          'Database Modeling',
          'Cost-Efficient On-Premise & Cloud Deployment',
        ],
      },
      {
        role: 'supporting',
        label: 'Supporting',
        title: 'Technical Leadership & Communication',
        scope: 'Aligning non-technical stakeholders, end-users, and development teams.',
        items: [
          'Taught Informatics to 220+ Students (7 Classes)',
          'Led 10-Member Academic Division',
          'Mentored 5 National ICT (GEMASTIK) Teams',
          'Direct IT Support & User Adoption',
        ],
      },
    ],
  },
};

export const PROJECTS = {
  1: {
    id: 1,
    name: 'AORTA: Hospital HRIS & Biometric Platform',
    year: '2026',
    status: 'Production',
    images: [
      { src: '/images/aorta/aorta-1.webp', alt: 'AORTA HRIS main dashboard' },
      { src: '/images/aorta/aorta-2.webp', alt: 'AORTA attendance reconciliation view' },
      { src: '/images/aorta/aorta-3.webp', alt: 'AORTA shift and schedule management' },
      { src: '/images/aorta/aorta-4.webp', alt: 'AORTA employee and RBAC permissions' },
      { src: '/images/aorta/aorta-5.webp', alt: 'AORTA biometric ADMS integration' },
    ],
    placeholderSlides: [],
    // Set repoVisibility to 'public' or 'private', and paste repoUrl for public repositories
    repoVisibility: 'private',
    repoUrl: '',
    tags: ['C#', 'ASP.NET Core', 'Vue 3', 'PostgreSQL', 'ZKTeco ADMS', 'Proxmox LXC', 'Nginx'],
    framing: {
      software:
        'Independently engineered a full-cycle hospital HRIS with a schedule-driven attendance reconciliation engine, automated shift/overtime calculation, and granular per-user RBAC.',
      infra:
        'Provisioned and deployed across isolated on-premise Proxmox LXC containers behind an Nginx reverse proxy, integrating live ZKTeco biometric endpoints via ADMS protocols.',
      systems:
        'Digitalized daily HR and shift operations across clinical and non-clinical hospital hierarchies, replacing fragmented attendance tracking with a single production platform.',
    },
    spec: {
      context:
        'Hospital units required accurate multi-shift attendance reconciliation and strict departmental access control.',
      architecture:
        'Modular ASP.NET Core API + Vue 3 SPA + PostgreSQL with schema-based permission provisioning, ADMS biometric ingestion, and isolated LXC staging/production containers.',
      impact: 'Running in active daily production across all hospital units with low-latency internal throughput.',
    },
  },
  2: {
    id: 2,
    name: 'KMU5000 (Komunitas 5000): Cooperative Digital Ecosystem',
    year: '2026',
    status: 'Freelance Delivery',
    images: [
      { src: '/images/cooperative/kmu5000-1.webp', alt: 'KMU5000 web landing and portal' },
      { src: '/images/cooperative/kmu5000-2.webp', alt: 'KMU5000 admin dashboard overview' },
      { src: '/images/cooperative/kmu5000-3.webp', alt: 'KMU5000 member management view' },
      { src: '/images/cooperative/kmu5000-4.webp', alt: 'KMU5000 operational records' },
      { src: '/images/cooperative/mobile-kmu-1.webp', alt: 'KMU5000 Android Kotlin app screen 1', fit: 'contain' },
      { src: '/images/cooperative/mobile-kmu-2.webp', alt: 'KMU5000 Android Kotlin app screen 2', fit: 'contain' },
      { src: '/images/cooperative/mobile-kmu-3.webp', alt: 'KMU5000 Android Kotlin app screen 3', fit: 'contain' },
      { src: '/images/cooperative/mobile-kmu-4.webp', alt: 'KMU5000 Android Kotlin app screen 4', fit: 'contain' },
    ],
    placeholderSlides: [],
    repoVisibility: 'private',
    repoUrl: '',
    tags: ['ASP.NET Core', 'Controller Architecture', 'Vue.js', 'Kotlin (Android)', 'REST API'],
    framing: {
      software:
        'Architected and built a unified multi-platform system for KMU5000 featuring a Controller-based ASP.NET Core backend API, Vue.js public landing page and admin dashboard, and a native Kotlin Android application.',
      infra:
        'Designed a clean multi-client service topology separating public web traffic, internal administrative operations, and mobile API endpoints under a unified backend architecture.',
      systems:
        "Translated KMU5000's cooperative operational model into three dedicated digital touchpoints: public acquisition, back-office administration, and member mobile access.",
    },
    spec: {
      context:
        'KMU5000 (Komunitas 5000) needed an integrated digital presence spanning public information, internal management, and Android-first member access.',
      architecture:
        'Structured ASP.NET Core REST API (Controller pattern) serving a Vue.js Landing Page, Vue.js Admin Dashboard, and native Kotlin Android app.',
      impact: 'Delivered a cohesive cross-platform freelance ecosystem with a single source of truth across web and mobile.',
    },
  },
  3: {
    id: 3,
    name: 'Healthcare IoT Operating Room Middleware',
    year: '2026',
    status: 'Edge / IoT · Trial-Validated',
    images: [
      { src: '/images/iot-middleware/iot-middleware-1.webp', alt: 'Healthcare IoT real-time operating room telemetry monitor' },
    ],
    placeholderSlides: [],
    repoVisibility: 'private',
    repoUrl: '',
    tags: ['NVIDIA Jetson', 'Node.js', 'Docker', 'HL7/TCP', 'MQTT (Aedes)', 'WebSockets'],
    framing: {
      software:
        'Built and trial-validated an event-driven Node.js middleware with an in-memory device state manager, watchdog timers, and data throttling to stream telemetry to a real-time web dashboard.',
      infra:
        'Deployed containerized edge middleware on NVIDIA Jetson to ingest raw HL7/TCP packets from operating room devices and broadcast via MQTT and WebSockets with sub-second latency in live trials.',
      systems:
        'Bridged isolated operating room medical hardware to a centralized real-time monitoring dashboard engineered to stay reliable during network interruptions.',
    },
    spec: {
      context:
        'Operating room devices output raw HL7/TCP telemetry that needed reliable, real-time visualization without data loss.',
      architecture:
        'Dockerized Node.js service on NVIDIA Jetson parsing HL7/TCP, publishing via Aedes MQTT & WebSockets with watchdog timers and throttling.',
      impact:
        'Completed end-to-end build and passed live trial validation with sub-second telemetry delivery and automated fault recovery (pre-commercial).',
    },
  },
  4: {
    id: 4,
    name: 'Hospital Operational Suite (Support Center, Smile & Registration)',
    year: '2025-2026',
    status: 'Production',
    images: [
      { src: '/images/hospital-suite/sc-1.webp', alt: 'Hospital Support Center dashboard' },
      { src: '/images/hospital-suite/sc-2.webp', alt: 'Hospital Support Center billing engine' },
      { src: '/images/hospital-suite/sc-3.webp', alt: 'Hospital Support Center receipt automation' },
      { src: '/images/hospital-suite/sc-4.webp', alt: 'Hospital Support Center reporting' },
      { src: '/images/hospital-suite/sc-5.webp', alt: 'Hospital Support Center configuration' },
      { src: '/images/hospital-suite/smile-1.webp', alt: 'Andini Smile patient feedback interface' },
      { src: '/images/hospital-suite/smile-2.webp', alt: 'Andini Smile sentiment routing view' },
      { src: '/images/hospital-suite/registrasi-1.webp', alt: 'Andini Registration patient queue view' },
      { src: '/images/hospital-suite/registrasi-2.webp', alt: 'Andini Registration concurrent booking check' },
      { src: '/images/hospital-suite/registrasi-3.webp', alt: 'Andini Registration confirmation screen' },
    ],
    placeholderSlides: [],
    repoVisibility: 'private',
    repoUrl: '',
    tags: ['Laravel', 'PostgreSQL', 'Pessimistic Locking', 'Workflow Automation', 'Proxmox VE'],
    framing: {
      software:
        'Engineered three focused web apps featuring automated fee-sharing & receipt engines, sentiment-based feedback routing, and concurrent-safe registration using DB transactions and pessimistic locking.',
      infra:
        "Hosted and maintained within the hospital's internal Proxmox VE server infrastructure to ensure reliable daily clinical and billing operations.",
      systems:
        'Cut doctor receipt processing for 30 to 50 batches from 5 to 12.5 hours down to ~1.5 hours, prevented duplicate registrations, and raised hospital Google ratings from 3.9 to 4.3.',
    },
    spec: {
      context:
        'Manual Excel billing, duplicate patient queue entries under concurrent load, and unrouted patient feedback created operational friction.',
      architecture:
        'Three targeted Laravel web applications backed by transactional relational databases and internal Proxmox hosting.',
      impact:
        'Up to 88% reduction in billing receipt processing time; Google rating increased from 3.9 to 4.3; zero duplicate registrations.',
    },
  },
  5: {
    id: 5,
    name: 'Multi-Tenant SaaS, Marketplace APIs & Decision Support (PWA)',
    year: '2023-2025',
    status: 'Foundational',
    images: [
      { src: '/images/saas-pwa/saas-pwa-1.webp', alt: 'Multi-tenant SaaS & PWA interface 1' },
      { src: '/images/saas-pwa/saas-pwa-2.webp', alt: 'Multi-tenant SaaS & PWA interface 2' },
      { src: '/images/saas-pwa/saas-pwa-3.webp', alt: 'Multi-tenant SaaS & PWA interface 3' },
    ],
    placeholderSlides: [],
    repoVisibility: 'public',
    repoLinks: [
      { label: 'Mapick SaaS (GitHub)', url: 'https://github.com/Habibalfrz/Mapick-SaaS-Edition' },
      { label: 'SISKA v2 (GitHub)', url: 'https://github.com/Habibalfrz/siska-v2' },
    ],
    tags: ['REST API', 'Multi-Tenant DB', 'Flutter API', 'PWA', 'TOPSIS'],
    framing: {
      software:
        'Built multi-tenant REST APIs supporting Flutter mobile apps (Extracurricular SaaS), electronic repair marketplace services with loyalty points (Argenesia), and a TOPSIS-based PWA (Mapick).',
      infra:
        'Designed shared multi-tenant database schemas and clean backend service boundaries to isolate institutional data across schools and vendors.',
      systems:
        'Modeled multi-role workflows across administrators, instructors, technicians, and students, combining automated online exam scoring and structured decision support.',
    },
    spec: {
      context:
        'Distinct academic and commercial platforms requiring mobile-ready APIs, multi-school isolation, and multi-criteria decision algorithms.',
      architecture:
        'Multi-tenant relational schemas, RESTful APIs integrated with mobile clients, loyalty ledger logic, and installable PWA frontend.',
      impact:
        'Delivered end-to-end backend foundations for mobile apps and completed undergraduate thesis with role-based TOPSIS validation.',
    },
  },
  6: {
    id: 6,
    name: 'Hospital Electromedical Ticketing System',
    year: '2025-2026',
    status: 'Production · Open Source',
    images: [
      { src: '/images/mini-ticketing/mini-ticketing-elektromedis-1.webp', alt: 'Electromedical ticketing dashboard' },
      { src: '/images/mini-ticketing/mini-ticketing-elektromedis-2.webp', alt: 'Electromedical repair ticket workflow' },
    ],
    placeholderSlides: [],
    repoVisibility: 'public',
    repoLinks: [
      { label: 'Mini-Ticketing (GitHub)', url: 'https://github.com/Habibalfrz/Mini-Ticketing' },
    ],
    tags: ['Web Ticketing', 'Electromedical Ops', 'Issue Tracking', 'Hospital Maintenance'],
    framing: {
      software:
        'Built a focused ticketing application for hospital electromedical teams to log equipment faults, assign technicians, and track repair resolution.',
      infra:
        'Deployed for internal hospital biomedical maintenance workflows, giving hardware teams a centralized record of medical device servicing.',
      systems:
        'Replaced ad-hoc verbal and chat repair requests with structured ticket prioritization, status tracking, and auditable maintenance logs.',
    },
    spec: {
      context:
        'Hospital electromedical staff needed a lightweight, dedicated system to track medical equipment maintenance requests without heavy enterprise overhead.',
      architecture:
        'Focused web ticketing app with fault intake, technician assignment, and status lifecycle tracking.',
      impact: 'Streamlined medical device repair reporting and gave teams clear visibility into open and resolved equipment tickets.',
    },
  },
};

export const EXPERIENCE = [
  {
    org: 'RS Andini',
    location: 'Pekanbaru, Indonesia',
    date: 'Oct 2025 - Present',
    roles: [
      { title: 'Programmer (Fullstack & IT Support)', period: 'Apr 2026 - Present' },
      { title: 'Programmer Intern (Program Magang Nasional, Kemnaker RI)', period: 'Oct 2025 - Apr 2026' },
    ],
    bullets: [
      'Engineered and deployed AORTA HRIS (ASP.NET Core, Vue 3, PostgreSQL) with ZKTeco ADMS biometric integration into active daily hospital production.',
      'Built operational automation tools (Support Center, Andini Smile, Andini Registration) delivering measurable time savings and rating growth.',
      'Managed production Proxmox VE environments and provisioned isolated LXC staging/production servers with Nginx reverse proxy alongside network/IT support.',
    ],
  },
  {
    org: 'Healthcare Technology Contract (Undisclosed Client)',
    location: 'Pekanbaru, Indonesia',
    date: 'Apr 2026 - Aug 2026',
    roles: [{ title: 'Lead Fullstack & IoT Developer (Contract)', period: '' }],
    bullets: [
      'Built and trial-validated NVIDIA Jetson healthcare IoT middleware (Node.js, Docker, HL7/TCP, MQTT, WebSockets) for sub-second operating room telemetry.',
      'Engineered in-memory device state management, watchdog timers, and data throttling for fault-resilient streaming.',
    ],
  },
  {
    org: 'Freelance Software Engineer (Independent)',
    location: 'Pekanbaru, Indonesia',
    date: '2025 - Present',
    roles: [{ title: 'Fullstack & Mobile Developer', period: '' }],
    bullets: [
      'Delivered multi-platform client systems built with Laravel and ASP.NET Core backends, Vue.js web apps & admin dashboards, and native Kotlin Android applications.',
      'Scoped business workflows, database schemas, and end-to-end production deployments for cooperative and commercial clients.',
    ],
  },
  {
    org: 'Argenesia (PT. Arg Solusi Teknologi)',
    location: 'Padang, Indonesia',
    date: 'Jan 2023 - Jun 2023',
    roles: [{ title: 'Fullstack Developer Intern', period: '' }],
    bullets: [
      'Designed database schemas, backend web services, admin dashboard, and loyalty points engine for an electronic repair SaaS marketplace integrated with a mobile app.',
    ],
  },
];

export const LEADERSHIP = [
  {
    label: 'Teaching',
    date: 'Jul 2024 - Dec 2024',
    title: 'SMAN 15 Pekanbaru: Informatics Teacher Intern',
    description:
      'Taught and managed 7 classes (220+ students), translating computational concepts into structured curricula and assessments.',
  },
  {
    label: 'Organization',
    date: 'Jan 2024 - Dec 2024',
    title: 'Electronics Engineering Student Association: Head of Academic Achievement Division',
    description:
      'Led 10 staff members and curated/mentored 5 delegation teams (10 students) for GEMASTIK (National ICT Competition).',
  },
];

export const EDUCATION = {
  date: 'Graduated Sep 2025',
  title: 'State University of Padang: Bachelor of Informatics Education',
  coursework:
    'Coursework: Enterprise Architecture & Integration, Systems Analysis & Design, Management Information Systems, Database Systems Design.',
  certifications: [
    { name: 'MikroTik Certified Network Associate', code: 'MTCNA' },
    { name: 'Fullstack Web Developer Career Path', code: 'CodePolitan' },
  ],
};

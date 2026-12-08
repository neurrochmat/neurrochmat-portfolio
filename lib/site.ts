export { siteUrl, email, author, social } from "./profile";

export type SkillCategory = {
  category: string;
  skills: string[];
};

export const skillsByCategory: SkillCategory[] = [
  {
    category: "Frontend & Mobile",
    skills: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Shadcn UI",
      "Flutter & Dart",
      "Leaflet JS",
      "JavaScript",
    ],
  },
  {
    category: "Backend & Realtime",
    skills: [
      "Laravel",
      "PHP",
      "RESTful APIs",
      "WebSockets",
      "Filament",
      "Node.js",
      "Python",
      "Xendit & Midtrans Webhooks",
    ],
  },
  {
    category: "Enterprise ERP & Cloud/K8s",
    skills: [
      "iDempiere ERP",
      "Kubernetes",
      "CloudNativePG",
      "Docker",
      "Microsoft Azure",
      "Google Cloud Run",
      "Linux",
      "MikroTik RouterOS (MTCNA)",
    ],
  },
  {
    category: "Databases & Data Pipelines",
    skills: [
      "PostgreSQL",
      "MySQL",
      "Redis",
      "Oracle SQL",
      "Supabase",
      "Firebase Realtime DB",
      "Python ETL Cleansing",
      "SQL Migration",
    ],
  },
  {
    category: "Applied AI & IoT",
    skills: [
      "Google Gemini API",
      "Azure AI Foundry",
      "RAG & Prompt Engineering",
      "TensorFlow / Keras",
      "TensorFlow Lite",
      "Microsoft Fabric",
      "ESP32 (C++ / PlatformIO)",
    ],
  },
];

export type ProjectTradeoff = {
  decision: string;
  rationale: string;
};

export type CategorizedTech = {
  category: string;
  items: string[];
};

export type Project = {
  slug: string;
  number: string;
  title: string;
  headline: string;
  seoDescription: string;
  tagline: string;
  date: string;
  category: string[];
  ownership:
    | "Solo Full Stack Project"
    | "Team Leader"
    | "Team Developer"
    | "Solo Developer";
  summary: string;
  role: string;
  timeline: string;
  team: string;
  year: string;
  color: string;
  ink: string;
  hero: string;
  homeHero?: string;
  problem: string;
  personalContribution: string;
  technicalHighlights: string[];
  tradeoffs?: ProjectTradeoff[];
  features?: string[];
  categorizedTech?: CategorizedTech[];
  metrics?: {
    stars: number;
    forks: number;
    views: string;
  };
  challenge: string;
  approach: string;
  results: string;
  technologies: string[];
  images: string[];
  outcomes: { value: string; label: string }[];
  source: string;
  demo?: string;
  demoLabel?: string;
  demoQualifier?: string;
  limitations?: string;
  relatedNoteSlug?: string;
};

export { isDarkProjectHero } from "./project-visuals";

export const projects: Project[] = [
  {
    slug: "idempiere-erp-k8s",
    number: "01",
    title: "iDempiere ERP & K3s Migration",
    headline: "Ongoing Enterprise ERP on Kubernetes",
    seoDescription:
      "Ongoing MagangHub Kemnaker internship case study at PT Swadaya Graha (Semen Indonesia Group) in Gresik: Sysadmin and Database Migration for iDempiere 13 ERP on K3s Kubernetes and CloudNativePG PostgreSQL 18.",
    tagline:
      "Ongoing iDempiere 13 ERP sysadmin operations, Python master-data cleansing, and transactional PostgreSQL migrations on K3s.",
    date: "Nov 2026 – Present",
    category: ["ENTERPRISE ERP", "KUBERNETES", "DATABASE MIGRATION"],
    ownership: "Team Developer",
    summary:
      "As part of the MagangHub Kemnaker program at PT Swadaya Graha (Semen Indonesia Group) in Gresik, I work as Sysadmin and Database Migration engineer on an ongoing iDempiere 13 ERP implementation running on K3s Kubernetes and CloudNativePG PostgreSQL 18. The work focuses on keeping cluster workloads healthy while cleansing and loading tens of thousands of master records reliably.",
    role: "IT Staff Intern (Sysadmin & Database Migration)",
    timeline: "Nov 2026 – Present (Ongoing)",
    team: "PT Swadaya Graha (Semen Indonesia Group) · Kab. Gresik",
    year: "2026",
    color: "#2b57d6",
    ink: "#ffffff",
    hero: "/projects/idempiere-erp-home.jpg",
    homeHero: "/projects/idempiere-erp-home.jpg",
    problem:
      "During an active ERP rollout, how do you migrate 60,400+ product SKUs, 6,660+ business partners, 321 Chart of Accounts entries, and 9 Segregation-of-Duties roles into iDempiere 13 on Kubernetes without orphan foreign keys, credential drift, or partial state?",
    personalContribution:
      "Serving as Sysadmin and Database Migration intern, I manage K3s cluster pods and CloudNativePG PostgreSQL 18 backups/credentials, author Python ETL cleansing scripts and single-transaction SQL COPY migration pipelines, provision multi-org tenants and SoD roles, and maintain rollback runbooks as testing progresses.",
    features: [
      "Python ETL pipeline normalizing master Excel workbooks (COA, Finance, Master Data) into validated staging CSVs.",
      "Initial tenant and multi-org setup (HO, PL1, PL2) preserving valid AD_Tree, C_Calendar, and C_AcctSchema trees.",
      "Single-transaction SQL migration (BEGIN; ... COMMIT; with ON_ERROR_STOP=1) and bulk PostgreSQL COPY loading.",
      "Segregation-of-Duties (SoD) access matrix setup across 9 SG_* roles and 11 operational user accounts.",
      "Pre-migration pg_dump snapshots and verified rollback procedures on CloudNativePG PostgreSQL 18.",
      "Docusaurus internal engineering documentation covering cleansing rules, ID mappings, role access, and recovery.",
    ],
    technicalHighlights: [
      "Cleansed and staged 60,409 product SKUs and 6,660 Business Partners for atomic PostgreSQL COPY loading.",
      "Reconciled 321 Chart of Accounts, 71 Charges, 55 IDR/USD Bank & Cash accounts, 160 UoMs, 100 Product Categories, and 7 Warehouses.",
      "Configured CloudNativePG (CNPG) declarative superuser secrets so operator reconciliations never overwrite database credentials on pod restarts.",
      "Maintained K3s deployment restarts, cache refreshes, and WebUI role verification flows across active staging iterations.",
    ],
    tradeoffs: [
      {
        decision: "InitialClientSetup via WebUI + Transactional SQL COPY vs. Raw Full-Table Inserts",
        rationale:
          "Letting iDempiere's InitialClientSetup generate system trees, document sequences, and accounting schemas first preserves OSGi/AD consistency, while bulk COPY loads 67K+ master records in seconds with zero partial commits.",
      },
      {
        decision: "CloudNativePG Secret Pinning + Pod Restart vs. Manual DB Password Tweaks",
        rationale:
          "Kubernetes database operators reconcile credentials continuously. Pinning the superuser secret declaratively in CNPG and recycling the iDempiere deployment pod eliminated post-restart authentication drift.",
      },
    ],
    categorizedTech: [
      { category: "ERP & Docs", items: ["iDempiere 13", "OSGi / Java", "Docusaurus"] },
      { category: "Sysadmin & K8s", items: ["K3s", "CloudNativePG", "Linux", "Ingress"] },
      { category: "DB Migration", items: ["PostgreSQL 18", "SQL COPY", "pg_dump"] },
      { category: "Automation", items: ["Python ETL", "Bash", "RBAC / SoD"] },
    ],
    challenge:
      "Raw enterprise master spreadsheets contained duplicate SKUs, inconsistent UoM references, mixed currency bank definitions, and unaligned accounting trees that break standard importers.",
    approach:
      "I separated cleansing from loading: Python scripts validate and normalize every entity into deterministic CSVs, generate an atomic SQL script wrapped in BEGIN/COMMIT with ON_ERROR_STOP=1, and verify row counts and WebUI login roles after each K3s pod cache refresh.",
    results:
      "Ongoing rollout in Gresik: staging and verification cycles have successfully validated 60,409 products, 6,660 business partners, 9 SoD roles, opening GL journal entries, and full rollback runbooks while functional ERP testing continues.",
    technologies: [
      "iDempiere 13",
      "Kubernetes (K3s)",
      "CloudNativePG",
      "PostgreSQL 18",
      "Python",
      "SQL COPY",
      "Linux",
      "Docusaurus",
    ],
    images: ["/projects/idempiere-erp-home.jpg"],
    outcomes: [
      { value: "Ongoing", label: "Active ERP Rollout" },
      { value: "60K+ SKUs", label: "Master Data Pipeline" },
      { value: "K3s + CNPG", label: "Kubernetes Sysadmin" },
    ],
    source: "https://github.com/neurrochmat",
    limitations:
      "This project is currently ongoing as part of the MagangHub Kemnaker internship at PT Swadaya Graha (Semen Indonesia Group) in Gresik. Additional modules and production cutover validations are actively in progress.",
  },
  {
    slug: "sentrakriya-marketplace",
    number: "02",
    title: "SentraKriya",
    headline: "AI-Native Multi-Vendor Marketplace",
    seoDescription:
      "Decoupled multi-vendor handicraft marketplace built with Laravel 13 API, Next.js 16 TypeScript, Xendit Escrow webhooks, Laravel Reverb WebSockets, and Google Gemini AI.",
    tagline:
      "Connecting local Indonesian artisans with buyers via decoupled APIs, Xendit escrow, and Gemini AI.",
    date: "Aug 2026",
    category: ["FULL STACK", "GENERATIVE AI", "FINTECH"],
    ownership: "Solo Full Stack Project",
    summary:
      "SentraKriya (Handycraft Marketplace — Sentra IKM Karya Maju Bersatu) is a production-grade multi-vendor e-commerce platform. I architected a decoupled Laravel 13 REST API and Next.js 16 TypeScript frontend featuring Xendit escrow payouts, RajaOngkir shipping with Redis caching, Laravel Reverb real-time chat, Filament v3 admin with 2FA, and five Google Gemini AI workflows.",
    role: "Fullstack & AI Integration Developer",
    timeline: "Mar 2026 – Aug 2026",
    team: "Final Capstone Build",
    year: "2026",
    color: "#f7c948",
    ink: "#191510",
    hero: "/projects/sentrakriya-home.png",
    homeHero: "/projects/sentrakriya-home.png",
    problem:
      "How do small craft artisans sell online with trustworthy escrow payments, accurate multi-origin shipping, and instant product support without needing a dedicated customer-service team?",
    personalContribution:
      "I designed and built the full decoupled stack: Laravel 13 REST API, Sanctum + Google OAuth authentication, Spatie RBAC, Xendit Invoice/Disbursement/Webhook vault, Next.js 16 storefront, Filament v3 admin telemetry, Azure VM deployment, and the GeminiService powering Q&A, visual search, chat handoff, review summarization, and moderation.",
    features: [
      "Decoupled Next.js 16 App Router storefront + TypeScript + Shadcn UI backed by Laravel 13 REST API.",
      "Xendit Payment Gateway (Invoices, Webhooks, Disbursement API) with automated escrow wallet release.",
      "Multi-model Google Gemini API integration with automatic fallback for Product Q&A, Visual Search, and Smart Chat Handoff.",
      "Real-time buyer-seller messaging and instant order notifications via Laravel Reverb WebSockets.",
      "Filament v3 Admin Panel with 2FA plus observability through Laravel Horizon, Pulse, and Telescope.",
      "RajaOngkir multi-courier shipping calculation accelerated by Redis 7 caching.",
    ],
    technicalHighlights: [
      "Implemented multi-model Gemini fallback chains inside a dedicated GeminiService layer so AI features degrade gracefully under rate limits.",
      "Built idempotent Xendit webhook verification and an escrow ledger that holds funds until buyer confirmation or timeout.",
      "Separated buyer, seller, and admin privileges cleanly using Laravel Sanctum tokens, Socialite Google OAuth, and Spatie Permission.",
      "Containerized the full stack with Docker and deployed to Microsoft Azure VM with Redis 7 and MySQL 8.4 LTS.",
    ],
    tradeoffs: [
      {
        decision: "Decoupled Laravel 13 API + Next.js 16 vs. Monolithic Blade",
        rationale:
          "Splitting Next.js App Router from Laravel 13 gave buyers fast SSR/RSC storefront browsing while keeping Laravel free to focus on Sanctum auth, Reverb WebSockets, queues, and Filament v3 back-office workflows.",
      },
      {
        decision: "Escrow Wallet Ledger vs. Direct Seller Payouts",
        rationale:
          "Holding invoice settlements in an internal escrow ledger until delivery confirmation protects buyers on custom handicraft orders and enables automated Xendit disbursement auditing.",
      },
    ],
    categorizedTech: [
      { category: "Frontend", items: ["Next.js 16", "React 19", "TypeScript", "Tailwind CSS", "Shadcn UI"] },
      { category: "Backend", items: ["Laravel 13", "PHP 8.3+", "Filament v3", "Laravel Reverb"] },
      { category: "AI & Payments", items: ["Google Gemini", "Xendit Escrow", "RajaOngkir"] },
      { category: "Data & Ops", items: ["MySQL 8.4", "Redis 7", "Docker", "Azure VM"] },
    ],
    challenge:
      "Multi-vendor checkouts, real-time seller chats, shipping lookups, and multimodal AI calls all compete for latency and reliability if coupled tightly into synchronous request lifecycles.",
    approach:
      "I offloaded heavy notifications and AI moderation to Laravel Horizon queues, cached RajaOngkir rates in Redis, routed real-time messages over Reverb WebSockets, and isolated Gemini calls behind resilient fallback services.",
    results:
      "Shipped a complete live marketplace at sentrakriya.app supporting multi-vendor storefronts, automated escrow payouts, real-time chat, and AI-assisted shopping and catalog creation.",
    technologies: [
      "Next.js 16",
      "Laravel 13",
      "TypeScript",
      "PHP",
      "Google Gemini",
      "Xendit API",
      "Redis",
      "MySQL",
      "Docker",
      "Azure VM",
    ],
    images: [
      "/projects/sentrakriya-home.png",
      "/projects/sentrakriya-ai-qa.png",
      "/projects/sentrakriya-seller.png",
      "/projects/sentrakriya-ai-catalog.png",
      "/projects/sentrakriya-admin.png",
    ],
    outcomes: [
      { value: "5 Flows", label: "Gemini AI Modules" },
      { value: "Escrow", label: "Xendit Webhook Vault" },
      { value: "Live", label: "sentrakriya.app" },
    ],
    source: "https://github.com/neurrochmat",
    demo: "https://www.sentrakriya.app/",
    demoLabel: "Visit Live Platform",
  },
  {
    slug: "smart-village-ecosystem",
    number: "03",
    title: "Smart Village Ecosystem",
    headline: "Digital Governance & GIS Mapping",
    seoDescription:
      "Smart Village Ecosystem built at PT Citiasia International combining a Laravel public & administrative portal, Leaflet JS geospatial mapping, and a Flutter citizen mobile app.",
    tagline:
      "Connecting village administrators and residents with GIS boundary mapping and digital public services.",
    date: "Sep 2025",
    category: ["GOVTECH", "GIS MAPPING", "FULL STACK"],
    ownership: "Team Developer",
    summary:
      "Built during the Ministry of Higher Education (Diktisaintek) Impactful Internship at PT Citiasia International, Smart Village Ecosystem digitizes village profiles, administrative service requests, and public facility mapping across web and mobile touchpoints.",
    role: "Fullstack Developer Intern",
    timeline: "Aug 2025 – Sep 2025",
    team: "PT Citiasia Engineering Team",
    year: "2025",
    color: "#a9dfc6",
    ink: "#191510",
    hero: "/projects/smart-village.jpg",
    homeHero: "/projects/smart-village.jpg",
    problem:
      "Local village administrations relied on fragmented paper workflows and static announcements, making citizen document requests and spatial facility planning slow and opaque.",
    personalContribution:
      "I engineered Laravel backend modules and REST endpoints, implemented role-based access control for village officials, integrated Leaflet JS geospatial jurisdiction overlays, and collaborated on the companion Flutter mobile workflow.",
    features: [
      "Public village information portal with transparent news, demographics, and service directory.",
      "Interactive Leaflet JS geospatial mapping for village boundaries and public facilities.",
      "Government administrative dashboard for managing citizen requests and document dispatch.",
      "Cross-platform Flutter mobile client for resident access on Android.",
    ],
    technicalHighlights: [
      "Structured multi-role RBAC separating public citizens, village operators, and administrators in Laravel.",
      "Rendered interactive jurisdiction polygons and facility markers using Leaflet JS.",
      "Exposed clean JSON REST APIs shared across the web portal and Flutter mobile client.",
    ],
    tradeoffs: [
      {
        decision: "Leaflet JS Lightweight Layers vs. Heavy Commercial GIS SDKs",
        rationale:
          "Village operators often access portals over modest rural bandwidth; Leaflet JS kept map bundles small and responsive on low-end devices while supporting full GeoJSON boundaries.",
      },
      {
        decision: "Unified Laravel REST Backend for Web & Flutter",
        rationale:
          "Sharing validation rules and MySQL models between the web admin dashboard and Flutter citizen app prevented business-logic drift across releases.",
      },
    ],
    categorizedTech: [
      { category: "Web & GIS", items: ["Laravel", "PHP", "JavaScript", "Leaflet JS"] },
      { category: "Mobile", items: ["Flutter", "Dart"] },
      { category: "Data", items: ["MySQL", "RESTful API", "RBAC"] },
    ],
    challenge:
      "Aligning spatial map layers, administrative document statuses, and citizen-facing mobile screens without duplicating permission checks.",
    approach:
      "Centralized business rules in Laravel services, modeled geospatial boundaries as lightweight GeoJSON overlays in Leaflet, and standardized JSON response contracts for Flutter.",
    results:
      "Delivered a live Smart Village web portal and citizen ecosystem actively showcased by PT Citiasia International.",
    technologies: ["Laravel", "Flutter", "PHP", "Dart", "Leaflet JS", "MySQL", "REST API"],
    images: ["/projects/smart-village.jpg"],
    outcomes: [
      { value: "Leaflet", label: "GIS Jurisdiction Map" },
      { value: "Web+App", label: "Citizen & Admin Sync" },
      { value: "Live", label: "Citiasia Production" },
    ],
    source: "https://github.com/neurrochmat",
    demo: "https://smart-village-web.citiasiainc.id/",
    demoLabel: "Visit Smart Village Portal",
  },
  {
    slug: "sirkular-waste-platform",
    number: "04",
    title: "Sirkular App",
    headline: "Circular Waste Ops & Billing",
    seoDescription:
      "Sirkular App circular waste management platform built at PT Citiasia International with Laravel REST APIs, RBAC admin CRUD, Leaflet JS mapping, and Midtrans Snap webhooks.",
    tagline:
      "Connecting citizens, waste collectors, and admins with automated Midtrans Snap billing and route tracking.",
    date: "Dec 2025",
    category: ["FULL STACK", "PAYMENTS", "MOBILE"],
    ownership: "Team Developer",
    summary:
      "Engineered during my internship at PT Citiasia International, Sirkular App streamlines circular waste collection by connecting residents and field collectors through Flutter mobile apps backed by a Laravel REST API, admin web console, and Midtrans Snap payment automation.",
    role: "Fullstack Developer Intern",
    timeline: "Sep 2025 – Dec 2025",
    team: "PT Citiasia Engineering Team",
    year: "2025",
    color: "#ffc6da",
    ink: "#191510",
    hero: "/projects/sirkular-waste.jpg",
    homeHero: "/projects/sirkular-waste.jpg",
    problem:
      "Coordinating waste pickup areas, collector schedules, customer balances, and payment settlements manually creates reconciliation errors and delayed pickups.",
    personalContribution:
      "I built Laravel REST APIs and admin CRUD modules (users, collectors, customers, pickup areas, articles) with RBAC, integrated Midtrans Snap invoice creation and webhook signature verification, and collaborated on the Flutter collector and citizen workflows.",
    features: [
      "Admin web console managing users, field collectors, customers, pickup zones, and educational articles.",
      "Midtrans Snap payment integration with automated invoice generation and webhook state updates.",
      "Leaflet JS pickup route and service area visualization.",
      "Flutter mobile clients tailored for residents and waste collectors.",
    ],
    technicalHighlights: [
      "Hardened Midtrans Snap webhook callbacks to verify payment signatures and keep invoice states consistent under retries.",
      "Built modular Laravel REST endpoints and RBAC guards across citizen, collector, and administrator roles.",
      "Stabilized backend invoice workflows and MySQL query performance across collector pickup zones.",
    ],
    tradeoffs: [
      {
        decision: "Server-Verified Midtrans Webhooks vs. Client-Side Redirect Trust",
        rationale:
          "Mobile users frequently close checkout views before redirects complete; processing authoritative settlement events via verified server webhooks eliminated unpaid-yet-marked-paid edge cases.",
      },
      {
        decision: "Area-Partitioned Collector CRUD vs. Unscoped Pickup Lists",
        rationale:
          "Assigning collectors explicitly to geographic service areas simplified daily route assignment and prevented overlapping pickups.",
      },
    ],
    categorizedTech: [
      { category: "Backend", items: ["Laravel", "PHP", "RESTful API", "RBAC"] },
      { category: "Mobile & Map", items: ["Flutter", "Dart", "Leaflet JS"] },
      { category: "Payments & Data", items: ["Midtrans Snap", "MySQL", "JSON Webhooks"] },
    ],
    challenge:
      "Synchronizing multi-role mobile requests with payment gateway webhooks and area-scoped collector dispatching.",
    approach:
      "Designed explicit invoice state transitions driven by Midtrans webhook verification, isolated RBAC policies per actor, and structured clean REST responses for Flutter.",
    results:
      "Stabilized the billing flow and core admin/collector modules across web and mobile.",
    technologies: [
      "Laravel",
      "Flutter",
      "PHP",
      "Dart",
      "Midtrans Snap",
      "Leaflet JS",
      "MySQL",
    ],
    images: ["/projects/sirkular-waste.jpg"],
    outcomes: [
      { value: "Midtrans", label: "Webhook Billing Flow" },
      { value: "RBAC + GIS", label: "Area & Collector Ops" },
      { value: "3 Roles", label: "Citizen · Collector · Admin" },
    ],
    source: "https://github.com/neurrochmat",
  },
  {
    slug: "waste-detector-tflite",
    number: "05",
    title: "Waste Detector",
    headline: "Offline Sub-50ms Edge ML",
    seoDescription:
      "Real-time Android waste classification app trained with TensorFlow/Keras, quantized to TensorFlow Lite, and running 100% offline in Flutter.",
    tagline:
      "Real-time organic vs. inorganic waste classification running 100% offline on mobile hardware.",
    date: "Jun 2025",
    category: ["EDGE ML", "MOBILE", "COMPUTER VISION"],
    ownership: "Solo Developer",
    summary:
      "Waste Detector brings computer vision waste sorting into environments with zero internet access. I trained an image classification model with Python, TensorFlow, and Keras, applied post-training quantization to export a compact TensorFlow Lite FlatBuffer, and integrated live camera inference inside a Flutter Android app.",
    role: "AI & Mobile Developer",
    timeline: "May 2025 – Jun 2025",
    team: "Solo build",
    year: "2025",
    color: "#c4b5fd",
    ink: "#191510",
    hero: "/projects/waste-detector.jpg",
    homeHero: "/projects/waste-detector.jpg",
    problem:
      "Cloud-hosted vision APIs stall on poor mobile connections and add recurring inference costs for everyday recycling sorting.",
    personalContribution:
      "I built the end-to-end pipeline: dataset preparation, TensorFlow/Keras model training, TFLite post-training quantization, and Flutter camera stream bindings displaying real-time class labels and confidence scores.",
    features: [
      "Real-time camera stream classification distinguishing organic and inorganic waste.",
      "Post-training quantized TensorFlow Lite FlatBuffer embedded directly inside the APK.",
      "Live bounding label and confidence score overlay in Flutter.",
      "100% offline execution with zero server round-trips.",
    ],
    technicalHighlights: [
      "Quantized the trained Keras model to TensorFlow Lite to shrink binary footprint and accelerate mobile CPU inference.",
      "Bound Flutter's live camera frame stream directly to TFLite tensor preprocessing for sub-50ms on-device predictions.",
      "Eliminated backend inference dependencies so classification remains instant even in airplane mode.",
    ],
    tradeoffs: [
      {
        decision: "On-Device Quantized TFLite vs. Remote REST Inference",
        rationale:
          "Quantization trades a tiny fraction of theoretical float32 headroom for instant offline availability, zero server hosting cost, and sub-50ms camera responsiveness.",
      },
      {
        decision: "Throttled Frame Inference vs. Per-Frame Heavy Decoding",
        rationale:
          "Processing frames cleanly on an async cadence kept UI animations smooth without thermal throttling on mid-range Android phones.",
      },
    ],
    categorizedTech: [
      { category: "ML Pipeline", items: ["Python", "TensorFlow", "Keras", "TFLite Quantization"] },
      { category: "Mobile", items: ["Flutter", "Dart", "Camera Stream"] },
    ],
    challenge:
      "Fitting a reliable image classifier onto mid-range mobile devices with smooth camera FPS and no cloud connection.",
    approach:
      "Trained a lightweight convolutional classifier in Keras, quantized weights to TFLite FlatBuffer, and wired non-blocking frame buffers in Flutter.",
    results:
      "Delivered an open-source offline Android classifier achieving sub-50ms on-device latency.",
    technologies: ["Flutter", "Dart", "Python", "TensorFlow", "TensorFlow Lite", "Keras"],
    images: ["/projects/waste-detector.jpg"],
    outcomes: [
      { value: "<50ms", label: "On-Device Inference" },
      { value: "100%", label: "Offline Execution" },
      { value: "TFLite", label: "Quantized FlatBuffer" },
    ],
    source: "https://github.com/neurrochmat/waste-detector",
  },
  {
    slug: "smart-irrigation-iot",
    number: "06",
    title: "Smart Irrigation System",
    headline: "ESP32 Telemetry & Auto Pump",
    seoDescription:
      "IoT smart irrigation system combining ESP32 C++/PlatformIO moisture sensor firmware, Firebase Realtime Database sync, and a Flutter mobile control dashboard.",
    tagline:
      "Real-time capacitive soil moisture telemetry and automated/manual pump control from ESP32 to Flutter.",
    date: "Jul 2025",
    category: ["IOT", "EMBEDDED C++", "MOBILE"],
    ownership: "Team Leader",
    summary:
      "Smart Irrigation System bridges embedded hardware and mobile software. Built around an ESP32 microcontroller programmed in C++ with PlatformIO, it streams capacitive soil moisture readings to Firebase Realtime Database and lets users toggle automated thresholds or manual pump overrides from a Flutter app.",
    role: "IoT & Mobile Lead Developer",
    timeline: "Jun 2025 – Jul 2025",
    team: "Embedded & Mobile Build",
    year: "2025",
    color: "#191510",
    ink: "#fdfdfb",
    hero: "/projects/smart-irrigation.jpg",
    homeHero: "/projects/smart-irrigation.jpg",
    problem:
      "Manual crop watering wastes water and misses dry-soil windows when growers cannot inspect soil conditions continuously.",
    personalContribution:
      "I wrote the ESP32 firmware in C++/PlatformIO for sensor sampling and relay actuation, designed the Firebase Realtime Database sync schema, and built the Flutter mobile dashboard and companion web interface.",
    features: [
      "Capacitive soil moisture and environmental sensor polling via ESP32 C++ firmware.",
      "Bidirectional real-time telemetry and relay command sync over Firebase Realtime Database.",
      "Dual operating modes: threshold-based automation and instant manual pump override.",
      "Live moisture telemetry history inside the Flutter companion app.",
    ],
    technicalHighlights: [
      "Calibrated analog capacitive moisture readings in PlatformIO C++ to avoid corrosion common in resistive probes.",
      "Structured low-latency Firebase Realtime Database listeners so pump commands propagate within seconds.",
      "Implemented safe mode flags distinguishing automatic threshold triggers from manual operator overrides.",
    ],
    tradeoffs: [
      {
        decision: "Firebase Realtime Database vs. Polling Custom REST Endpoints",
        rationale:
          "Realtime listeners eliminated constant HTTP polling overhead on both ESP32 and Flutter while delivering instant state reflection across connected clients.",
      },
      {
        decision: "Capacitive Moisture Sensors vs. Resistive Probes",
        rationale:
          "Capacitive probes resist electrolysis corrosion in damp soil, keeping analog calibration stable over longer field deployments.",
      },
    ],
    categorizedTech: [
      { category: "Embedded", items: ["ESP32", "C++", "PlatformIO", "Capacitive Sensors"] },
      { category: "Cloud Sync", items: ["Firebase Realtime DB", "WebSocket Sync"] },
      { category: "Client", items: ["Flutter", "Dart", "HTML/JS Companion"] },
    ],
    challenge:
      "Keeping hardware relay actuation responsive and conflict-free when both automated soil thresholds and manual mobile controls exist.",
    approach:
      "Modeled explicit auto/manual state flags in Firebase, debounced sensor jitter on the ESP32, and synced live status updates back to the Flutter UI.",
    results:
      "Shipped a working hardware-to-mobile irrigation prototype with open-source firmware and mobile repositories.",
    technologies: ["ESP32", "C++", "PlatformIO", "Firebase", "Flutter", "Dart", "IoT"],
    images: ["/projects/smart-irrigation.jpg"],
    outcomes: [
      { value: "ESP32", label: "C++ / PlatformIO" },
      { value: "Realtime", label: "Firebase Telemetry" },
      { value: "2 Modes", label: "Auto & Manual Override" },
    ],
    source: "https://github.com/neurrochmat/smart_irrigation_app",
    demo: "https://youtu.be/6HXGanmEfS4",
    demoLabel: "Watch Hardware Demo",
  },
];

export type Note = {
  slug: string;
  title: string;
  tagline: string;
  date: string;
  readTime: string;
  category: string;
  summary: string;
  projectSlug?: string;
  content: string[];
};

export const notes: Note[] = [];

export const experienceItems = [
  {
    role: "IT Staff Intern (MagangHub Kemnaker)",
    organization: "PT Swadaya Graha (Semen Indonesia Group) · Kab. Gresik",
    period: "Nov 2026 – Present",
    type: "Ongoing Internship · IT & Infrastructure",
    highlights: [
      "Assigned to Sysadmin and Database Migration for an ongoing iDempiere ERP rollout running on Kubernetes and PostgreSQL.",
      "Building Python data cleansing and transactional SQL migration workflows to normalize enterprise master data, chart of accounts, and business partner records.",
      "Administering cluster workloads, role access matrices, database credential persistence, and backup/rollback procedures as rollout testing progresses.",
    ],
  },
  {
    role: "Fullstack Developer Intern (Magang Berdampak Diktisaintek)",
    organization: "PT Citiasia International · East Jakarta",
    period: "Aug 2025 – Dec 2025",
    type: "Full Stack Internship",
    highlights: [
      "Selected for the Ministry of Higher Education, Science & Technology (Diktisaintek) Impactful Internship Program.",
      "Built RESTful APIs, RBAC admin CRUD modules, and GIS mapping in Laravel for Smart Village Ecosystem and Sirkular App.",
      "Integrated Midtrans Snap payment gateway (invoice & webhook verification) alongside Flutter mobile features.",
    ],
  },
  {
    role: "Automation Bot Developer (Freelance)",
    organization: "PT Violet Global Indonesia · Semarang",
    period: "Feb 2025 – Mar 2025",
    type: "Automation & APIs",
    highlights: [
      "Identified repetitive manual operations and engineered Python and JavaScript automation bots integrated with internal tools via REST APIs.",
      "Executed end-to-end integration testing and maintenance, cutting manual task overhead across daily workflows.",
    ],
  },
  {
    role: "Human Resource Development Division (PSDM) — Volunteer Coordinator",
    organization: "Korps Sukarela PMI · Politeknik Negeri Semarang",
    period: "Dec 2023 – Jun 2026",
    type: "Leadership & Humanitarian",
    highlights: [
      "Coordinated volunteer mobilization and cross-division program execution for humanitarian aid and disaster preparedness missions.",
      "Organized capacity-building training for new recruits and led campus blood donation and community health initiatives.",
    ],
  },
];

export const achievements = [
  {
    title: "MagangHub Kemnaker — PT Swadaya Graha",
    issuer: "IT Staff (Sysadmin & DB Migration) · Kab. Gresik",
    year: "Nov 2026",
  },
  {
    title: "Cum Laude Graduate — GPA 3.87 / 4.00",
    issuer: "Politeknik Negeri Semarang (A.Md.Kom)",
    year: "2026",
  },
  {
    title: "Diktisaintek Impactful Internship Selection",
    issuer: "PT Citiasia International · Smart Village & Sirkular",
    year: "2025",
  },
  {
    title: "MikroTik Certified Network Associate (MTCNA)",
    issuer: "Mikrotikls SIA · Cert ID 2602NA3763",
    year: "2026",
  },
];

export type Certification = {
  name: string;
  issuer: string;
  year: string;
  description: string;
  credentialUrl?: string;
  skills?: string[];
  badgeColor?: string;
};

export type CertificateItem = {
  id: string;
  name: string;
  shortName?: string;
  date: string;
  credentialUrl: string;
  credentialId?: string;
  skills: string[];
  description?: string;
  image?: string;
  pdfUrl?: string;
};

export type CertificateGroup = {
  organization: string;
  subtitle: string;
  logo: string;
  date: string;
  badgeColor: string;
  items: CertificateItem[];
};

export const certificateGroups: CertificateGroup[] = [
  {
    organization: "MikroTik",
    subtitle: "MikroTik Certified Network Associate",
    logo: "/achievements/mikrotik.svg",
    date: "Feb 2026",
    badgeColor: "var(--ca-chrome)",
    items: [
      {
        id: "mtcna",
        name: "MikroTik Certified Network Associate (MTCNA)",
        shortName: "MTCNA",
        date: "Feb 2026 – Feb 2029",
        credentialUrl: "https://mikrotik.com/certificates",
        credentialId: "2602NA3763",
        skills: ["RouterOS", "Routing & Switching", "Firewall & NAT", "Network Troubleshooting"],
        description:
          "International networking certification validating hands-on configuration, routing, firewall security, and troubleshooting on MikroTik RouterOS.",
        pdfUrl: "/Certificate/mtcna.pdf",
      },
    ],
  },
  {
    organization: "Microsoft & Dicoding",
    subtitle: "Azure Gen AI & Fabric Data Science",
    logo: "/achievements/microsoft.svg",
    date: "Aug 2026",
    badgeColor: "var(--ca-chrome)",
    items: [
      {
        id: "azure-genai",
        name: "Building Gen AI Applications with Microsoft Azure",
        shortName: "Azure Gen AI",
        date: "Aug 2026",
        credentialUrl: "https://www.dicoding.com/certificates/ERZR79GDMZYV",
        credentialId: "ERZR79GDMZYV",
        skills: ["Azure AI Foundry", "LLM Deployment", "RAG", "Azure AI Search", "Prompt Flow"],
        description:
          "Covers end-to-end Generative AI implementation on Microsoft Azure AI Foundry, RAG pipelines with Azure AI Search, Prompt Flow orchestration, and Responsible AI.",
      },
      {
        id: "fabric-ds",
        name: "Applied Data Science with Microsoft Fabric",
        shortName: "Microsoft Fabric",
        date: "Aug 2026",
        credentialUrl: "https://www.dicoding.com/certificates/RVZKM9OMEXD5",
        credentialId: "RVZKM9OMEXD5",
        skills: ["Microsoft Fabric", "Data Wrangler", "MLflow", "Batch Prediction"],
        description:
          "End-to-end data science workflows in Microsoft Fabric covering exploratory preprocessing with Data Wrangler, MLflow experiment tracking, and batch inference.",
      },
    ],
  },
  {
    organization: "AWS & Dicoding",
    subtitle: "Cloud, ML & Full Stack Engineering",
    logo: "/achievements/aws-dicoding.svg",
    date: "2024 – 2025",
    badgeColor: "var(--ca-chrome)",
    items: [
      {
        id: "aws-genai",
        name: "AWS Cloud & Generative AI Fundamentals",
        shortName: "AWS Gen AI",
        date: "2025",
        credentialUrl: "https://www.dicoding.com/certificates/1OP87Y0M1ZQK",
        credentialId: "1OP87Y0M1ZQK",
        skills: ["AWS Cloud", "Generative AI", "Cloud Architecture"],
        description:
          "AWS AI Academy and Dicoding credential covering cloud architecture foundations and practical Generative AI service patterns.",
        image: "/Certificate/aws-ai-academy.png",
      },
      {
        id: "aws-practitioner",
        name: "AWS Cloud Practitioner Essentials",
        shortName: "AWS Practitioner",
        date: "2025",
        credentialUrl: "https://www.dicoding.com/certificates/KEXL77940XG2",
        credentialId: "KEXL77940XG2",
        skills: ["AWS Core Services", "IAM Security", "Cloud Pricing"],
        description:
          "Foundational AWS cloud concepts across compute, storage, networking, shared responsibility security, and cloud economics.",
      },
      {
        id: "dicoding-backend-js",
        name: "Back-End Development for Beginners with JavaScript",
        shortName: "Back-End JS",
        date: "Feb 2025",
        credentialUrl: "https://www.dicoding.com/certificates/JMZVEEGQRPN9",
        credentialId: "JMZVEEGQRPN9",
        skills: ["Node.js", "REST APIs", "HTTP Services", "Testing"],
        description:
          "Building modular Node.js RESTful APIs following AWS-aligned backend competency standards.",
      },
      {
        id: "dicoding-ml",
        name: "Machine Learning for Beginners",
        shortName: "ML Beginners",
        date: "2025",
        credentialUrl: "https://www.dicoding.com/certificates/GRX5006QRZOM",
        credentialId: "GRX5006QRZOM",
        skills: ["Python", "Supervised ML", "Clustering", "Model Evaluation"],
        description:
          "Practical machine learning workflow covering preprocessing, feature engineering, classification, clustering, and evaluation.",
      },
    ],
  },
  {
    organization: "Oracle Academy",
    subtitle: "Database Design & SQL Programming",
    logo: "/achievements/oracle.svg",
    date: "Dec 2024",
    badgeColor: "var(--ca-chrome)",
    items: [
      {
        id: "oracle-sql",
        name: "Database Design & Database Programming with SQL",
        shortName: "SQL & Design",
        date: "Dec 2024",
        credentialUrl: "https://academy.oracle.com/",
        credentialId: "Oracle Academy 2024",
        skills: ["ERD Modeling", "DDL / DML", "Normalization", "Oracle SQL"],
        description:
          "Dual Oracle Academy completion awards covering relational Entity Relationship modeling, schema normalization, DDL/DML, and complex SQL querying.",
      },
    ],
  },
];

export const certifications: Certification[] = [
  {
    name: "MikroTik Certified Network Associate (MTCNA)",
    issuer: "Mikrotikls SIA",
    year: "Feb 2026",
    credentialUrl: "https://mikrotik.com/certificates",
    description:
      "International certification proving competence in MikroTik RouterOS configuration, routing, firewalling, and network troubleshooting (ID: 2602NA3763).",
    skills: ["RouterOS", "Routing", "Firewall", "Networking"],
    badgeColor: "var(--ca-blue)",
  },
  {
    name: "Building Gen AI Applications with Microsoft Azure",
    issuer: "Dicoding & Microsoft",
    year: "Aug 2026",
    credentialUrl: "https://www.dicoding.com/certificates/ERZR79GDMZYV",
    description:
      "Deploying LLMs on Azure AI Foundry, Retrieval-Augmented Generation (RAG) with Azure AI Search, Prompt Flow, and Responsible AI.",
    skills: ["Azure AI Foundry", "RAG", "LLM", "Prompt Flow"],
    badgeColor: "var(--ca-cyan)",
  },
  {
    name: "Applied Data Science with Microsoft Fabric",
    issuer: "Dicoding & Microsoft",
    year: "Aug 2026",
    credentialUrl: "https://www.dicoding.com/certificates/RVZKM9OMEXD5",
    description:
      "End-to-end data science workflows in Microsoft Fabric using Data Wrangler, MLflow tracking, and batch prediction pipelines.",
    skills: ["Microsoft Fabric", "MLflow", "Data Wrangler", "Data Science"],
    badgeColor: "var(--ca-yellow-soft)",
  },
  {
    name: "AWS Cloud & Generative AI Fundamentals",
    issuer: "Dicoding & AWS",
    year: "2025",
    credentialUrl: "https://www.dicoding.com/certificates/1OP87Y0M1ZQK",
    description:
      "Cloud fundamentals and generative AI architecture patterns validated through AWS AI Academy and Dicoding Indonesia.",
    skills: ["AWS", "Generative AI", "Cloud Architecture"],
    badgeColor: "var(--ca-mint)",
  },
  {
    name: "Database Design & Database Programming with SQL",
    issuer: "Oracle Academy",
    year: "Dec 2024",
    credentialUrl: "https://academy.oracle.com/",
    description:
      "Relational data modeling (ERD), normalization, DDL/DML, and SQL query optimization.",
    skills: ["ERD", "Oracle SQL", "DDL / DML", "Normalization"],
    badgeColor: "var(--ca-pink-soft)",
  },
  {
    name: "Back-End Development for Beginners with JavaScript",
    issuer: "Dicoding Indonesia",
    year: "Feb 2025",
    credentialUrl: "https://www.dicoding.com/certificates/JMZVEEGQRPN9",
    description:
      "RESTful API engineering with Node.js, HTTP routing, and automated testing.",
    skills: ["Node.js", "JavaScript", "REST API"],
    badgeColor: "var(--ca-purple)",
  },
];

export const toolsIWorkWith = [
  "Next.js",
  "TypeScript",
  "Laravel",
  "Kubernetes",
  "PostgreSQL",
  "Docker",
  "Flutter",
  "Python",
  "Redis",
  "iDempiere ERP",
];

export const projectBySlug = (slug: string) =>
  projects.find((project) => project.slug === slug);

export const noteBySlug = (slug: string) =>
  notes.find((note) => note.slug === slug);

// First-person build notes shown in the scrapbook carousel.
export type TestimonialType = "client" | "peer";

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  avatar: string;
  type: TestimonialType;
  project?: string;
  quote: string;
  highlight: string;
  rating?: number;
  accentColor: string;
  tapeColor: string;
  tapeAngle: number;
}

export const testimonials: Testimonial[] = [
  {
    id: "idempiere-erp-note",
    name: "iDempiere ERP & Kubernetes (Ongoing)",
    role: "IT Staff Intern (Sysadmin & DB Migration)",
    company: "PT Swadaya Graha · Kab. Gresik",
    avatar: "/projects/idempiere-erp-home.jpg",
    type: "peer",
    quote:
      "During my ongoing MagangHub Kemnaker internship, keeping iDempiere and PostgreSQL aligned on Kubernetes means validating every Python cleansing script and atomic SQL migration step against real ERP tenant rules.",
    highlight: "Kubernetes Sysadmin & SQL Migration",
    accentColor: "var(--ca-yellow)",
    tapeColor: "var(--ca-yellow-soft)",
    tapeAngle: -6,
  },
  {
    id: "sentrakriya-note",
    name: "SentraKriya Marketplace",
    role: "Fullstack & AI Architect",
    company: "Sentra IKM Karya Maju Bersatu",
    avatar: "/projects/sentrakriya-home.png",
    type: "peer",
    quote:
      "Pairing a decoupled Laravel API with Next.js let us combine Xendit escrow webhooks, WebSockets, and multi-model Google Gemini fallback flows on Azure VM without slowing down buyer browsing.",
    highlight: "Decoupled API, Xendit Escrow & Gemini AI",
    accentColor: "var(--ca-cyan)",
    tapeColor: "var(--ca-cyan)",
    tapeAngle: 4,
  },
  {
    id: "smart-village-note",
    name: "Smart Village Ecosystem",
    role: "Fullstack Developer Intern",
    company: "PT Citiasia International",
    avatar: "/projects/smart-village.jpg",
    type: "peer",
    quote:
      "Building for village governance meant keeping administrative dispatch and Leaflet GIS facility mapping clear enough for daily operators while syncing cleanly with the Flutter citizen app.",
    highlight: "Laravel Governance Portal & Leaflet GIS",
    accentColor: "var(--ca-mint)",
    tapeColor: "var(--ca-mint)",
    tapeAngle: -4,
  },
  {
    id: "sirkular-note",
    name: "Sirkular Waste Platform",
    role: "Fullstack Developer Intern",
    company: "PT Citiasia International",
    avatar: "/projects/sirkular-waste.jpg",
    type: "peer",
    quote:
      "Stabilizing Midtrans Snap invoices and server-verified webhooks alongside collector route modules taught me to design billing state machines that recover cleanly from retries.",
    highlight: "Midtrans Snap Webhooks & RBAC",
    accentColor: "var(--ca-pink-soft)",
    tapeColor: "var(--ca-pink-soft)",
    tapeAngle: 6,
  },
  {
    id: "waste-detector-note",
    name: "Waste Detector App",
    role: "AI & Mobile Developer",
    company: "Personal Edge ML Build",
    avatar: "/projects/waste-detector.jpg",
    type: "peer",
    quote:
      "Post-training quantization to TensorFlow Lite let our camera classifier run 100% offline inside Flutter with sub-50ms inference—no cloud round-trips required in the field.",
    highlight: "Quantized TFLite On-Device Inference",
    accentColor: "var(--ca-purple)",
    tapeColor: "var(--ca-purple)",
    tapeAngle: -7,
  },
  {
    id: "smart-irrigation-note",
    name: "Smart Irrigation System",
    role: "IoT & Mobile Builder",
    company: "Embedded Telemetry Project",
    avatar: "/projects/smart-irrigation.jpg",
    type: "peer",
    quote:
      "Connecting ESP32 capacitive moisture firmware directly to Firebase Realtime Database gave farmers live pump overrides and threshold automation in one responsive mobile dashboard.",
    highlight: "ESP32 C++ Firmware & Realtime Sync",
    accentColor: "var(--ca-yellow-soft)",
    tapeColor: "var(--ca-yellow-soft)",
    tapeAngle: 5,
  },
];

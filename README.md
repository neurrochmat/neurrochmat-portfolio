# Nur Rahmat Hidayat — Creative Portfolio

Product-minded full stack developer, ERP & Kubernetes systems engineer, and applied AI builder portfolio, built with **Next.js 15 (App Router), TypeScript, Tailwind CSS, and Framer Motion**.

The design uses a playful scrapbook aesthetic—ruled notebook paper, corner tape, polaroid cards, stacking folder tabs, and tactile micro-interactions—paired with real project case studies, interactive component previews across responsive viewports, and clean SEO/JSON-LD setup.

---

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Production Build & Verification

```bash
npm run verify
npm run build
npm run start
```

## Routes

- `/` — Scrapbook hero, about preview, sticky stacking project folders, build notes, and contact banner.
- `/about` — Engineering profile, Politeknik Negeri Semarang Cum Laude record (GPA 3.87), principles, and interactive skillset picker.
- `/projects` & `/projects/[slug]` — Featured case studies covering iDempiere ERP & K3s Kubernetes migration, SentraKriya AI Marketplace, Smart Village Ecosystem, Sirkular App, Waste Detector (TFLite), and Smart Irrigation (ESP32 IoT).
- `/experience` — Work, internship, freelance automation, humanitarian coordination, and verified credential drawers (MikroTik MTCNA, Microsoft Azure/Fabric, AWS/Dicoding, Oracle Academy).
- `/components`, `/components/[slug]`, `/preview/[slug]` — Interactive UI component playground with desktop, tablet, and mobile viewport preview frames.
- `/contact` — Two-step scrapbook note form (`/api/contact` + optional EmailJS integration) and direct social links.
- `/blog` — Engineering blog coming-soon page (`noindex` until articles are published).
- `/og`, `/llms.txt`, `/robots.txt`, `/sitemap.xml` — Dynamic Open Graph image, structured reading guide, and search engine directives.

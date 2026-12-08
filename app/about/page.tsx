import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, GraduationCap, MapPin, Briefcase, Award } from "lucide-react";
import { ContactStrip, Footer, Polaroid, Tape } from "@/components/Paper";
import { StaggerText, DropIn } from "@/components/Motion";
import { AboutAsideNav } from "@/components/AboutAsideNav";
import Reveal from "@/components/Reveal";
import { TechnicalSkillsetPicker } from "@/components/TechnicalSkillsetPicker";
import { author, siteUrl, skillsByCategory } from "@/lib/site";
import { getBreadcrumbSchema, getPersonSchema, getProfilePageSchema } from "@/lib/schema";

export const metadata: Metadata = {
  title: "About · Full Stack & Systems Engineer",
  description:
    "I'm Nur Rahmat Hidayat, a Cum Laude Informatics Engineering graduate (GPA 3.87) from Politeknik Negeri Semarang, currently interning via MagangHub Kemnaker as IT Staff (Sysadmin & Database Migration) at PT Swadaya Graha (Semen Indonesia Group).",
  keywords: [
    "Nur Rahmat Hidayat",
    "About Nur Rahmat Hidayat",
    "Full Stack Developer Indonesia",
    "Politeknik Negeri Semarang",
    "iDempiere ERP Kubernetes",
    "Laravel Next.js Developer",
    "Applied AI & IoT",
    "neurrochmat",
  ],
  alternates: {
    canonical: `${siteUrl}/about`,
  },
  openGraph: {
    type: "profile",
    title: "About Me | Nur Rahmat Hidayat",
    description:
      "My background, Cum Laude degree at Politeknik Negeri Semarang, engineering principles, and ERP/Kubernetes & full stack experience.",
    url: `${siteUrl}/about`,
    images: [
      {
        url: "/og.png",
        width: 1200,
        height: 630,
        alt: "About me — Nur Rahmat Hidayat",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "About Me | Nur Rahmat Hidayat",
    description:
      "My background, Cum Laude degree at Politeknik Negeri Semarang, engineering principles, and ERP/Kubernetes & full stack experience.",
    images: ["/og.png"],
  },
};

export default function AboutPage() {
  const profileJsonLd = {
    ...getProfilePageSchema({
      url: `${siteUrl}/about`,
      name: "About Me | Nur Rahmat Hidayat",
      description: author.summary,
    }),
    mainEntity: getPersonSchema(),
  };

  const breadcrumbJsonLd = getBreadcrumbSchema([
    { name: "Home", url: siteUrl },
    { name: "About", url: `${siteUrl}/about` },
  ]);

  return (
    <div className="ca-grid min-h-screen pt-12 sm:pt-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(profileJsonLd).replace(/</g, "\\u003c") }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd).replace(/</g, "\\u003c") }}
      />

      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-[170px_1fr] lg:gap-14 mb-8 sm:mb-12">
          <div className="hidden lg:block" aria-hidden="true" />
          <div>
            <h1 className="ca-display text-6xl sm:text-8xl md:text-9xl uppercase leading-none tracking-tight text-[var(--ca-ink)] mb-4">
              <StaggerText text="ABOUT" stagger={0.05} />
            </h1>

            <nav className="flex flex-wrap gap-2 lg:hidden pt-2" aria-label="About section quick links">
              <a
                href="#bio"
                className="ca-mono inline-flex min-h-[44px] items-center rounded-lg border-2 border-[var(--ca-ink)] px-3.5 py-2.5 text-xs font-bold uppercase tracking-wider text-[var(--ca-ink)] shadow-[2px_2px_0_var(--ca-ink)] active:scale-95 transition-all hover:translate-x-0.5 focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-[var(--ca-orange)] focus-visible:ring-offset-2"
                style={{ backgroundColor: "var(--ca-yellow)" }}
              >
                Main Bio
              </a>
              <a
                href="#facts"
                className="ca-mono inline-flex min-h-[44px] items-center rounded-lg border-2 border-[var(--ca-ink)] px-3.5 py-2.5 text-xs font-bold uppercase tracking-wider text-[var(--ca-ink)] shadow-[2px_2px_0_var(--ca-ink)] active:scale-95 transition-all hover:translate-x-0.5 focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-[var(--ca-orange)] focus-visible:ring-offset-2"
                style={{ backgroundColor: "var(--ca-cyan)" }}
              >
                Quick Facts
              </a>
              <a
                href="#story"
                className="ca-mono inline-flex min-h-[44px] items-center rounded-lg border-2 border-[var(--ca-ink)] px-3.5 py-2.5 text-xs font-bold uppercase tracking-wider text-[var(--ca-ink)] shadow-[2px_2px_0_var(--ca-ink)] active:scale-95 transition-all hover:translate-x-0.5 focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-[var(--ca-orange)] focus-visible:ring-offset-2"
                style={{ backgroundColor: "var(--ca-magenta)" }}
              >
                Principles
              </a>
              <a
                href="#leadership"
                className="ca-mono inline-flex min-h-[44px] items-center rounded-lg border-2 border-[var(--ca-ink)] px-3.5 py-2.5 text-xs font-bold uppercase tracking-wider text-white shadow-[2px_2px_0_var(--ca-ink)] active:scale-95 transition-all hover:translate-x-0.5 focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-[var(--ca-orange)] focus-visible:ring-offset-2"
                style={{ backgroundColor: "var(--ca-blue)" }}
              >
                Impact
              </a>
            </nav>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[170px_1fr] lg:gap-14 mb-8 sm:mb-12">
          <aside className="hidden lg:block relative self-stretch" aria-label="About section quick links">
            <AboutAsideNav />
          </aside>

          <div className="min-w-0 flex flex-col gap-20 sm:gap-28">
            {/* Section 1: Main Bio */}
            <section id="bio" className="scroll-mt-28 min-w-0" aria-labelledby="bio-heading">
              <Reveal delay={80}>
                <span
                  className="ca-mono ca-torn-label inline-block px-5 py-2.5 text-sm font-bold uppercase tracking-widest text-[var(--ca-ink)]"
                  style={{ backgroundColor: "var(--ca-yellow)" }}
                >
                  Engineering Profile
                </span>

                <div className="ca-doodle-box relative mt-6 border-3 border-[var(--ca-yellow)] bg-white p-6 sm:p-10 lg:p-12 shadow-[4px_6px_0_rgba(25,21,16,0.06)]">
                  <div className="mb-8 flex justify-center sm:mb-6 sm:float-right sm:ml-8 sm:w-64">
                    <DropIn y={-28} rotate={3} delay={0.15}>
                      <Polaroid
                        src="/images/profile-formal.jpg"
                        alt="Nur Rahmat Hidayat — Full Stack & Systems Engineer"
                        caption="Nur Rahmat Hidayat"
                        aspectClassName="aspect-[3/4]"
                        className="w-56 sm:w-64"
                        priority
                        fetchPriority="high"
                      />
                    </DropIn>
                  </div>

                  <h2 id="bio-heading" className="ca-hand text-3xl font-medium leading-[1.25] text-[var(--ca-ink)] sm:text-4xl lg:text-5xl">
                    I&apos;m Nur Rahmat Hidayat — a product-minded full stack &amp; systems engineer building decoupled web apps, Kubernetes-hosted infrastructure, and applied AI.
                  </h2>

                  <div className="mt-6 space-y-4 text-base leading-relaxed text-[var(--ca-ink)]/85 sm:text-lg">
                    <p>
                      I graduated <strong>Cum Laude (GPA 3.87 / 4.00)</strong> in Informatics Engineering from <strong>Politeknik Negeri Semarang (Polines)</strong>. I care about the entire loop—how an interface feels in the browser, how APIs and payment webhooks behave under failure, and how databases scale cleanly in production.
                    </p>
                    <p>
                      Currently, through the <strong>MagangHub Kemnaker</strong> program at <strong>PT Swadaya Graha (Semen Indonesia Group)</strong> in Gresik (Nov 2026 – Present), I serve as an <strong>IT Staff</strong> intern assigned to <strong>Sysadmin &amp; Database Migration</strong> on an ongoing <strong>iDempiere ERP</strong> rollout running on <strong>Kubernetes</strong> and <strong>PostgreSQL</strong>. Earlier, I built <strong>SentraKriya</strong> (Laravel + Next.js + Xendit Escrow + Gemini AI, deployed to Azure VM) and shipped gov-tech and circular-waste platforms at <strong>PT Citiasia International</strong>.
                    </p>
                    <p>
                      Outside client work, I trained quantized <strong>TensorFlow Lite</strong> models for 100% offline mobile waste detection, programmed <strong>ESP32</strong> IoT telemetry, and spent nearly three years coordinating volunteers and disaster-preparedness training with <strong>Korps Sukarela PMI Polines</strong>.
                    </p>
                  </div>

                  <div className="mt-8 flex flex-col gap-4 sm:flex-row">
                    <div
                      className="ca-tape relative -rotate-1 rounded-sm p-4 text-sm leading-relaxed text-[var(--ca-ink)] shadow-md sm:w-1/2"
                      style={{ backgroundColor: "var(--ca-yellow-soft)" }}
                    >
                      <p className="font-semibold flex items-center gap-1.5">
                        <GraduationCap size={16} className="shrink-0 text-[var(--ca-ink)]" />
                        <span><strong>Education:</strong> {author.degree} at {author.college} ({author.graduationYear}, {author.cgpa}).</span>
                      </p>
                    </div>
                    <div
                      className="ca-tape relative rotate-1 rounded-sm p-4 text-sm leading-relaxed text-[var(--ca-ink)] shadow-md sm:w-1/2"
                      style={{ backgroundColor: "var(--ca-mint)" }}
                    >
                      <p className="font-semibold flex items-center gap-1.5">
                        <Briefcase size={16} className="shrink-0 text-[var(--ca-ink)]" />
                        <span><strong>Status:</strong> {author.openToWork}</span>
                      </p>
                    </div>
                  </div>
                </div>
              </Reveal>
            </section>

            {/* Section 2: Quick Facts */}
            <section id="facts" className="scroll-mt-28 min-w-0" aria-labelledby="facts-heading">
              <Reveal delay={120}>
                <span
                  className="ca-mono ca-torn-label inline-block px-5 py-2.5 text-sm font-bold uppercase tracking-widest text-[var(--ca-ink)]"
                  style={{ backgroundColor: "var(--ca-cyan)" }}
                >
                  Quick Facts
                </span>

                <div className="relative mt-6 border-3 border-[var(--ca-ink)] bg-white p-6 sm:p-10 shadow-[6px_8px_0_var(--ca-ink)]">
                  <Tape className="-top-3 right-8" angle={8} color="var(--ca-yellow-soft)" />

                  <h2 id="facts-heading" className="text-2xl sm:text-3xl font-extrabold uppercase text-[var(--ca-ink)]">
                    At a glance
                  </h2>
                  <p className="mt-2 text-sm text-[var(--ca-ink)]/75">
                    Key details on my engineering background, education, and availability.
                  </p>

                  <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="border border-[var(--ca-ink)]/15 bg-[var(--ca-chrome)]/60 p-5 rounded">
                      <div className="flex items-center gap-2 text-[var(--ca-blue)] font-bold text-sm ca-mono uppercase">
                        <MapPin size={16} /> Location &amp; Availability
                      </div>
                      <p className="mt-2 text-sm sm:text-base text-[var(--ca-ink)] font-medium">
                        Based in <strong>Indonesia</strong> — open to onsite, hybrid, or remote opportunities anywhere (willing to relocate).
                      </p>
                    </div>

                    <div className="border border-[var(--ca-ink)]/15 bg-[var(--ca-chrome)]/60 p-5 rounded">
                      <div className="flex items-center gap-2 text-[var(--ca-blue)] font-bold text-sm ca-mono uppercase">
                        <GraduationCap size={16} /> Education &amp; Honors
                      </div>
                      <p className="mt-2 text-sm sm:text-base text-[var(--ca-ink)] font-medium">
                        <strong>Politeknik Negeri Semarang</strong> — A.Md.Kom in Informatics Engineering (2023–2026), graduating <strong>Cum Laude (3.87 / 4.00)</strong>.
                      </p>
                    </div>

                    <div className="border border-[var(--ca-ink)]/15 bg-[var(--ca-chrome)]/60 p-5 rounded">
                      <div className="flex items-center gap-2 text-[var(--ca-blue)] font-bold text-sm ca-mono uppercase">
                        <Briefcase size={16} /> What Do I Build?
                      </div>
                      <p className="mt-2 text-sm sm:text-base text-[var(--ca-ink)] font-medium">
                        Decoupled <strong>Laravel &amp; Next.js</strong> web apps, <strong>iDempiere ERP &amp; Kubernetes</strong> infrastructure/migrations, <strong>Flutter</strong> mobile apps, and <strong>Gemini / TFLite</strong> AI pipelines.
                      </p>
                    </div>

                    <div className="border border-[var(--ca-ink)]/15 bg-[var(--ca-cyan)]/40 p-5 rounded">
                      <div className="flex items-center gap-2 text-[var(--ca-blue)] font-bold text-sm ca-mono uppercase">
                        <Award size={16} /> Credentials &amp; Certifications
                      </div>
                      <p className="mt-2 text-sm sm:text-base text-[var(--ca-ink)] font-medium">
                        MikroTik <strong>MTCNA</strong>, Microsoft Azure Gen AI &amp; Fabric Data Science, AWS Cloud &amp; Gen AI, and Oracle Academy SQL credentials.
                      </p>
                    </div>
                  </div>

                  <div className="mt-8 rounded border-2 border-dashed border-[var(--ca-ink)]/20 bg-[var(--ca-chrome)]/40 p-5 sm:p-6">
                    <div className="flex flex-col md:flex-row items-center gap-6">
                      <div className="w-full md:w-72 lg:w-80 shrink-0">
                        <Polaroid
                          src="/images/cum-laude-award.jpg"
                          alt="Cum Laude graduation charter from Politeknik Negeri Semarang"
                          caption="Cum Laude Charter · Polines"
                          aspectClassName="aspect-[4/3]"
                          className="w-full shadow-md"
                        />
                      </div>
                      <div className="flex-1 space-y-2 text-center md:text-left">
                        <h3 className="text-lg font-bold text-[var(--ca-ink)] sm:text-xl">
                          Cum Laude Graduation Honor — Politeknik Negeri Semarang
                        </h3>
                        <p className="text-sm leading-relaxed text-[var(--ca-ink)]/80">
                          Awarded by the Director of Politeknik Negeri Semarang for graduating with Cum Laude honors (GPA 3.87 / 4.00 in 2 years 11 months) alongside industry internship and full-stack capstone delivery.
                        </p>
                      </div>
                    </div>
                  </div>

                  <TechnicalSkillsetPicker skillsByCategory={skillsByCategory} />
                </div>
              </Reveal>
            </section>

            {/* Section 3: Principles */}
            <section id="story" className="scroll-mt-28 min-w-0" aria-labelledby="story-heading">
              <Reveal delay={100}>
                <h2
                  id="story-heading"
                  className="ca-mono ca-torn-label inline-block px-5 py-2.5 text-sm font-bold uppercase tracking-widest text-[var(--ca-ink)]"
                  style={{ backgroundColor: "var(--ca-magenta)" }}
                >
                  Engineering Principles
                </h2>
              </Reveal>

              <div className="mt-8 space-y-12">
                <Reveal delay={120}>
                  <div className="relative pt-4 sm:pt-6">
                    <div
                      className="relative rounded-sm p-6 sm:p-10 shadow-[2px_5px_15px_rgba(25,21,16,0.12)] -rotate-1 transition-transform duration-200 hover:rotate-0"
                      style={{ backgroundColor: "var(--ca-cyan)" }}
                    >
                      <Tape className="-top-3 left-10" angle={-15} color="var(--ca-yellow-soft)" />
                      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:gap-6">
                        <span className="ca-display text-4xl text-[var(--ca-ink)] sm:text-5xl shrink-0">01</span>
                        <div className="flex-1">
                          <h3 className="text-2xl font-bold tracking-tight text-[var(--ca-ink)] sm:text-3xl">
                            Own the entire production loop
                          </h3>
                          <p className="mt-2 text-base leading-relaxed text-[var(--ca-ink)]/90 sm:text-lg">
                            From React UI states and Next.js server boundaries down to PostgreSQL migrations, Redis caches, and Kubernetes pod restarts—debugging across layers prevents brittle handoffs.
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </Reveal>

                <Reveal delay={200}>
                  <div className="relative pt-4 sm:pt-6">
                    <div
                      className="relative rounded-sm p-6 sm:p-10 shadow-[2px_5px_15px_rgba(25,21,16,0.12)] rotate-1 transition-transform duration-200 hover:rotate-0"
                      style={{ backgroundColor: "var(--ca-yellow-soft)" }}
                    >
                      <Tape className="-top-3 right-10" angle={12} color="var(--ca-pink-soft)" />
                      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:gap-6">
                        <span className="ca-display text-4xl text-[var(--ca-ink)] sm:text-5xl shrink-0">02</span>
                        <div className="flex-1">
                          <h3 className="text-2xl font-bold tracking-tight text-[var(--ca-ink)] sm:text-3xl">
                            Design for failure &amp; rollback first
                          </h3>
                          <p className="mt-2 text-base leading-relaxed text-[var(--ca-ink)]/90 sm:text-lg">
                            Whether verifying Xendit/Midtrans payment webhooks or running large ERP master-data migrations on PostgreSQL, idempotency, atomic transactions, and tested rollback plans come before launch.
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </Reveal>

                <Reveal delay={280}>
                  <div className="relative pt-4 sm:pt-6">
                    <div
                      className="relative rounded-sm p-6 sm:p-10 shadow-[2px_5px_15px_rgba(25,21,16,0.12)] -rotate-1 transition-transform duration-200 hover:rotate-0"
                      style={{ backgroundColor: "var(--ca-mint)" }}
                    >
                      <Tape className="-top-3 left-14" angle={-8} color="var(--ca-cyan)" />
                      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:gap-6">
                        <span className="ca-display text-4xl text-[var(--ca-ink)] sm:text-5xl shrink-0">03</span>
                        <div className="flex-1">
                          <h3 className="text-2xl font-bold tracking-tight text-[var(--ca-ink)] sm:text-3xl">
                            Ship practical AI where it helps users
                          </h3>
                          <p className="mt-2 text-base leading-relaxed text-[var(--ca-ink)]/90 sm:text-lg">
                            In SentraKriya, Gemini models work behind multi-model fallbacks and human handoff rules; in Waste Detector, quantized TFLite runs offline under 50ms. Useful constraints beat hype.
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </Reveal>
              </div>
            </section>

            {/* Section 4: Impact & Experience Highlights */}
            <section id="leadership" className="scroll-mt-28 min-w-0" aria-labelledby="leadership-heading">
              <Reveal delay={120}>
                <span
                  className="ca-mono ca-torn-label inline-block px-5 py-2.5 text-sm font-bold uppercase tracking-widest text-white"
                  style={{ backgroundColor: "var(--ca-blue)" }}
                >
                  Experience &amp; Community Impact
                </span>

                <div className="relative mt-8 rounded-sm border-2 border-[var(--ca-ink)]/15 bg-white p-6 sm:p-10 lg:p-12 shadow-[4px_6px_0_rgba(25,21,16,0.06)]">
                  <div className="space-y-8 divide-y divide-[var(--ca-ink)]/10">
                    <div className="pt-2">
                      <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
                        <div className="flex items-center gap-3">
                          <h2 id="leadership-heading" className="text-xl font-bold text-[var(--ca-ink)] sm:text-2xl">
                            IT Staff Intern (MagangHub Kemnaker)
                          </h2>
                        </div>
                        <span className="ca-mono inline-block w-fit rounded-full border border-[var(--ca-ink)]/20 bg-[var(--ca-cyan)] px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[var(--ca-ink)] shadow-2xs">
                          Nov 2026 to Present
                        </span>
                      </div>
                      <p className="mt-1 text-sm font-medium text-[var(--ca-ink)]/70">
                        PT Swadaya Graha (Semen Indonesia Group) · Kab. Gresik
                      </p>
                      <p className="mt-2 text-base text-[var(--ca-ink)]/85">
                        Assigned to Sysadmin &amp; Database Migration on an ongoing enterprise ERP rollout—managing Kubernetes workloads, PostgreSQL backups, Python data cleansing, and transactional SQL migration pipelines.
                      </p>
                    </div>

                    <div className="pt-8">
                      <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
                        <div className="flex items-center gap-3">
                          <h3 className="text-xl font-bold text-[var(--ca-ink)] sm:text-2xl">
                            Fullstack Developer Intern (Magang Berdampak Diktisaintek)
                          </h3>
                        </div>
                        <span className="ca-mono inline-block w-fit rounded-full border border-[var(--ca-ink)]/20 bg-[var(--ca-yellow-soft)] px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[var(--ca-ink)] shadow-2xs">
                          Aug 2025 – Dec 2025
                        </span>
                      </div>
                      <p className="mt-1 text-sm font-medium text-[var(--ca-ink)]/70">
                        PT Citiasia International · East Jakarta
                      </p>
                      <p className="mt-2 text-base text-[var(--ca-ink)]/85">
                        Shipped Smart Village Ecosystem and Sirkular App using Laravel, Flutter, Leaflet GIS, and Midtrans Snap payment gateway during the Diktisaintek Impactful Internship program.
                      </p>
                    </div>

                    <div className="pt-8">
                      <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
                        <div className="flex items-center gap-3">
                          <h3 className="text-xl font-bold text-[var(--ca-ink)] sm:text-2xl">
                            Human Resource Development Division (PSDM) — Volunteer Coordinator
                          </h3>
                        </div>
                        <span className="ca-mono inline-block w-fit rounded-full border border-[var(--ca-ink)]/20 bg-[var(--ca-mint)] px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[var(--ca-ink)] shadow-2xs">
                          Dec 2023 – Jun 2026
                        </span>
                      </div>
                      <p className="mt-1 text-sm font-medium text-[var(--ca-ink)]/70">
                        Korps Sukarela PMI · Politeknik Negeri Semarang
                      </p>
                      <p className="mt-2 text-base text-[var(--ca-ink)]/85">
                        Coordinated volunteer mobilization, capacity-building training for new recruits, blood donation drives, and disaster-preparedness initiatives across campus and community partners.
                      </p>
                    </div>
                  </div>

                  <div className="mt-10 pt-6 pb-3 sm:pb-4 border-t border-[var(--ca-ink)]/10 flex flex-wrap gap-6 items-center">
                    <Link
                      href="/projects"
                      className="group ca-mono min-h-[44px] inline-flex items-center gap-2 border-b-2 border-[var(--ca-ink)] py-2 text-sm font-bold uppercase tracking-widest text-[var(--ca-ink)] transition-colors hover:text-[var(--ca-blue)]"
                    >
                      Explore my projects
                      <ArrowUpRight size={18} className="transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </Link>

                    <Link
                      href="/experience"
                      className="group ca-mono min-h-[44px] inline-flex items-center gap-2 border-b-2 border-[var(--ca-blue)] py-2 text-sm font-bold uppercase tracking-widest text-[var(--ca-blue)] transition-colors hover:text-[var(--ca-ink)]"
                    >
                      View full experience &amp; credentials
                      <ArrowUpRight size={18} className="transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </Link>
                  </div>
                </div>
              </Reveal>
            </section>
          </div>
        </div>
      </div>

      <ContactStrip />
      <Footer />
    </div>
  );
}

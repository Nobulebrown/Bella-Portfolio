import type { Metadata } from "next";
import Image from "next/image";

type NavItem = {
  label: string;
  href: string;
};

type SocialLink = {
  label: string;
  href: string;
};

type Project = {
  name: string;
  description: string;
  tag: string;
  link: string;
  imageLabel: string;
  ctaLabel: string;
};

type Experience = {
  role: string;
  company: string;
  period: string;
  note: string;
};

type Portfolio = {
  meta: {
    title: string;
    description: string;
  };
  name: string;
  siteUrl: string;
  availability: string;
  headline: string;
  nav: {
    items: NavItem[];
    cta: {
      label: string;
      href: string;
    };
  };
  cover: {
    src: string;
    alt: string;
  };
  profile: {
    src: string;
    alt: string;
    initials: string;
  };
  hero: {
    primaryCta: {
      label: string;
      href: string;
    };
    secondaryCta: {
      label: string;
      href: string;
    };
  };
  quickFacts: {
    locationLabel: string;
    location: string;
    roleLabel: string;
    role: string;
    currentLabel: string;
    current: string;
    emailLabel: string;
    email: string;
    linksLabel: string;
    links: SocialLink[];
  };
  about: {
    sectionIcon: string;
    sectionTitle: string;
    paragraphs: string[];
  };
  projects: {
    sectionIcon: string;
    sectionTitle: string;
    intro: string;
    items: Project[];
  };
  experience: {
    sectionIcon: string;
    sectionTitle: string;
    items: Experience[];
  };
  skills: {
    sectionIcon: string;
    sectionTitle: string;
    items: string[];
  };
  contact: {
    sectionIcon: string;
    sectionTitle: string;
    note: string;
    email: string;
    primaryCtaLabel: string;
    secondaryCtaLabel: string;
    secondaryCtaHref: string;
  };
  footer: {
    year: string;
    builtWith: string;
    links: SocialLink[];
  };
};

const portfolio: Portfolio = {
  meta: {
    title: "Glory Bella — Data Analysis, UI/UX Design & Creative Technology",
    description:
      "Portfolio of Glory Bella: Data Analyst, UI/UX Designer, Creative Designer, and BSc Data Science student at the University of Uyo.",
  },
  name: "Glory Bella",
  siteUrl: "glorybella.portfolio",
  availability: "BSc Data Science · University of Uyo (Expected 2028)",
  headline:
    "Data Analyst | UI/UX Designer | Creative Designer | Aspiring Data Engineer — Turning data into insights and ideas into experiences.",
  nav: {
    items: [
      { label: "About", href: "#about" },
      { label: "Projects", href: "#projects" },
      { label: "Experience", href: "#experience" },
      { label: "Contact", href: "#contact" },
    ],
    cta: {
      label: "Get in touch",
      href: "#contact",
    },
  },
  cover: {
    src: "/cover2.jpeg",
    alt: "Glory Bella portfolio cover photo",
  },
  profile: {
    src: "/bellaprofile.jpeg",
    alt: "Glory Bella profile photo",
    initials: "GB",
  },
  hero: {
    primaryCta: {
      label: "View projects",
      href: "#projects",
    },
    secondaryCta: {
      label: "Email me",
      href: "mailto:belglory964@gmail.com",
    },
  },
  quickFacts: {
    locationLabel: "📍 Location",
    location: "University of Uyo, Nigeria",
    roleLabel: "💼 Role",
    role: "Data Analyst · UI/UX Designer · Creative Designer · Aspiring Data Engineer",
    currentLabel: "🏢 Currently",
    current: "BSc Data Science (Exp. 2028) · Lead Designer (2025)",
    emailLabel: "✉️ Email",
    email: "belglory964@gmail.com",
    linksLabel: "🔗 Links",
    links: [
      { label: "Dribbble", href: "https://dribbble.com/Fine001wine" },
      { label: "Instagram", href: "https://instagram.com/_officialray_bella" },
      { label: "GitHub", href: "#" },
      { label: "LinkedIn", href: "#" },
    ],
  },
  about: {
    sectionIcon: "◆",
    sectionTitle: "About",
    paragraphs: [
      "Hi, I'm Glory Bella, a creative and aspiring Data Analyst with a passion for technology, design and problem-solving. I'm currently studying Data Science at the University of Uyo, where I'm building my knowledge in data analysis, programming and data-driven decision-making.",
      "My interests extend beyond data. I have developed skills and practical experience in UI/UX design, photo editing, graphic design, motion graphics and AI-assisted creative workflows, helping me approach challenges from both an analytical and creative perspective.",
      "I enjoy transforming raw data into meaningful insights, turning ideas into visually appealing designs, and using technology to create solutions that are useful, intuitive and impactful—working toward a long-term interest in Data Engineering.",
    ],
  },
  projects: {
    sectionIcon: "▣",
    sectionTitle: "Projects",
    intro:
      "Selected analytical, design, and project work with current status clearly noted.",
    items: [
      {
        name: "Supermarket Sales Analysis",
        description:
          "Excel-based analysis of 1,000 transactions exploring sales performance, product lines, branches, customer types, payment methods and customer ratings with KPI summaries and a visual dashboard.",
        tag: "Completed",
        link: "#projects",
        imageLabel: "Supermarket Sales Dashboard · Excel & AI",
        ctaLabel: "View project",
      },
      {
        name: "Online Retail Data Analysis",
        description:
          "Data cleaning and analysis on ~541,910 records (invoices, stock codes, quantities, dates, unit prices, customer IDs and countries), handling missing values, duplicates and negative/unusual quantities.",
        tag: "In progress",
        link: "#projects",
        imageLabel: "Online Retail Dataset · ~541,910 Records",
        ctaLabel: "View project",
      },
      {
        name: "Corporate Website Project",
        description:
          "Website design and development planning for Juuldamm Engineering & HSE Systems Ltd covering UI/UX considerations, page/functionality planning, training-video showcases and flyer publishing.",
        tag: "Client project involvement",
        link: "#projects",
        imageLabel: "Juuldamm Engineering & HSE Systems Ltd",
        ctaLabel: "View project",
      },
      {
        name: "UI/UX Design Work",
        description:
          "Interface layout, visual hierarchy, user-focused screen design and wireframes developed through UI/UX training—recognized as top-performing student in the training.",
        tag: "Training and design work",
        link: "https://dribbble.com/Fine001wine",
        imageLabel: "UI/UX Layouts, Wireframes & Screens",
        ctaLabel: "View project",
      },
    ],
  },
  experience: {
    sectionIcon: "◈",
    sectionTitle: "Experience & Education",
    items: [
      {
        role: "Lead Designer",
        company: "Juuldamm Engineering & HSE Systems Ltd",
        period: "2025",
        note: "Designed user interfaces, helped shape user experience and digital presentation, and worked on website requirements and scope.",
      },
      {
        role: "Freelance & Independent Creative Work",
        company: "Creative & Visual Design",
        period: "Ongoing",
        note: "Photo editing, portrait enhancement, graphic design, event and birthday flyer concepts, and motion-graphics exploration.",
      },
      {
        role: "Data Analysis & UI/UX Design Training",
        company: "AQskill (Completed) & UI/UX Training (Completed)",
        period: "Completed",
        note: "Completed AQskill Data Analysis training and graduated as best/top-performing student in UI/UX Design training.",
      },
      {
        role: "BSc Data Science",
        company: "University of Uyo",
        period: "Expected 2028",
        note: "Studying Data Science alongside ongoing practice in Python, SQL, Power BI and Flutter.",
      },
    ],
  },
  skills: {
    sectionIcon: "✦",
    sectionTitle: "Skills & Tools",
    items: [
      "Data Cleaning & Preparation",
      "Exploratory Data Analysis",
      "Spreadsheet Analysis",
      "KPI Tracking & Reporting",
      "Data Visualization",
      "Business-Focused Insights",
      "UI/UX Design",
      "Wireframing & Interface Layouts",
      "Photo Editing & Retouching",
      "Graphic Design",
      "Motion Graphics & Animation",
      "Visual Storytelling",
      "Web Design & Development Involvement",
      "AI-Assisted Creative Workflows",
      "Client Communication",
      "Project Requirements Planning",
      "Microsoft Excel",
      "SQL (Learning & Practice)",
      "Python (Learning & Practice)",
      "Power BI (Learning & Practice)",
      "Figma / UI Design Tools",
      "GitHub",
    ],
  },
  contact: {
    sectionIcon: "✉",
    sectionTitle: "Get in touch",
    note: "Turning Data Into Insights. Ideas Into Experiences. Reach out for data analysis work, UI/UX and creative design collaborations, or opportunities aligned with data, design and digital experiences.",
    email: "belglory964@gmail.com",
    primaryCtaLabel: "Say hello →",
    secondaryCtaLabel: "Or view Dribbble",
    secondaryCtaHref: "https://dribbble.com/Fine001wine",
  },
  footer: {
    year: "2026",
    builtWith: "Built with Next.js",
    links: [
      { label: "Dribbble", href: "https://dribbble.com/Fine001wine" },
      { label: "Instagram", href: "https://instagram.com/_officialray_bella" },
      { label: "Email", href: "mailto:belglory964@gmail.com" },
    ],
  },
};

export const metadata: Metadata = {
  title: portfolio.meta.title,
  description: portfolio.meta.description,
};

function Divider() {
  return (
    <div className="reveal relative my-10" style={{ animationDelay: "80ms" }}>
      <hr className="border-t border-white/10" />
      <span className="pointer-events-none absolute inset-x-0 top-[-1px] h-px overflow-hidden">
        <span className="animate-line-slide block h-full w-24 bg-[#d6b36a]/45" />
      </span>
      <span className="animate-pulse-soft absolute -top-[3px] left-0 h-1.5 w-1.5 rounded-full bg-[#d6b36a]/70" aria-hidden="true" />
      <span className="animate-pulse-soft absolute -top-[3px] right-0 h-1.5 w-1.5 rounded-full bg-[#3b82f6]/60" aria-hidden="true" style={{ animationDelay: "1s" }} />
    </div>
  );
}

function SectionHeading({
  icon,
  title,
  id,
}: {
  icon: string;
  title: string;
  id?: string;
}) {
  return (
    <h2
      id={id}
      className="reveal mb-5 flex items-center gap-3 text-xl font-semibold tracking-tight text-white"
      style={{ animationDelay: "60ms" }}
    >
      <span
        aria-hidden="true"
        className="animate-bob inline-flex h-8 w-8 items-center justify-center rounded-md bg-[#d6b36a]/15 text-base text-[#d6b36a] ring-1 ring-[#d6b36a]/30 transition-all duration-300 hover:scale-110 hover:rotate-6 hover:bg-[#d6b36a]/25 hover:shadow-[0_0_18px_rgba(214,179,106,0.28)]"
      >
        {icon}
      </span>
      <span className="transition-colors duration-300 hover:text-[#d6b36a]">{title}</span>
      <span className="ml-1 hidden h-px flex-1 overflow-hidden rounded-full bg-white/5 sm:block" aria-hidden="true">
        <span className="animate-line-slide block h-full w-16 bg-[#3b82f6]/35" />
      </span>
    </h2>
  );
}

function PropertyRow({
  label,
  value,
  delay = 0,
}: {
  label: string;
  value: React.ReactNode;
  delay?: number;
}) {
  return (
    <div
      className="reveal grid grid-cols-[140px_1fr] gap-4 py-3 text-sm transition-all duration-300 hover:translate-x-1 hover:bg-white/[0.03] sm:grid-cols-[170px_1fr]"
      style={{ animationDelay: `${delay}ms` }}
    >
      <dt className="flex items-center gap-2 text-white/60">
        <span>{label}</span>
      </dt>
      <dd className="text-white/90">{value}</dd>
    </div>
  );
}

export default function Home() {
  return (
    <div className="min-h-screen bg-[#101b2d] text-white">
      {/* Navigation */}
      <nav className="animate-slide-down sticky top-0 z-30 border-b border-white/10 bg-[#101b2d]/95 backdrop-blur">
        <div className="mx-auto flex w-full max-w-[980px] items-center justify-between px-6 py-4 sm:px-10">
          <a
            href="#top"
            className="group flex items-center gap-2 text-sm font-semibold tracking-wide text-white transition-colors duration-300 hover:text-[#d6b36a]"
          >
            <span className="relative inline-flex h-2.5 w-2.5 items-center justify-center" aria-hidden="true">
              <span className="animate-ping-soft absolute inline-flex h-full w-full rounded-full bg-[#d6b36a]/70" />
              <span className="animate-pulse-soft relative inline-block h-2 w-2 rounded-full bg-[#d6b36a] transition-all duration-300 group-hover:scale-150 group-hover:shadow-[0_0_12px_rgba(214,179,106,0.95)]" />
            </span>
            <span className="transition-transform duration-300 group-hover:translate-x-0.5">{portfolio.name}</span>
          </a>
          <div className="hidden items-center gap-6 text-sm text-white/75 sm:flex">
            {portfolio.nav.items.map((item, index) => (
              <a
                key={item.href}
                href={item.href}
                className="animate-fade-in group relative transition-colors duration-300 hover:text-[#3b82f6]"
                style={{ animationDelay: `${120 + index * 70}ms` }}
              >
                <span>{item.label}</span>
                <span className="absolute -bottom-1 left-0 h-px w-0 bg-[#3b82f6] transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
          </div>
          <a
            href={portfolio.nav.cta.href}
            className="animate-fade-in animate-glow-pulse rounded-md bg-[#3b82f6] px-4 py-2 text-sm font-medium text-white transition-all duration-300 hover:-translate-y-1 hover:scale-[1.02] hover:bg-[#2f74df] hover:shadow-[0_10px_28px_rgba(59,130,246,0.35)] active:translate-y-0 active:scale-100"
            style={{ animationDelay: "320ms" }}
          >
            {portfolio.nav.cta.label}
          </a>
        </div>
      </nav>

      {/* Cover photo */}
      <div
        id="top"
        className="relative z-0 h-[50vh] min-h-[240px] w-full overflow-hidden border-b border-white/10 bg-[#16243a]"
        aria-label="Cover photo"
      >
        <div className="animate-cover-reveal absolute inset-0">
          <Image
            src={portfolio.cover.src}
            alt={portfolio.cover.alt}
            fill
            priority
            className="animate-cover-drift object-cover object-[50%_40%] opacity-35"
          />
        </div>
        <div className="pointer-events-none absolute inset-0 bg-[#101b2d]/10" />
        <div className="pointer-events-none absolute inset-x-0 top-0 h-px overflow-hidden">
          <div className="animate-line-slide h-full w-1/3 bg-[#d6b36a]/40" />
        </div>
        <div className="absolute inset-x-0 bottom-0 h-px overflow-hidden bg-[#d6b36a]/20">
          <div className="animate-line-slide h-full w-1/3 bg-[#d6b36a]/70" style={{ animationDelay: "1.2s" }} />
        </div>
        <div className="animate-float-slow absolute right-8 top-8 hidden h-24 w-24 rounded-full border border-[#d6b36a]/20 sm:block" aria-hidden="true" />
        <div className="animate-float-slower absolute right-20 top-20 hidden h-10 w-10 rounded-full bg-[#3b82f6]/10 sm:block" aria-hidden="true" />
        <div className="animate-float-slow absolute left-10 bottom-10 hidden h-16 w-16 rounded-full border border-white/10 sm:block" aria-hidden="true" />
        <div className="animate-spin-slow absolute left-1/2 top-10 hidden h-20 w-20 -translate-x-1/2 rounded-full border border-dashed border-[#d6b36a]/15 sm:block" aria-hidden="true" />
        <div className="animate-drift-x absolute left-12 top-10 hidden h-2 w-2 rounded-full bg-[#d6b36a]/60 sm:block" aria-hidden="true" />
        <div className="animate-bob absolute right-1/3 bottom-10 hidden h-2 w-2 rounded-full bg-[#3b82f6]/60 sm:block" aria-hidden="true" style={{ animationDelay: "0.8s" }} />
      </div>

      <main className="relative mx-auto w-full max-w-[980px] px-6 pb-20 sm:px-10">
        <div className="pointer-events-none absolute inset-0 -z-0 overflow-hidden" aria-hidden="true">
          <div className="animate-float-slower absolute right-0 top-24 h-40 w-40 rounded-full border border-[#3b82f6]/10" />
          <div className="animate-float-slow absolute -left-6 top-[28rem] h-24 w-24 rounded-full border border-[#d6b36a]/10" />
          <div className="animate-drift-x absolute right-10 top-[52rem] h-2 w-2 rounded-full bg-[#d6b36a]/50" />
          <div className="animate-bob absolute left-8 top-[70rem] h-2 w-2 rounded-full bg-[#3b82f6]/50" style={{ animationDelay: "1.3s" }} />
          <div className="animate-spin-slow absolute right-6 top-[86rem] h-14 w-14 rounded-full border border-dashed border-white/10" />
        </div>
        {/* Profile photo (overlaps cover) */}
        <div className="animate-pop-in relative z-20 -mt-16 mb-5 sm:-mt-20" style={{ animationDelay: "180ms" }}>
          <div className="animate-float-slow inline-flex h-32 w-32 items-center justify-center overflow-hidden rounded-4xl border-4 border-[#101b2d] bg-[#16243a] text-6xl shadow-xl ring-1 ring-white/15 transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_20px_40px_rgba(0,0,0,0.35)] hover:ring-[#d6b36a]/40 sm:h-36 sm:w-36">
            {portfolio.profile.src ? (
              <Image
                src={portfolio.profile.src}
                alt={portfolio.profile.alt}
                fill
                className="object-cover transition-transform duration-700 ease-out hover:scale-110"
              />
            ) : (
              <span aria-label="Profile initials" className="text-3xl font-semibold text-white/80">
                {portfolio.profile.initials}
              </span>
            )}
          </div>
        </div>

        {/* Title & intro */}
        <header className="mb-10">
          <p
            className="reveal mb-3 inline-flex items-center gap-2 rounded-full border border-[#d6b36a]/30 bg-[#d6b36a]/10 px-3 py-1 text-xs font-medium tracking-wide text-[#d6b36a] transition-all duration-300 hover:border-[#d6b36a]/60 hover:bg-[#d6b36a]/15"
            style={{ animationDelay: "260ms" }}
          >
            <span className="relative flex h-2 w-2" aria-hidden="true">
              <span className="animate-ping-soft absolute inline-flex h-full w-full rounded-full bg-[#d6b36a] opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[#d6b36a]" />
            </span>
            {portfolio.availability}
          </p>
          <p className="reveal mb-2 text-sm text-white/50" style={{ animationDelay: "320ms" }}>
            <span className="inline-flex items-center gap-2">
              <span className="animate-pulse-soft inline-block h-1.5 w-1.5 rounded-full bg-[#3b82f6]/80" aria-hidden="true" />
              {portfolio.siteUrl}
            </span>
          </p>
          <h1
            className="reveal mb-4 text-4xl font-bold tracking-tight text-white sm:text-5xl"
            style={{ animationDelay: "380ms" }}
          >
            <span className="inline-block transition-transform duration-300 hover:-translate-y-0.5">{portfolio.name}</span>
            <span className="animate-text-glow ml-3 hidden align-middle text-sm font-medium tracking-normal text-[#d6b36a]/80 sm:inline-block">●</span>
          </h1>
          <p className="reveal max-w-2xl text-lg leading-8 text-white/72" style={{ animationDelay: "440ms" }}>
            {portfolio.headline}
          </p>
          <div className="reveal mt-6 flex flex-wrap gap-3" style={{ animationDelay: "520ms" }}>
            <a
              href={portfolio.hero.primaryCta.href}
              className="animate-glow-pulse group inline-flex items-center gap-2 rounded-md bg-[#3b82f6] px-5 py-2.5 text-sm font-medium text-white transition-all duration-300 hover:-translate-y-1 hover:bg-[#2f74df] hover:shadow-[0_12px_30px_rgba(59,130,246,0.32)] active:translate-y-0"
            >
              <span>{portfolio.hero.primaryCta.label}</span>
              <span className="transition-transform duration-300 group-hover:translate-x-1.5" aria-hidden="true">→</span>
            </a>
            <a
              href={portfolio.hero.secondaryCta.href}
              className="inline-flex items-center rounded-md border border-white/20 bg-white/5 px-5 py-2.5 text-sm font-medium text-white transition-all duration-300 hover:-translate-y-1 hover:border-[#3b82f6]/60 hover:bg-[#3b82f6]/10 hover:text-[#7fb0ff] hover:shadow-[0_10px_24px_rgba(59,130,246,0.12)] active:translate-y-0"
            >
              {portfolio.hero.secondaryCta.label}
            </a>
          </div>
        </header>

        {/* Properties / quick facts */}
        <section
          aria-label="Quick facts"
          className="reveal animate-border-glow rounded-xl border border-white/10 bg-white/[0.04] px-5 py-3 shadow-[0_1px_0_rgba(214,179,106,0.12)] transition-all duration-500 hover:border-[#d6b36a]/20 hover:bg-white/[0.055] hover:shadow-[0_16px_40px_rgba(0,0,0,0.18)] sm:px-6"
          style={{ animationDelay: "600ms" }}
        >
          <dl className="divide-y divide-white/10">
            <PropertyRow label={portfolio.quickFacts.locationLabel} value={portfolio.quickFacts.location} delay={640} />
            <PropertyRow label={portfolio.quickFacts.roleLabel} value={portfolio.quickFacts.role} delay={700} />
            <PropertyRow label={portfolio.quickFacts.currentLabel} value={portfolio.quickFacts.current} delay={760} />
            <PropertyRow
              label={portfolio.quickFacts.emailLabel}
              delay={820}
              value={
                <a
                  href={`mailto:${portfolio.quickFacts.email}`}
                  className="text-[#3b82f6] underline decoration-[#3b82f6]/40 underline-offset-4 transition-all duration-300 hover:text-[#7fb0ff] hover:decoration-[#7fb0ff]"
                >
                  {portfolio.quickFacts.email}
                </a>
              }
            />
            <PropertyRow
              label={portfolio.quickFacts.linksLabel}
              delay={880}
              value={
                <div className="flex flex-wrap gap-x-4 gap-y-2">
                  {portfolio.quickFacts.links.map((link) => (
                    <a
                      key={link.label}
                      href={link.href}
                      className="group inline-flex items-center gap-1 text-[#3b82f6] underline decoration-[#3b82f6]/40 underline-offset-4 transition-all duration-300 hover:text-[#7fb0ff] hover:decoration-[#7fb0ff]"
                    >
                      <span>{link.label}</span>
                      <span className="translate-y-px opacity-0 transition-all duration-300 group-hover:translate-x-0.5 group-hover:opacity-100">↗</span>
                    </a>
                  ))}
                </div>
              }
            />
          </dl>
        </section>

        <Divider />

        {/* About */}
        <section aria-labelledby="about-heading" className="mb-2">
          <SectionHeading
            icon={portfolio.about.sectionIcon}
            title={portfolio.about.sectionTitle}
            id="about-heading"
          />
          <div id="about" className="scroll-mt-24 space-y-4 text-[15px] leading-7 text-white/75">
            {portfolio.about.paragraphs.map((paragraph, index) => (
              <p
                key={index}
                className="reveal transition-colors duration-300 hover:text-white/90"
                style={{ animationDelay: `${120 + index * 80}ms` }}
              >
                {paragraph}
              </p>
            ))}
          </div>
        </section>

        <Divider />

        {/* Projects */}
        <section aria-labelledby="projects-heading" className="mb-2">
          <SectionHeading
            icon={portfolio.projects.sectionIcon}
            title={portfolio.projects.sectionTitle}
            id="projects-heading"
          />
          <p className="reveal mb-6 text-sm text-white/55" style={{ animationDelay: "120ms" }}>
            {portfolio.projects.intro}
          </p>
          <div id="projects" className="grid scroll-mt-24 gap-5 sm:grid-cols-2">
            {portfolio.projects.items.map((project, index) => (
              <a
                key={project.name}
                href={project.link}
                className="reveal group rounded-xl border border-white/10 bg-white/[0.04] p-5 transition-all duration-300 hover:-translate-y-2 hover:border-[#3b82f6]/50 hover:bg-white/[0.07] hover:shadow-[0_18px_40px_rgba(0,0,0,0.28)]"
                style={{ animationDelay: `${180 + index * 120}ms` }}
              >
                <div className="relative mb-4 flex h-40 items-center justify-center overflow-hidden rounded-lg border border-white/10 bg-[#0c1524] text-sm text-white/35 transition-all duration-500 group-hover:border-[#d6b36a]/25">
                  <div className="absolute inset-0 bg-[#3b82f6]/[0.04] opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                  <div className="absolute -left-10 top-0 h-full w-10 skew-x-[-20deg] bg-white/5 opacity-0 transition-all duration-700 group-hover:left-[110%] group-hover:opacity-100" />
                  <div className="animate-line-slide absolute inset-x-0 top-0 h-px w-1/2 bg-[#d6b36a]/30" style={{ animationDelay: `${index * 0.9}s` }} />
                  <span className="animate-float-slow absolute right-3 top-3 h-2 w-2 rounded-full bg-[#d6b36a]/50" aria-hidden="true" style={{ animationDelay: `${index * 0.4}s` }} />
                  <span className="animate-pulse-soft absolute bottom-3 left-3 h-1.5 w-1.5 rounded-full bg-[#3b82f6]/60" aria-hidden="true" style={{ animationDelay: `${index * 0.5}s` }} />
                  <span className="animate-spin-slow absolute bottom-2 right-2 h-8 w-8 rounded-full border border-dashed border-white/10" aria-hidden="true" />
                  <span className="relative flex items-center gap-2 transition-transform duration-500 group-hover:scale-[1.03]">
                    <span
                      className="h-1.5 w-1.5 rounded-full bg-[#d6b36a] transition-all duration-300 group-hover:scale-150 group-hover:shadow-[0_0_10px_rgba(214,179,106,0.8)]"
                      aria-hidden="true"
                    />
                    {project.imageLabel}
                  </span>
                </div>
                <div className="mb-2 flex items-start justify-between gap-3">
                  <h3 className="font-medium text-white transition-all duration-300 group-hover:translate-x-0.5 group-hover:text-[#3b82f6]">
                    {project.name}
                  </h3>
                  <span className="shrink-0 rounded-full border border-[#d6b36a]/30 bg-[#d6b36a]/10 px-2.5 py-0.5 text-xs font-medium text-[#d6b36a] transition-all duration-300 group-hover:scale-105 group-hover:bg-[#d6b36a]/20 group-hover:shadow-[0_0_14px_rgba(214,179,106,0.18)]">
                    {project.tag}
                  </span>
                </div>
                <p className="text-sm leading-6 text-white/65 transition-colors duration-300 group-hover:text-white/80">{project.description}</p>
                <p className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-[#3b82f6]">
                  <span className="transition-colors duration-300 group-hover:text-[#7fb0ff]">{project.ctaLabel}</span>
                  <span aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-2">→</span>
                </p>
              </a>
            ))}
          </div>
        </section>

        <Divider />

        {/* Experience */}
        <section aria-labelledby="experience-heading" className="mb-2">
          <SectionHeading
            icon={portfolio.experience.sectionIcon}
            title={portfolio.experience.sectionTitle}
            id="experience-heading"
          />
          <ul id="experience" className="scroll-mt-24 space-y-6">
            {portfolio.experience.items.map((item, index) => (
              <li
                key={`${item.role}-${item.company}`}
                className="reveal group grid gap-2 border-l border-[#d6b36a]/25 pl-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#d6b36a]/70 sm:grid-cols-[180px_1fr] sm:gap-6"
                style={{ animationDelay: `${160 + index * 120}ms` }}
              >
                <p className="text-sm font-medium text-[#d6b36a]/90 transition-all duration-300 group-hover:translate-x-1 group-hover:text-[#d6b36a]">
                  <span className="inline-flex items-center gap-2">
                    <span className="animate-pulse-soft inline-block h-1.5 w-1.5 rounded-full bg-[#d6b36a]" aria-hidden="true" style={{ animationDelay: `${index * 0.3}s` }} />
                    {item.period}
                  </span>
                </p>
                <div className="transition-transform duration-300 group-hover:translate-x-1">
                  <p className="font-medium text-white">
                    {item.role}
                    <span className="font-normal text-white/55 transition-colors duration-300 group-hover:text-white/75"> · {item.company}</span>
                  </p>
                  <p className="mt-1.5 text-sm leading-6 text-white/65 transition-colors duration-300 group-hover:text-white/80">{item.note}</p>
                </div>
              </li>
            ))}
          </ul>
        </section>

        <Divider />

        {/* Skills */}
        <section aria-labelledby="skills-heading" className="mb-2">
          <SectionHeading
            icon={portfolio.skills.sectionIcon}
            title={portfolio.skills.sectionTitle}
            id="skills-heading"
          />
          <div className="flex flex-wrap gap-2.5">
            {portfolio.skills.items.map((skill, index) => (
              <span
                key={skill}
                className="reveal group rounded-md border border-white/10 bg-white/[0.04] px-3 py-1.5 text-sm text-white/80 transition-all duration-300 hover:-translate-y-1 hover:scale-[1.04] hover:border-[#d6b36a]/40 hover:bg-[#d6b36a]/10 hover:text-white hover:shadow-[0_8px_20px_rgba(214,179,106,0.12)]"
                style={{ animationDelay: `${140 + index * 70}ms` }}
              >
                <span className="mr-2 inline-block text-[#d6b36a] transition-transform duration-300 group-hover:scale-125 group-hover:rotate-12" aria-hidden="true">•</span>
                {skill}
              </span>
            ))}
          </div>
        </section>

        <Divider />

        {/* Contact / callout */}
        <section aria-labelledby="contact-heading" className="mb-2">
          <SectionHeading
            icon={portfolio.contact.sectionIcon}
            title={portfolio.contact.sectionTitle}
            id="contact-heading"
          />
          <div
            id="contact"
            className="reveal animate-border-glow relative scroll-mt-24 overflow-hidden rounded-xl border border-[#3b82f6]/30 bg-[#16243a] p-6 transition-all duration-500 hover:-translate-y-1 hover:border-[#3b82f6]/55 hover:shadow-[0_20px_45px_rgba(0,0,0,0.25)]"
            style={{ animationDelay: "160ms" }}
          >
            <div className="pointer-events-none absolute right-4 top-4 h-16 w-16 rounded-full border border-[#d6b36a]/15 animate-spin-slow" aria-hidden="true" />
            <div className="pointer-events-none absolute -right-2 bottom-6 h-10 w-10 rounded-full bg-[#3b82f6]/10 animate-float-slow" aria-hidden="true" />
            <p className="max-w-2xl text-[15px] leading-7 text-white/75">{portfolio.contact.note}</p>
            <div className="mt-5 flex flex-wrap items-center gap-4">
              <a
                href={`mailto:${portfolio.contact.email}`}
                className="group inline-flex items-center gap-2 rounded-md bg-[#3b82f6] px-5 py-2.5 text-sm font-medium text-white transition-all duration-300 hover:-translate-y-1 hover:bg-[#2f74df] hover:shadow-[0_12px_30px_rgba(59,130,246,0.32)] active:translate-y-0"
              >
                <span>{portfolio.contact.primaryCtaLabel}</span>
              </a>
              <a
                href={portfolio.contact.secondaryCtaHref}
                className="group inline-flex items-center gap-2 text-sm font-medium text-[#d6b36a] underline decoration-[#d6b36a]/40 underline-offset-4 transition-all duration-300 hover:text-[#e6c98a] hover:decoration-[#e6c98a]"
              >
                <span>{portfolio.contact.secondaryCtaLabel}</span>
                <span className="transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true">↗</span>
              </a>
            </div>
          </div>
        </section>

        <footer className="reveal mt-16 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-6 text-sm text-white/45 sm:flex-row sm:items-center" style={{ animationDelay: "180ms" }}>
          <p className="transition-colors duration-300 hover:text-white/65">
            <span className="text-white/70">{portfolio.name}</span> · {portfolio.footer.year} · {portfolio.footer.builtWith}
          </p>
          <div className="flex items-center gap-4">
            {portfolio.footer.links.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="transition-all duration-300 hover:-translate-y-0.5 hover:text-[#3b82f6]"
              >
                {link.label}
              </a>
            ))}
          </div>
        </footer>
      </main>
    </div>
  );
}

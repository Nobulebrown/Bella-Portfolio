import type { Metadata } from "next";
import Image from "next/image";
import { MotionEffects, ThemeToggle, TypedRoles } from "./motion-effects";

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
  imageSrc: string;
  imageAlt: string;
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
  cv: {
    label: string;
    href: string;
    downloadName: string;
  };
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
    title: "Bella Glory Ugochukwu — Junior Data Analyst, Business Intelligence & UI/UX Designer",
    description:
      "Portfolio of Bella Glory Ugochukwu: BSc Data Science student at the University of Uyo, Junior Data Analyst, Business Intelligence practitioner, and UI/UX Designer in Uyo, Nigeria.",
  },
  name: "Bella Glory Ugochukwu",
  siteUrl: "github.com/officialbellaray",
  availability: "Uyo, Nigeria (Remote WAT/UTC+1) · BSc Data Science · University of Uyo",
  headline:
    "Junior Data Analyst | Business Intelligence | UI/UX Designer — Turning audited data into practical insights and clear, usable digital experiences.",
  cv: {
    label: "Download CV",
    href: "/bellacv.pdf",
    downloadName: "Bella_Glory_Ugochukwu_CV.pdf",
  },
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
    alt: "Bella Glory Ugochukwu portfolio cover photo",
  },
  profile: {
    src: "/bellaprofile.jpeg",
    alt: "Bella Glory Ugochukwu profile photo",
    initials: "BG",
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
    location: "Uyo, Nigeria (Remote WAT/UTC+1)",
    roleLabel: "💼 Role",
    role: "Junior Data Analyst · Business Intelligence · UI/UX Designer",
    currentLabel: "🏢 Currently",
    current: "BSc Data Science · University of Uyo & AQskill Training",
    emailLabel: "✉️ Email",
    email: "belglory964@gmail.com",
    linksLabel: "🔗 Links",
    links: [
      { label: "GitHub", href: "https://github.com/officialbellaray" },
      { label: "Juuldaam Site", href: "https://juuldaam-website.vercel.app" },
      { label: "WhatsApp (+234 7011539531)", href: "https://wa.me/2347011539531" },
      { label: "LinkedIn", href: "[PASTE_LINKEDIN_URL_HERE]" },
    ],
  },
  about: {
    sectionIcon: "◆",
    sectionTitle: "About",
    paragraphs: [
      "I am a BSc Data Science student at the University of Uyo and an AQskill-trained analyst working in SQL, Python, and Excel. I use AI tools to work faster, verify every result in two tools before reporting it, and have completed 3 data analytics projects—including 2 audited datasets totaling 2,319 records.",
      "I focus on catching data issues others miss—such as a gross income column equal to the 5% tax or 4 impossible vital-sign values—and turning findings into actionable recommendations like extra Saturday and 7 pm staffing for a 3-branch supermarket. Pairing analytics with UI/UX and web development lets me build clear, usable dashboards and interfaces.",
    ],
  },
  projects: {
    sectionIcon: "▣",
    sectionTitle: "Projects",
    intro:
      "Selected analytics, dashboard, and web design/development work from my portfolio.",
    items: [
      {
        name: "Supermarket Sales Analysis",
        description:
          "Audited 1,000 invoices (Jan–Mar 2019, 3 branches) with 5 integrity checks—catching that gross income equaled the 5% tax across all rows—and cross-checked SQL (CTEs, window functions) and pandas findings, including Saturday averaging 37% higher sales than Monday, 19:00 peak sales (12.3%), and Branch B service ratings.",
        tag: "Oct 2026 – Dec 2026",
        link: "https://github.com/officialbellaray/supermarket-sales-analysis",
        imageSrc: "/dashboard2.jpeg",
        imageAlt: "Supermarket Sales Analysis dashboard preview",
        imageLabel: "Supermarket Sales · 1,000 Invoices & 5 KPIs",
        ctaLabel: "View on GitHub",
      },
      {
        name: "Cardiac Patient Dataset Analysis",
        description:
          "Audited 1,319 patient records (9 variables), caught 4 implausible values missed in earlier cleaning (three 1,111 bpm heart rates and one 42 systolic reading), analyzed positive rates by age and sex and troponin/CK-MB patterns, and built 11 Excel Pivot Tables and 11 charts.",
        tag: "Dec 2026",
        link: "https://github.com/officialbellaray/cardiac-patient-analysis",
        imageSrc: "/cardiac.png",
        imageAlt: "Cardiac Patient Dataset Analysis charts preview",
        imageLabel: "Cardiac Dataset · 1,319 Records & 11 Charts",
        ctaLabel: "View on GitHub",
      },
      {
        name: "Excel Live Dashboard (Sales & Expenses Tracker)",
        description:
          "Built a browser-based sales and expenses dashboard in HTML, CSS, and JavaScript with .xlsx/.xls/.csv upload, a 6-field add-record form, CSV export, 3 column-name aliases across 5 fields, 4 live KPIs, 3 charts, search/region filtering, and a Nigerian-time date-shift fix tested across 4 time zones.",
        tag: "2026",
        link: "https://github.com/officialbellaray/sales-expenses-dashboard",
        imageSrc: "/dashboard1.jpeg",
        imageAlt: "Sales and Expenses Live Dashboard preview",
        imageLabel: "Sales & Expenses Dashboard · HTML/CSS/JS",
        ctaLabel: "View on GitHub",
      },
      {
        name: "Design & Development Web Products",
        description:
          "Designed and built 4 web products in 2025: Shoptacle (online clothing store), Buff Couture (fashion brand), Steel-On (bike website), and a School Portal/LMS serving 3 user roles (student, teacher, admin).",
        tag: "2025 · 4 Web Products",
        link: "https://github.com/officialbellaray",
        imageSrc: "/shoes.jpeg",
        imageAlt: "Web design and development products showcase preview",
        imageLabel: "Shoptacle · Buff Couture · Steel-On · School LMS",
        ctaLabel: "View GitHub",
      },
    ],
  },
  experience: {
    sectionIcon: "◈",
    sectionTitle: "Experience & Education",
    items: [
      {
        role: "Lead Designer",
        company: "Juuldaam Engineering and HSE Systems Ltd",
        period: "2025",
        note: "Turned stakeholder requirements into user-friendly web interfaces and visual materials; designed the company site with 5 service areas, a 9-course catalog across 3 categories, an enrolment page, and contact details (juuldaam-website.vercel.app).",
      },
      {
        role: "Design and Development Projects",
        company: "Shoptacle · Buff Couture · Steel-On · School Portal/LMS",
        period: "2025",
        note: "Designed and built 4 web products, including a multi-role School Portal/LMS supporting student, teacher, and admin workflows.",
      },
      {
        role: "Data Analysis Training",
        company: "AQskill",
        period: "In progress",
        note: "Hands-on training in data cleaning, Excel analysis, visualization, and analytical reporting using real-world datasets.",
      },
      {
        role: "BSc Data Science",
        company: "University of Uyo · Uyo, Nigeria",
        period: "Undergraduate",
        note: "Coursework covering Statistics, Programming, Database Concepts, and Data Analysis.",
      },
    ],
  },
  skills: {
    sectionIcon: "✦",
    sectionTitle: "Skills & Tools",
    items: [
      "Data Cleaning & Validation",
      "Data Quality Auditing",
      "Exploratory Analysis",
      "KPI & Trend Analysis",
      "Dashboards",
      "Written Recommendations",
      "SQL (CTEs, Window Functions, Aggregation)",
      "Python (pandas, matplotlib)",
      "Microsoft Excel (Pivot Tables, Dashboards)",
      "Git & GitHub",
      "Figma",
      "UI/UX Design",
      "HTML, CSS, JavaScript",
      "Motion Graphics",
      "AI-Assisted Workflow",
      "Chart.js · SheetJS · Node.js",
    ],
  },
  contact: {
    sectionIcon: "✉",
    sectionTitle: "Get in touch",
    note: "Based in Uyo, Nigeria (Remote WAT/UTC+1). Reach out via email at belglory964@gmail.com or call/WhatsApp (+234 7011539531 / +234 7061983724) for data analytics, business intelligence, UI/UX design, or web interface work.",
    email: "belglory964@gmail.com",
    primaryCtaLabel: "Say hello →",
    secondaryCtaLabel: "View GitHub",
    secondaryCtaHref: "https://github.com/officialbellaray",
  },
  footer: {
    year: "2026",
    builtWith: "Built with Next.js",
    links: [
      { label: "GitHub", href: "https://github.com/officialbellaray" },
      { label: "Juuldaam", href: "https://juuldaam-website.vercel.app" },
      { label: "Email", href: "mailto:belglory964@gmail.com" },
    ],
  },
};

export const metadata: Metadata = {
  title: portfolio.meta.title,
  description: portfolio.meta.description,
};

const ROLES = ["Junior Data Analyst", "Business Intelligence", "UI/UX Designer", "BSc Data Science"];

function hasPlaceholder(value: string) {
  return !value || value.includes("[PASTE_");
}

function Divider() {
  return (
    <div className="reveal relative my-12 h-px overflow-hidden bg-[var(--border-subtle)]">
      <span className="animate-line-slide absolute inset-y-0 left-0 block w-24 bg-gradient-to-r from-transparent via-[#d6b36a] to-transparent" />
    </div>
  );
}

function SectionHeading({ icon, title, id }: { icon: string; title: string; id?: string }) {
  return (
    <h2 id={id} className="reveal mb-6 flex items-center gap-3 text-xl font-semibold tracking-tight text-[var(--text-primary)]">
      <span
        aria-hidden="true"
        className="animate-bob inline-flex h-8 w-8 items-center justify-center rounded-md bg-[#d6b36a]/15 text-base text-[#d6b36a] ring-1 ring-[#d6b36a]/30"
      >
        {icon}
      </span>
      <span>{title}</span>
      <span className="ml-1 hidden h-px flex-1 overflow-hidden bg-[var(--border-subtle)] sm:block" aria-hidden="true">
        <span className="animate-line-slide block h-full w-16 bg-[#3b82f6]/40" />
      </span>
    </h2>
  );
}

function PropertyRow({ label, value, delay = 0 }: { label: string; value: React.ReactNode; delay?: number }) {
  return (
    <div
      className="reveal grid grid-cols-[140px_1fr] gap-4 py-3 text-sm transition-colors duration-300 hover:bg-[var(--bg-card-hover)] sm:grid-cols-[170px_1fr]"
      style={{ animationDelay: `${delay}ms` }}
    >
      <dt className="text-[var(--text-muted)]">{label}</dt>
      <dd className="text-[var(--text-secondary)]">{value}</dd>
    </div>
  );
}

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const external = project.link.startsWith("http");
  const showImage = !hasPlaceholder(project.imageSrc);
  const cls =
    "reveal tilt spotlight group block rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-5 backdrop-blur-sm transition-[border-color,background-color,box-shadow] duration-300 hover:border-[#3b82f6]/50 hover:bg-[var(--bg-card-hover)] hover:shadow-[0_18px_40px_rgba(0,0,0,0.18)]";
  const inner = (
    <>
      <div className="relative mb-4 flex h-40 items-center justify-center overflow-hidden rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-preview)] px-4 text-center text-sm text-[var(--text-subtle)] transition-colors duration-500 group-hover:border-[#d6b36a]/30">
        {showImage ? (
          <Image
            src={project.imageSrc}
            alt={project.imageAlt}
            fill
            sizes="(max-width: 640px) 100vw, 50vw"
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          />
        ) : (
          <>
            <div className="absolute inset-0 bg-gradient-to-br from-[#3b82f6]/10 via-transparent to-[#d6b36a]/10 opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
            <div className="absolute -left-12 top-0 h-full w-10 skew-x-[-20deg] bg-white/10 opacity-0 transition-all duration-700 group-hover:left-[115%] group-hover:opacity-100" />
            <span className="relative flex items-center gap-2 transition-transform duration-500 group-hover:scale-105">
              <span className="animate-pulse-soft h-1.5 w-1.5 rounded-full bg-[#d6b36a]" aria-hidden="true" />
              {project.imageLabel}
            </span>
          </>
        )}
      </div>
      <div className="mb-2 flex items-start justify-between gap-3">
        <h3 className="font-medium text-[var(--text-primary)] transition-colors duration-300 group-hover:text-[var(--accent-blue-soft)]">{project.name}</h3>
        <span className="shrink-0 rounded-full border border-[#d6b36a]/30 bg-[#d6b36a]/10 px-2.5 py-0.5 text-xs font-medium text-[#d6b36a]">
          {project.tag}
        </span>
      </div>
      <p className="text-sm leading-6 text-[var(--text-muted)] transition-colors duration-300 group-hover:text-[var(--text-secondary)]">{project.description}</p>
      {external && (
        <p className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-[#3b82f6]">
          {project.ctaLabel}
          <span aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-2">→</span>
        </p>
      )}
    </>
  );
  const style = { animationDelay: `${160 + index * 110}ms` };
  return external ? (
    <a href={project.link} target="_blank" rel="noopener noreferrer" data-tilt className={cls} style={style}>
      {inner}
    </a>
  ) : (
    <article data-tilt className={cls} style={style}>
      {inner}
    </article>
  );
}

function SkillPill({ skill }: { skill: string }) {
  return (
    <span className="whitespace-nowrap rounded-md border border-[var(--border-subtle)] bg-[var(--bg-card)] px-3 py-1.5 text-sm text-[var(--text-secondary)] transition-colors duration-300 hover:border-[#d6b36a]/50 hover:bg-[#d6b36a]/10 hover:text-[var(--text-primary)]">
      <span className="mr-2 text-[#d6b36a]" aria-hidden="true">•</span>
      {skill}
    </span>
  );
}

export default function Home() {
  const half = Math.ceil(portfolio.skills.items.length / 2);
  const rowA = portfolio.skills.items.slice(0, half);
  const rowB = portfolio.skills.items.slice(half);
  const tagline = portfolio.headline.split("—")[1]?.trim() ?? portfolio.headline;
  const links = portfolio.quickFacts.links.filter((l) => !hasPlaceholder(l.href) && l.href !== "#");

  return (
    <div className="relative isolate min-h-screen bg-[var(--bg-page)] text-[var(--text-primary)] transition-colors duration-300">
      <MotionEffects />
      <div id="scroll-progress" className="scroll-progress" aria-hidden="true" />
      <div className="aurora" aria-hidden="true"><span /><span /></div>
      <div className="cursor-glow" aria-hidden="true" />

      {/* Navigation */}
      <nav className="animate-slide-down sticky top-0 z-30 border-b border-[var(--border-subtle)] bg-[var(--bg-nav)] backdrop-blur-xl transition-colors duration-300">
        <div className="mx-auto flex w-full max-w-[980px] items-center justify-between px-6 py-4 sm:px-10">
          <a href="#top" className="group flex items-center gap-2 text-sm font-semibold tracking-wide text-[var(--text-primary)] transition-colors duration-300 hover:text-[#d6b36a]">
            <span className="animate-pulse-soft h-2 w-2 rounded-full bg-[#d6b36a]" aria-hidden="true" />
            {portfolio.name}
          </a>
          <div className="hidden items-center gap-6 text-sm text-[var(--text-muted)] sm:flex">
            {portfolio.nav.items.map((item, index) => (
              <a key={item.href} href={item.href} data-nav className="nav-link animate-fade-in" style={{ animationDelay: `${120 + index * 70}ms` }}>
                {item.label}
              </a>
            ))}
          </div>
          <div className="flex items-center gap-2.5">
            <ThemeToggle />
            <a
              href={portfolio.nav.cta.href}
              data-magnetic
              className="magnetic animate-glow-pulse rounded-md bg-[#3b82f6] px-4 py-2 text-sm font-medium text-white hover:bg-[#2f74df]"
            >
              {portfolio.nav.cta.label}
            </a>
          </div>
        </div>
      </nav>

      {/* Cover photo with parallax */}
      <div id="top" className="relative z-0 h-[50vh] min-h-[240px] w-full overflow-hidden border-b border-[var(--border-subtle)] bg-[var(--bg-surface)]" aria-label="Cover photo">
        <div className="parallax absolute -inset-x-0 -top-10 bottom-0">
          <div className="animate-cover-reveal absolute inset-0">
            <Image src={portfolio.cover.src} alt={portfolio.cover.alt} fill priority className="animate-cover-drift object-cover object-[50%_40%] opacity-40" />
          </div>
        </div>
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-transparent to-[var(--bg-page)]/70" />
        <div className="animate-float-slow absolute right-8 top-8 hidden h-24 w-24 rounded-full border border-[#d6b36a]/25 sm:block" aria-hidden="true" />
        <div className="animate-float-slower absolute right-24 top-24 hidden h-10 w-10 rounded-full bg-[#3b82f6]/15 sm:block" aria-hidden="true" />
        <div className="absolute inset-x-0 bottom-0 h-px overflow-hidden bg-[#d6b36a]/20">
          <div className="animate-line-slide h-full w-1/3 bg-[#d6b36a]/70" />
        </div>
      </div>

      <main className="relative z-10 mx-auto w-full max-w-[980px] px-6 pb-20 sm:px-10">
        {/* Profile photo */}
        <div className="animate-pop-in relative z-20 -mt-16 mb-6 sm:-mt-20" style={{ animationDelay: "180ms" }}>
          <div className="animate-float-slow inline-block">
            <div className="profile-ring shadow-xl">
              <div className="relative h-32 w-32 overflow-hidden rounded-[1.9rem] border-4 border-[var(--bg-page)] bg-[var(--bg-surface)] sm:h-36 sm:w-36">
                {portfolio.profile.src ? (
                  <Image src={portfolio.profile.src} alt={portfolio.profile.alt} fill className="object-cover transition-transform duration-700 ease-out hover:scale-110" />
                ) : (
                  <span className="flex h-full w-full items-center justify-center text-3xl font-semibold text-[var(--text-secondary)]">{portfolio.profile.initials}</span>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Hero */}
        <header className="mb-10">
          <p className="reveal mb-4 inline-flex items-center gap-2 rounded-full border border-[#d6b36a]/30 bg-[#d6b36a]/10 px-3 py-1 text-xs font-medium tracking-wide text-[#d6b36a]" style={{ animationDelay: "260ms" }}>
            <span className="animate-pulse-soft h-2 w-2 rounded-full bg-[#d6b36a]" aria-hidden="true" />
            {portfolio.availability}
          </p>
          <h1 className="reveal gradient-text mb-3 pb-1 text-5xl font-bold tracking-tight sm:text-6xl" style={{ animationDelay: "340ms" }}>
            {portfolio.name}
          </h1>
          <p className="reveal mb-3 min-h-[2rem] text-xl font-medium text-[var(--accent-blue-soft)] sm:text-2xl" style={{ animationDelay: "420ms" }}>
            <TypedRoles roles={ROLES} />
          </p>
          <p className="reveal max-w-2xl text-lg leading-8 text-[var(--text-muted)]" style={{ animationDelay: "500ms" }}>
            {tagline}
          </p>
          <div className="reveal mt-7 flex flex-wrap gap-3" style={{ animationDelay: "580ms" }}>
            <a
              href={portfolio.hero.primaryCta.href}
              data-magnetic
              className="magnetic animate-glow-pulse group inline-flex items-center gap-2 rounded-md bg-[#3b82f6] px-5 py-2.5 text-sm font-medium text-white hover:bg-[#2f74df] hover:shadow-[0_12px_30px_rgba(59,130,246,0.35)]"
            >
              {portfolio.hero.primaryCta.label}
              <span className="transition-transform duration-300 group-hover:translate-x-1.5" aria-hidden="true">→</span>
            </a>
            <a
              href={portfolio.hero.secondaryCta.href}
              data-magnetic
              className="magnetic inline-flex items-center rounded-md border border-[var(--border-subtle)] bg-[var(--bg-card)] px-5 py-2.5 text-sm font-medium text-[var(--text-primary)] hover:border-[#3b82f6]/60 hover:bg-[#3b82f6]/10 hover:text-[var(--accent-blue-soft)]"
            >
              {portfolio.hero.secondaryCta.label}
            </a>
            <a
              href={portfolio.cv.href}
              download={portfolio.cv.downloadName}
              data-magnetic
              className="magnetic inline-flex items-center gap-2 rounded-md border border-[#d6b36a]/40 bg-[#d6b36a]/10 px-5 py-2.5 text-sm font-medium text-[var(--accent-gold-soft)] hover:border-[#d6b36a]/70 hover:bg-[#d6b36a]/20 hover:text-[var(--text-primary)]"
            >
              <span aria-hidden="true">↓</span>
              <span>{portfolio.cv.label}</span>
            </a>
          </div>
        </header>

        {/* Quick facts */}
        <section aria-label="Quick facts" className="reveal spotlight rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] px-5 py-3 backdrop-blur-sm transition-colors duration-500 hover:border-[#d6b36a]/25 sm:px-6" data-tilt style={{ animationDelay: "640ms" }}>
          <dl className="divide-y divide-[var(--border-subtle)]">
            <PropertyRow label={portfolio.quickFacts.locationLabel} value={portfolio.quickFacts.location} delay={680} />
            <PropertyRow label={portfolio.quickFacts.roleLabel} value={portfolio.quickFacts.role} delay={740} />
            <PropertyRow label={portfolio.quickFacts.currentLabel} value={portfolio.quickFacts.current} delay={800} />
            <PropertyRow
              label={portfolio.quickFacts.emailLabel}
              delay={860}
              value={
                <a href={`mailto:${portfolio.quickFacts.email}`} className="text-[#3b82f6] underline decoration-[#3b82f6]/40 underline-offset-4 transition-colors duration-300 hover:text-[var(--accent-blue-soft)]">
                  {portfolio.quickFacts.email}
                </a>
              }
            />
            <PropertyRow
              label={portfolio.quickFacts.linksLabel}
              delay={920}
              value={
                <div className="flex flex-wrap gap-x-4 gap-y-2">
                  {links.map((link) => (
                    <a key={link.label} href={link.href} target="_blank" rel="noopener noreferrer" className="group inline-flex items-center gap-1 text-[#3b82f6] underline decoration-[#3b82f6]/40 underline-offset-4 transition-colors duration-300 hover:text-[var(--accent-blue-soft)]">
                      {link.label}
                      <span className="translate-y-px opacity-0 transition-all duration-300 group-hover:translate-x-0.5 group-hover:opacity-100" aria-hidden="true">↗</span>
                    </a>
                  ))}
                </div>
              }
            />
          </dl>
        </section>

        <Divider />

        {/* About */}
        <section aria-labelledby="about-heading">
          <SectionHeading icon={portfolio.about.sectionIcon} title={portfolio.about.sectionTitle} id="about-heading" />
          <div id="about" className="scroll-mt-24 space-y-4 text-[15px] leading-7 text-[var(--text-muted)]">
            {portfolio.about.paragraphs.map((p, i) => (
              <p key={i} className="reveal transition-colors duration-300 hover:text-[var(--text-primary)]" style={{ animationDelay: `${i * 90}ms` }}>
                {p}
              </p>
            ))}
          </div>
        </section>

        <Divider />

        {/* Projects */}
        <section aria-labelledby="projects-heading">
          <SectionHeading icon={portfolio.projects.sectionIcon} title={portfolio.projects.sectionTitle} id="projects-heading" />
          <p className="reveal mb-6 text-sm text-[var(--text-subtle)]">{portfolio.projects.intro}</p>
          <div id="projects" className="grid scroll-mt-24 gap-5 sm:grid-cols-2">
            {portfolio.projects.items.map((project, index) => (
              <ProjectCard key={project.name} project={project} index={index} />
            ))}
          </div>
        </section>

        <Divider />

        {/* Experience */}
        <section aria-labelledby="experience-heading">
          <SectionHeading icon={portfolio.experience.sectionIcon} title={portfolio.experience.sectionTitle} id="experience-heading" />
          <ul id="experience" className="scroll-mt-24 space-y-6">
            {portfolio.experience.items.map((item, index) => (
              <li
                key={`${item.role}-${item.company}`}
                className="reveal group relative grid gap-2 border-l border-[#d6b36a]/25 pl-6 transition-colors duration-300 hover:border-[#d6b36a]/80 sm:grid-cols-[180px_1fr] sm:gap-6"
                style={{ animationDelay: `${index * 110}ms` }}
              >
                <span className="absolute -left-[5px] top-1.5 h-2.5 w-2.5 rounded-full bg-[#d6b36a] ring-4 ring-[var(--bg-page)] transition-transform duration-300 group-hover:scale-150" aria-hidden="true" />
                <p className="text-sm font-medium text-[#d6b36a]/90">{item.period}</p>
                <div className="transition-transform duration-300 group-hover:translate-x-1">
                  <p className="font-medium text-[var(--text-primary)]">
                    {item.role}
                    <span className="font-normal text-[var(--text-subtle)]"> · {item.company}</span>
                  </p>
                  <p className="mt-1.5 text-sm leading-6 text-[var(--text-muted)] transition-colors duration-300 group-hover:text-[var(--text-secondary)]">{item.note}</p>
                </div>
              </li>
            ))}
          </ul>
        </section>

        <Divider />

        {/* Skills marquee */}
        <section aria-labelledby="skills-heading">
          <SectionHeading icon={portfolio.skills.sectionIcon} title={portfolio.skills.sectionTitle} id="skills-heading" />
          <div className="reveal space-y-3">
            <div className="marquee">
              <div className="marquee-track">
                {[...rowA, ...rowA].map((s, i) => <SkillPill key={`a-${i}`} skill={s} />)}
              </div>
            </div>
            <div className="marquee">
              <div className="marquee-track reverse">
                {[...rowB, ...rowB].map((s, i) => <SkillPill key={`b-${i}`} skill={s} />)}
              </div>
            </div>
          </div>
        </section>

        <Divider />

        {/* Contact */}
        <section aria-labelledby="contact-heading">
          <SectionHeading icon={portfolio.contact.sectionIcon} title={portfolio.contact.sectionTitle} id="contact-heading" />
          <div id="contact" data-tilt className="reveal tilt spotlight relative scroll-mt-24 overflow-hidden rounded-xl border border-[#3b82f6]/30 bg-[var(--bg-surface)] p-6 transition-colors duration-500 hover:border-[#3b82f6]/60">
            <div className="animate-spin-slow pointer-events-none absolute right-4 top-4 h-16 w-16 rounded-full border border-dashed border-[#d6b36a]/25" aria-hidden="true" />
            <div className="animate-float-slow pointer-events-none absolute -right-2 bottom-6 h-10 w-10 rounded-full bg-[#3b82f6]/15" aria-hidden="true" />
            <p className="relative max-w-2xl text-[15px] leading-7 text-[var(--text-muted)]">{portfolio.contact.note}</p>
            <div className="relative mt-5 flex flex-wrap items-center gap-4">
              <a href={`mailto:${portfolio.contact.email}`} data-magnetic className="magnetic animate-glow-pulse inline-flex items-center gap-2 rounded-md bg-[#3b82f6] px-5 py-2.5 text-sm font-medium text-white hover:bg-[#2f74df] hover:shadow-[0_12px_30px_rgba(59,130,246,0.35)]">
                {portfolio.contact.primaryCtaLabel}
              </a>
              <a href={portfolio.contact.secondaryCtaHref} target="_blank" rel="noopener noreferrer" className="group inline-flex items-center gap-2 text-sm font-medium text-[#d6b36a] underline decoration-[#d6b36a]/40 underline-offset-4 transition-colors duration-300 hover:text-[var(--accent-gold-soft)]">
                {portfolio.contact.secondaryCtaLabel}
                <span className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-0.5" aria-hidden="true">↗</span>
              </a>
            </div>
          </div>
        </section>

        <footer className="reveal mt-16 flex flex-col items-start justify-between gap-4 border-t border-[var(--border-subtle)] pt-6 text-sm text-[var(--text-subtle)] sm:flex-row sm:items-center">
          <p>
            <span className="text-[var(--text-secondary)]">{portfolio.name}</span> · {portfolio.footer.year} · {portfolio.footer.builtWith}
          </p>
          <div className="flex items-center gap-4">
            {portfolio.footer.links.map((link) => (
              <a key={link.label} href={link.href} className="transition-all duration-300 hover:-translate-y-0.5 hover:text-[#3b82f6]">
                {link.label}
              </a>
            ))}
          </div>
        </footer>
      </main>
    </div>
  );
}
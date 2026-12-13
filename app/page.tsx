import type { Metadata } from "next";
import Image from "next/image";
import { MotionEffects, TypedRoles } from "./motion-effects";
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

const ROLES = ["Data Analyst", "UI/UX Designer", "Creative Designer", "Aspiring Data Engineer"];

function Divider() {
  return (
    <div className="reveal relative my-12 h-px overflow-hidden bg-white/10">
      <span className="animate-line-slide absolute inset-y-0 left-0 block w-24 bg-gradient-to-r from-transparent via-[#d6b36a] to-transparent" />
    </div>
  );
}

function SectionHeading({ icon, title, id }: { icon: string; title: string; id?: string }) {
  return (
    <h2 id={id} className="reveal mb-6 flex items-center gap-3 text-xl font-semibold tracking-tight text-white">
      <span
        aria-hidden="true"
        className="animate-bob inline-flex h-8 w-8 items-center justify-center rounded-md bg-[#d6b36a]/15 text-base text-[#d6b36a] ring-1 ring-[#d6b36a]/30"
      >
        {icon}
      </span>
      <span>{title}</span>
      <span className="ml-1 hidden h-px flex-1 overflow-hidden bg-white/5 sm:block" aria-hidden="true">
        <span className="animate-line-slide block h-full w-16 bg-[#3b82f6]/40" />
      </span>
    </h2>
  );
}

function PropertyRow({ label, value, delay = 0 }: { label: string; value: React.ReactNode; delay?: number }) {
  return (
    <div
      className="reveal grid grid-cols-[140px_1fr] gap-4 py-3 text-sm transition-colors duration-300 hover:bg-white/[0.03] sm:grid-cols-[170px_1fr]"
      style={{ animationDelay: `${delay}ms` }}
    >
      <dt className="text-white/60">{label}</dt>
      <dd className="text-white/90">{value}</dd>
    </div>
  );
}

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const external = project.link.startsWith("http");
  const cls =
    "reveal tilt spotlight group block rounded-xl border border-white/10 bg-white/[0.04] p-5 backdrop-blur-sm transition-[border-color,background-color,box-shadow] duration-300 hover:border-[#3b82f6]/50 hover:bg-white/[0.07] hover:shadow-[0_18px_40px_rgba(0,0,0,0.3)]";
  const inner = (
    <>
      <div className="relative mb-4 flex h-40 items-center justify-center overflow-hidden rounded-lg border border-white/10 bg-[#0c1524] px-4 text-center text-sm text-white/45 transition-colors duration-500 group-hover:border-[#d6b36a]/30">
        <div className="absolute inset-0 bg-gradient-to-br from-[#3b82f6]/10 via-transparent to-[#d6b36a]/10 opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
        <div className="absolute -left-12 top-0 h-full w-10 skew-x-[-20deg] bg-white/10 opacity-0 transition-all duration-700 group-hover:left-[115%] group-hover:opacity-100" />
        <span className="relative flex items-center gap-2 transition-transform duration-500 group-hover:scale-105">
          <span className="animate-pulse-soft h-1.5 w-1.5 rounded-full bg-[#d6b36a]" aria-hidden="true" />
          {project.imageLabel}
        </span>
      </div>
      <div className="mb-2 flex items-start justify-between gap-3">
        <h3 className="font-medium text-white transition-colors duration-300 group-hover:text-[#7fb0ff]">{project.name}</h3>
        <span className="shrink-0 rounded-full border border-[#d6b36a]/30 bg-[#d6b36a]/10 px-2.5 py-0.5 text-xs font-medium text-[#d6b36a]">
          {project.tag}
        </span>
      </div>
      <p className="text-sm leading-6 text-white/65 transition-colors duration-300 group-hover:text-white/85">{project.description}</p>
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
    <span className="whitespace-nowrap rounded-md border border-white/10 bg-white/[0.04] px-3 py-1.5 text-sm text-white/80 transition-colors duration-300 hover:border-[#d6b36a]/50 hover:bg-[#d6b36a]/10 hover:text-white">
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
  const links = portfolio.quickFacts.links.filter((l) => l.href && l.href !== "#");

  return (
    <div className="relative isolate min-h-screen bg-[#101b2d] text-white">
      <MotionEffects />
      <div id="scroll-progress" className="scroll-progress" aria-hidden="true" />
      <div className="aurora" aria-hidden="true"><span /><span /></div>
      <div className="cursor-glow" aria-hidden="true" />

      {/* Navigation */}
      <nav className="animate-slide-down sticky top-0 z-30 border-b border-white/10 bg-[#101b2d]/80 backdrop-blur-xl">
        <div className="mx-auto flex w-full max-w-[980px] items-center justify-between px-6 py-4 sm:px-10">
          <a href="#top" className="group flex items-center gap-2 text-sm font-semibold tracking-wide text-white transition-colors duration-300 hover:text-[#d6b36a]">
            <span className="animate-pulse-soft h-2 w-2 rounded-full bg-[#d6b36a]" aria-hidden="true" />
            {portfolio.name}
          </a>
          <div className="hidden items-center gap-6 text-sm text-white/75 sm:flex">
            {portfolio.nav.items.map((item, index) => (
              <a key={item.href} href={item.href} data-nav className="nav-link animate-fade-in" style={{ animationDelay: `${120 + index * 70}ms` }}>
                {item.label}
              </a>
            ))}
          </div>
          <a
            href={portfolio.nav.cta.href}
            data-magnetic
            className="magnetic animate-glow-pulse rounded-md bg-[#3b82f6] px-4 py-2 text-sm font-medium text-white hover:bg-[#2f74df]"
          >
            {portfolio.nav.cta.label}
          </a>
        </div>
      </nav>

      {/* Cover photo with parallax */}
      <div id="top" className="relative z-0 h-[50vh] min-h-[240px] w-full overflow-hidden border-b border-white/10 bg-[#16243a]" aria-label="Cover photo">
        <div className="parallax absolute -inset-x-0 -top-10 bottom-0">
          <div className="animate-cover-reveal absolute inset-0">
            <Image src={portfolio.cover.src} alt={portfolio.cover.alt} fill priority className="animate-cover-drift object-cover object-[50%_40%] opacity-40" />
          </div>
        </div>
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-transparent to-[#101b2d]/70" />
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
              <div className="relative h-32 w-32 overflow-hidden rounded-[1.9rem] border-4 border-[#101b2d] bg-[#16243a] sm:h-36 sm:w-36">
                {portfolio.profile.src ? (
                  <Image src={portfolio.profile.src} alt={portfolio.profile.alt} fill className="object-cover transition-transform duration-700 ease-out hover:scale-110" />
                ) : (
                  <span className="flex h-full w-full items-center justify-center text-3xl font-semibold text-white/80">{portfolio.profile.initials}</span>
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
          <p className="reveal mb-3 min-h-[2rem] text-xl font-medium text-[#7fb0ff] sm:text-2xl" style={{ animationDelay: "420ms" }}>
            <TypedRoles roles={ROLES} />
          </p>
          <p className="reveal max-w-2xl text-lg leading-8 text-white/70" style={{ animationDelay: "500ms" }}>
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
              className="magnetic inline-flex items-center rounded-md border border-white/20 bg-white/5 px-5 py-2.5 text-sm font-medium text-white hover:border-[#3b82f6]/60 hover:bg-[#3b82f6]/10 hover:text-[#7fb0ff]"
            >
              {portfolio.hero.secondaryCta.label}
            </a>
          </div>
        </header>

        {/* Quick facts */}
        <section aria-label="Quick facts" className="reveal spotlight rounded-xl border border-white/10 bg-white/[0.04] px-5 py-3 backdrop-blur-sm transition-colors duration-500 hover:border-[#d6b36a]/25 sm:px-6" data-tilt style={{ animationDelay: "640ms" }}>
          <dl className="divide-y divide-white/10">
            <PropertyRow label={portfolio.quickFacts.locationLabel} value={portfolio.quickFacts.location} delay={680} />
            <PropertyRow label={portfolio.quickFacts.roleLabel} value={portfolio.quickFacts.role} delay={740} />
            <PropertyRow label={portfolio.quickFacts.currentLabel} value={portfolio.quickFacts.current} delay={800} />
            <PropertyRow
              label={portfolio.quickFacts.emailLabel}
              delay={860}
              value={
                <a href={`mailto:${portfolio.quickFacts.email}`} className="text-[#3b82f6] underline decoration-[#3b82f6]/40 underline-offset-4 transition-colors duration-300 hover:text-[#7fb0ff]">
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
                    <a key={link.label} href={link.href} target="_blank" rel="noopener noreferrer" className="group inline-flex items-center gap-1 text-[#3b82f6] underline decoration-[#3b82f6]/40 underline-offset-4 transition-colors duration-300 hover:text-[#7fb0ff]">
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
          <div id="about" className="scroll-mt-24 space-y-4 text-[15px] leading-7 text-white/75">
            {portfolio.about.paragraphs.map((p, i) => (
              <p key={i} className="reveal transition-colors duration-300 hover:text-white/95" style={{ animationDelay: `${i * 90}ms` }}>
                {p}
              </p>
            ))}
          </div>
        </section>

        <Divider />

        {/* Projects */}
        <section aria-labelledby="projects-heading">
          <SectionHeading icon={portfolio.projects.sectionIcon} title={portfolio.projects.sectionTitle} id="projects-heading" />
          <p className="reveal mb-6 text-sm text-white/55">{portfolio.projects.intro}</p>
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
                <span className="absolute -left-[5px] top-1.5 h-2.5 w-2.5 rounded-full bg-[#d6b36a] ring-4 ring-[#101b2d] transition-transform duration-300 group-hover:scale-150" aria-hidden="true" />
                <p className="text-sm font-medium text-[#d6b36a]/90">{item.period}</p>
                <div className="transition-transform duration-300 group-hover:translate-x-1">
                  <p className="font-medium text-white">
                    {item.role}
                    <span className="font-normal text-white/55"> · {item.company}</span>
                  </p>
                  <p className="mt-1.5 text-sm leading-6 text-white/65 transition-colors duration-300 group-hover:text-white/85">{item.note}</p>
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
          <div id="contact" data-tilt className="reveal tilt spotlight relative scroll-mt-24 overflow-hidden rounded-xl border border-[#3b82f6]/30 bg-[#16243a]/90 p-6 transition-colors duration-500 hover:border-[#3b82f6]/60">
            <div className="animate-spin-slow pointer-events-none absolute right-4 top-4 h-16 w-16 rounded-full border border-dashed border-[#d6b36a]/25" aria-hidden="true" />
            <div className="animate-float-slow pointer-events-none absolute -right-2 bottom-6 h-10 w-10 rounded-full bg-[#3b82f6]/15" aria-hidden="true" />
            <p className="relative max-w-2xl text-[15px] leading-7 text-white/75">{portfolio.contact.note}</p>
            <div className="relative mt-5 flex flex-wrap items-center gap-4">
              <a href={`mailto:${portfolio.contact.email}`} data-magnetic className="magnetic animate-glow-pulse inline-flex items-center gap-2 rounded-md bg-[#3b82f6] px-5 py-2.5 text-sm font-medium text-white hover:bg-[#2f74df] hover:shadow-[0_12px_30px_rgba(59,130,246,0.35)]">
                {portfolio.contact.primaryCtaLabel}
              </a>
              <a href={portfolio.contact.secondaryCtaHref} target="_blank" rel="noopener noreferrer" className="group inline-flex items-center gap-2 text-sm font-medium text-[#d6b36a] underline decoration-[#d6b36a]/40 underline-offset-4 transition-colors duration-300 hover:text-[#e6c98a]">
                {portfolio.contact.secondaryCtaLabel}
                <span className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-0.5" aria-hidden="true">↗</span>
              </a>
            </div>
          </div>
        </section>

        <footer className="reveal mt-16 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-6 text-sm text-white/45 sm:flex-row sm:items-center">
          <p>
            <span className="text-white/70">{portfolio.name}</span> · {portfolio.footer.year} · {portfolio.footer.builtWith}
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

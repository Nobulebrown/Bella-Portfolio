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

// ============================================================================
// STEP 1: In the `Portfolio` type in page.tsx, make two additions
// ============================================================================
//
//   hero: {
//     primaryCta: { label: string; href: string };
//     secondaryCta: { label: string; href: string };
//     cvCta: { label: string; href: string };          // <-- add
//   };
//   ...
//   stats: { value: string; label: string }[];          // <-- add (e.g. after quickFacts)
//
// ============================================================================
// STEP 2: Replace the whole `const portfolio: Portfolio = { ... };` block with this
// ============================================================================

const portfolio: Portfolio = {
  meta: {
    title: "Glory Bella — Junior Data Analyst, Business Intelligence & UI/UX Designer",
    description:
      "Portfolio of Glory Bella: Junior Data Analyst, BI and UI/UX Designer. SQL, Python and Excel analysis, data quality auditing, dashboards and web design. BSc Data Science student at the University of Uyo.",
  },
  name: "Glory Bella",
  siteUrl: "glorybella.portfolio",
  availability: "BSc Data Science · University of Uyo (Expected 2028)",
  headline:
    "Junior Data Analyst | Business Intelligence | UI/UX Designer — I audit data, verify every result in two tools, and turn findings into clear recommendations and dashboards.",
  nav: {
    items: [
      { label: "About", href: "#about" },
      { label: "Projects", href: "#projects" },
      { label: "Experience", href: "#experience" },
      { label: "Contact", href: "#contact" },
    ],
    cta: { label: "Get in touch", href: "#contact" },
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
    primaryCta: { label: "View projects", href: "#projects" },
    secondaryCta: { label: "Email me", href: "mailto:belglory964@gmail.com" },
    // Put the PDF in /public with exactly this file name
    cvCta: { label: "Download CV", href: "/Bella_Glory_Ugochukwu_CV.pdf" },
  },
  stats: [
    { value: "3", label: "Data analytics projects" },
    { value: "2,319", label: "Records audited" },
    { value: "2", label: "Hidden data errors caught" },
    { value: "4", label: "Web products designed & built" },
  ],
  quickFacts: {
    locationLabel: "📍 Location",
    location: "Uyo, Nigeria · Remote (WAT / UTC+1)",
    roleLabel: "💼 Role",
    role: "Junior Data Analyst · Business Intelligence · UI/UX Designer",
    currentLabel: "🏢 Currently",
    current: "BSc Data Science (Exp. 2028) · Lead Designer (2025)",
    emailLabel: "✉️ Email",
    email: "belglory964@gmail.com",
    linksLabel: "🔗 Links",
    links: [
      { label: "GitHub", href: "https://github.com/officialbellaray" },
      { label: "Dribbble", href: "https://dribbble.com/Fine001wine" },
      { label: "Instagram", href: "https://instagram.com/_officialray_bella" },
      { label: "LinkedIn", href: "#" },
    ],
  },
  about: {
    sectionIcon: "◆",
    sectionTitle: "About",
    paragraphs: [
      "Hi, I'm Glory Bella, a BSc Data Science student at the University of Uyo and an AQskill-trained analyst. I work in SQL, Python and Excel, use AI tools to move faster, and verify every result in two tools before I report it.",
      "I've completed 3 data analytics projects, including 2 audited datasets totaling 2,319 records, and I catch problems others miss: a \"gross income\" column that was just the 5% tax, and 4 impossible vital-sign values. I turn findings into recommendations, like extra Saturday and 7 pm staffing for a 3-branch supermarket.",
      "I'm just as comfortable on the screen as in the data. I pair analysis with UI/UX design and web development experience to build dashboards that are clear and usable.",
    ],
  },
  projects: {
    sectionIcon: "▣",
    sectionTitle: "Projects",
    intro:
      "Data analytics, dashboards and web design work, with the numbers behind each one.",
    items: [
      {
        name: "Supermarket Sales Analysis",
        description:
          "Audited 1,000 invoices across 3 branches with 5 integrity checks and found \"gross income\" was just the 5% tax. Saturdays average 37% more sales than Mondays and 19:00 is the peak hour, so I recommended extra weekend and evening staffing. Dashboard with 5 KPIs and 5 filters.",
        tag: "SQL · Python · Excel",
        link: "https://github.com/officialbellaray/supermarket-sales-analysis",
        imageLabel: "1,000 invoices · 3 branches · 6 product lines",
        ctaLabel: "View on GitHub",
      },
      {
        name: "Cardiac Patient Dataset Analysis",
        description:
          "Audited 1,319 patient records and caught 4 implausible values the earlier cleaning missed. Positive rate climbs from 38.8% under 40 to 77.1% at 70+. A two-marker rule flagged 805 of 810 positives (99.4%). Built 11 Pivot Tables and 11 charts.",
        tag: "SQL · Python · Excel",
        link: "https://github.com/officialbellaray/cardiac-patient-analysis",
        imageLabel: "1,319 records · 9 variables",
        ctaLabel: "View on GitHub",
      },
      {
        name: "Excel Live Dashboard",
        description:
          "Browser-based sales and expenses tracker that turns an uploaded Excel or CSV file into 4 live KPIs and 3 charts, with search, region filtering and CSV export. Fixed a time-zone bug that moved Nigerian-time dates back one day.",
        tag: "HTML · JS · Chart.js",
        link: "https://github.com/officialbellaray/sales-expenses-dashboard",
        imageLabel: "4 KPIs · 3 charts · 3 ways to enter data",
        ctaLabel: "View on GitHub",
      },
      {
        name: "Strength of a Woman",
        description: "UI & UX design with front end architecture and build.",
        tag: "Completed",
        link: "https://sowcommunity.com/",
        imageLabel: "Strength of a Woman",
        ctaLabel: "View project",
      },
      {
        name: "Juuldaam Engineering Website",
        description:
          "Company website presenting 5 service areas and a 9-course catalog in 3 categories, with an enrolment page and contact details. Designed as Lead Designer.",
        tag: "Lead Designer",
        link: "https://juuldaam-website.vercel.app",
        imageLabel: "Juuldaam Engineering & HSE Systems Ltd",
        ctaLabel: "Visit site",
      },
      {
        name: "Web Products & UI/UX Work",
        description:
          "Designed and built Shoptacle (online clothing store), Buff Couture (fashion brand), Steel-On (bike website) and a School Portal/LMS serving 3 roles: student, teacher and admin.",
        tag: "Design & development",
        link: "https://dribbble.com/Fine001wine",
        imageLabel: "Shoptacle · Buff Couture · Steel-On · School Portal",
        ctaLabel: "View designs",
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
        note: "Led design on digital and business projects, turning stakeholder requirements into user-friendly web interfaces and visual materials.",
      },
      {
        role: "Design & Development Projects",
        company: "Shoptacle · Buff Couture · Steel-On · School Portal/LMS",
        period: "2025",
        note: "Designed and built 4 web products, including a School Portal/LMS serving student, teacher and admin roles.",
      },
      {
        role: "Freelance & Independent Creative Work",
        company: "Creative & Visual Design",
        period: "Ongoing",
        note: "Photo editing, portrait enhancement, graphic design, event and birthday flyer concepts, and motion-graphics exploration.",
      },
      {
        role: "Data Analysis & UI/UX Design Training",
        company: "AQskill & UI/UX Training",
        period: "Completed",
        note: "Hands-on training in data cleaning, Excel analysis, visualization and analytical reporting on real-world datasets. Graduated as top-performing student in UI/UX Design training.",
      },
      {
        role: "BSc Data Science",
        company: "University of Uyo",
        period: "In progress",
        note: "Coursework: Statistics, Programming, Database Concepts and Data Analysis.",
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
      "SQL (CTEs, Window Functions)",
      "Python (pandas, matplotlib)",
      "Microsoft Excel (Pivot Tables)",
      "Git & GitHub",
      "Chart.js",
      "Figma",
      "UI/UX Design",
      "HTML, CSS & JavaScript",
      "Web Development",
      "Motion Graphics",
      "Photo Editing & Graphic Design",
      "AI-Assisted Workflow",
      "Cross-Checking Results in Two Tools",
      "Client Communication",
    ],
  },
  contact: {
    sectionIcon: "✉",
    sectionTitle: "Get in touch",
    note: "Looking for a junior analyst who audits the data, backs every number with a second check, and can also design the dashboard? Reach out for data analysis, BI or UI/UX collaborations and opportunities.",
    email: "belglory964@gmail.com",
    primaryCtaLabel: "Say hello →",
    secondaryCtaLabel: "Or view GitHub",
    secondaryCtaHref: "https://github.com/officialbellaray",
  },
  footer: {
    year: "2026",
    builtWith: "Built with Next.js",
    links: [
      { label: "GitHub", href: "https://github.com/officialbellaray" },
      { label: "Dribbble", href: "https://dribbble.com/Fine001wine" },
      { label: "Instagram", href: "https://instagram.com/_officialray_bella" },
      { label: "Email", href: "mailto:belglory964@gmail.com" },
    ],
  },
};

// ============================================================================
// STEP 3: Update the roles that the typewriter cycles through
// ============================================================================

const ROLES = ["Junior Data Analyst", "Business Intelligence Analyst", "UI/UX Designer", "Web Developer"];

// ============================================================================
// STEP 4: Add the "Download CV" button in the hero.
// Paste it right after the "Email me" <a> inside the hero buttons <div>.
// ============================================================================

/*
<a
  href={portfolio.hero.cvCta.href}
  download
  data-magnetic
  className="magnetic inline-flex items-center gap-2 rounded-md border border-[#d6b36a]/40 bg-[#d6b36a]/10 px-5 py-2.5 text-sm font-medium text-[#d6b36a] hover:bg-[#d6b36a]/20"
>
  {portfolio.hero.cvCta.label}
  <span aria-hidden="true">↓</span>
</a>
*/

// ============================================================================
// STEP 5: Add the stats strip. Paste it right after the closing </section>
// of "Quick facts" and before the first <Divider />.
// ============================================================================

/*
<div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-4">
  {portfolio.stats.map((stat, i) => (
    <div
      key={stat.label}
      data-tilt
      className="reveal tilt spotlight rounded-xl border border-white/10 bg-white/[0.04] p-4 text-center backdrop-blur-sm transition-colors duration-300 hover:border-[#d6b36a]/30"
      style={{ animationDelay: `${700 + i * 80}ms` }}
    >
      <p className="gradient-text text-3xl font-bold">{stat.value}</p>
      <p className="mt-1 text-xs text-white/60">{stat.label}</p>
    </div>
  ))}
</div>
*/


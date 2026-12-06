import { Icons } from "@/components/icons";
import { brandIcon, imageIcon } from "@/components/brand-icon";
import { Java } from "@/components/ui/svgs/java";
import { Database, FolderGit2, HomeIcon } from "lucide-react";
import type { ComponentType, SVGProps } from "react";
import {
  siConvex,
  siCplusplus,
  siDocker,
  siElectron,
  siExpress,
  siFastapi,
  siFlask,
  siGit,
  siGo,
  siGithubactions,
  siGooglecloud,
  siJavascript,
  siJest,
  siKubernetes,
  siLinear,
  siMongodb,
  siNextdotjs,
  siNodedotjs,
  siPostgresql,
  siPrisma,
  siPython,
  siRadixui,
  siReact,
  siRedis,
  siShadcnui,
  siTailwindcss,
  siTypescript,
  siVercel,
} from "simple-icons";

type Skill = { name: string; icon?: ComponentType<SVGProps<SVGSVGElement>> };

export const DATA = {
  name: "Atay Moya",
  initials: "AM",
  url: "https://atay-portfolio.vercel.app", // TODO: replace with real domain
  location: "San Jose, CA",
  locationLink: "https://www.google.com/maps/place/San+Jose,+CA",
  description:
    "CS student at SJSU and Software Engineer Intern at Booko (YC W26).",
  summary:
    "I'm a Computer Science student at [San Jose State University](/#education) and a Software Engineer Intern at [Booko (YC W26)](https://www.bookoapp.com), where I build booking-platform integrations and data pipelines for dynamic pricing. Before that I co-founded [DroppingCalc](https://www.droppingcalc.com), a gaming utility platform that grew to 65,000+ users. On the side I build things I want to use myself, like a [Twitch multi-stream app](https://viewington.com) and a [live poker platform](https://buyin.tech) for my friends' home games.",
  avatarUrl: "/me.jpg",
  skills: [
    // Languages
    { name: "TypeScript", icon: brandIcon(siTypescript) },
    { name: "JavaScript", icon: brandIcon(siJavascript) },
    { name: "Python", icon: brandIcon(siPython) },
    { name: "C/C++", icon: brandIcon(siCplusplus) },
    { name: "Java", icon: Java },
    { name: "Go", icon: brandIcon(siGo) },
    { name: "SQL", icon: Database },
    // Frontend
    { name: "React", icon: brandIcon(siReact) },
    { name: "Next.js", icon: brandIcon(siNextdotjs) },
    { name: "Electron", icon: brandIcon(siElectron) },
    { name: "Tailwind CSS", icon: brandIcon(siTailwindcss) },
    { name: "shadcn/ui", icon: brandIcon(siShadcnui) },
    { name: "Radix UI", icon: brandIcon(siRadixui) },
    // Backend & data
    { name: "Node.js", icon: brandIcon(siNodedotjs) },
    { name: "Express", icon: brandIcon(siExpress) },
    { name: "FastAPI", icon: brandIcon(siFastapi) },
    { name: "Flask", icon: brandIcon(siFlask) },
    { name: "PostgreSQL", icon: brandIcon(siPostgresql) },
    { name: "Prisma", icon: brandIcon(siPrisma) },
    { name: "MongoDB", icon: brandIcon(siMongodb) },
    { name: "Redis", icon: brandIcon(siRedis) },
    { name: "Convex", icon: brandIcon(siConvex) },
    // Infra & tools
    { name: "GCP", icon: brandIcon(siGooglecloud) },
    { name: "AWS", icon: imageIcon("/skills/aws.svg", "AWS", true) },
    { name: "Docker", icon: brandIcon(siDocker) },
    { name: "Kubernetes", icon: brandIcon(siKubernetes) },
    { name: "Vercel", icon: brandIcon(siVercel) },
    { name: "Git", icon: brandIcon(siGit) },
    { name: "GitHub Actions", icon: brandIcon(siGithubactions) },
    { name: "Jest", icon: brandIcon(siJest) },
    { name: "Playwright", icon: imageIcon("/skills/playwright.svg", "Playwright") },
    { name: "Linear", icon: brandIcon(siLinear) },
  ] as Skill[],
  navbar: [
    { href: "/", icon: HomeIcon, label: "Home" },
    { href: "/#projects", icon: FolderGit2, label: "Projects" },
  ],
  contact: {
    email: "ataymoya1@gmail.com",
    social: {
      GitHub: {
        name: "GitHub",
        url: "https://github.com/ataymo1",
        icon: Icons.github,
        navbar: true,
      },
      LinkedIn: {
        name: "LinkedIn",
        url: "https://www.linkedin.com/in/ataymoya",
        icon: Icons.linkedin,
        navbar: true,
      },
      X: {
        name: "X",
        url: "https://x.com/ataymooo",
        icon: Icons.x,
        navbar: true,
      },
      Email: {
        name: "Email",
        url: "mailto:ataymoya1@gmail.com",
        icon: Icons.email,
        navbar: true,
      },
    },
  },

  work: [
    {
      company: "Booko (YC W26)",
      href: "https://www.bookoapp.com",
      badges: [],
      location: "San Francisco, CA",
      title: "Software Engineer Intern",
      logoUrl: "/logos/booko.png",
      start: "Aug 2026",
      end: "Present",
      description: [
        "Engineered a data ingestion pipeline with immutable booking-time state stamping to capture price regimes, experiment assignments, and demand predictions across webhook flows for downstream causal modeling.",
        "Cut price-write round trips from 10–30s to 420ms and dropped a per-call vendor fee by replacing a browser-automation rail with a direct HTTP client pacing 22 venues on a Postgres-leased rate budget.",
        "Built a booking-platform reward pipeline (webhook drain, attribution, gift-card minting) that guarantees single-use redemption under concurrent workers via Serializable transactions and atomic claims.",
        "Surfaced silent integration failures within 30 min via a rail watchdog that freezes writes on hard failure and deduplicates alarms, covered by 55+ Jest and Playwright race and retry suites.",
      ],
    },
    {
      company: "DroppingCalc LLC",
      href: "https://www.droppingcalc.com",
      badges: [],
      location: "Cupertino, CA",
      title: "Founding Engineer",
      logoUrl: "/logos/droppingcalc.png",
      start: "Sept 2022",
      end: "July 2026",
      description: [
        "Built a full-stack gaming utility platform using Next.js, MongoDB, and AWS S3 serving 65,000+ users.",
        "Used by top Fortnite pros including Peterbot, Bugha, Clix, and MrSavage; players using DroppingCalc have earned $25M+ in tournament winnings.",
        "Grew the community to 8,000+ followers on X and shipped 200+ community-requested drop maps.",
        "Developed a 3D terrain pathfinding algorithm using memoized heuristics, cache blocking, and efficient path re-vectorization to optimize CPU utilization, reducing build times by 3x.",
        "Designed a steganographic watermark system using hex colors, reducing unauthorized distribution by 90%.",
      ],
    },
    {
      company: "UL Solutions",
      href: "https://www.ul.com",
      badges: [],
      location: "Fremont, CA",
      title: "Automation Engineer Intern",
      logoUrl: "/logos/ul.svg",
      start: "May 2026",
      end: "July 2026",
      description: [
        "Developed Python scripts to streamline RF radiated emission testing across BT, BLE, and U-NII protocols.",
        "Automated low-level device control via serial terminal interfaces (nanocom) to streamline target configuration.",
        "Converted manual test suites into automated end-to-end pipelines, driving a 2x increase in testing throughput.",
      ],
    },
    {
      company: "Software & Computer Engineering Society (SCE)",
      href: "https://sce.sjsu.edu",
      badges: [],
      location: "San Jose, CA",
      title: "Software Engineer Intern",
      logoUrl: "/logos/sjsu.svg",
      start: "Jun 2024",
      end: "May 2026",
      description: [
        "Built automated ETL pipelines using Node.js, Cheerio, and Python for 1,000+ daily unstructured data points.",
        "Deployed serverless microservices with Vercel Functions for a campus portal supporting 30,000+ active students.",
      ],
    },
    {
      company: "Peer Connections",
      href: "https://www.sjsu.edu/peerconnections/",
      badges: [],
      location: "San Jose, CA",
      title: "Computer Science Tutor",
      logoUrl: "/logos/sjsu.svg",
      start: "Aug 2025",
      end: "May 2026",
      description: [
        "Facilitated advanced Data Structures, Operating Systems, and Database classes for 250+ students.",
        "Worked with professors to teach algorithm workshops, achieving an \"Advanced Tutor\" CRLA certification.",
      ],
    },
  ],
  education: [
    {
      school: "San Jose State University",
      href: "https://www.sjsu.edu",
      degree: "B.S. in Computer Science",
      logoUrl: "/logos/sjsu.svg",
      start: "",
      end: "Expected May 2028",
    },
  ],
  projects: [
    {
      title: "DroppingCalc",
      href: "https://www.droppingcalc.com",
      dates: "Sept 2022 - July 2026",
      active: true,
      description:
        "Fortnite dropping calculator with **65,000+ users**, used by pros like Peterbot, Bugha, and Clix. Players using it have earned **$25M+ in tournament winnings**. It computes the optimal jump and glide path to any landing spot, with squad rooms and a desktop companion that imports the bus route from the game.",
      technologies: [
        "Next.js",
        "TypeScript",
        "MongoDB",
        "Redis",
        "PartyKit",
        "Stripe",
        "Electron",
      ],
      links: [
        {
          type: "Website",
          href: "https://www.droppingcalc.com",
          icon: <Icons.globe className="size-3" />,
        },
      ],
      image: "/projects/droppingcalc.png",
      video: "",
    },
    {
      title: "Viewington",
      href: "https://viewington.com",
      dates: "2026 - Present",
      active: true,
      description:
        "Twitch multi-stream web and desktop app with **3,500+ monthly active users**. Responsive multi-stream layouts, shareable channel playlists, cross-tab state sync with undo/redo, and a hardened Electron client with isolated stream contexts and auto-updates.",
      technologies: [
        "Next.js",
        "TypeScript",
        "Electron",
        "GraphQL",
        "Tailwind CSS",
        "Cloudflare R2",
      ],
      links: [
        {
          type: "Website",
          href: "https://viewington.com",
          icon: <Icons.globe className="size-3" />,
        },
      ],
      image: "/projects/viewington.png",
      video: "",
    },
    {
      title: "BuyIn",
      href: "https://buyin.tech",
      dates: "Jan 2026 - Present",
      active: true,
      description:
        "Multiplayer poker platform with synchronized game state, reconnection handling, time banks, and player ledgers. Each table runs on its own Cloudflare Durable Object, and results settle straight into the group's ledger.",
      technologies: [
        "Next.js",
        "TypeScript",
        "Convex",
        "Cloudflare Workers",
        "WebSockets",
        "Playwright",
      ],
      links: [
        {
          type: "Website",
          href: "https://buyin.tech",
          icon: <Icons.globe className="size-3" />,
        },
        {
          type: "Source",
          href: "https://github.com/ataymo1/BuyIn",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "/projects/buyin.png",
      video: "",
    },
  ],
} as const;

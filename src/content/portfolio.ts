// All résumé-based content for the site lives in this file.
// Edit metrics, case studies, dates, and links here; the components only render it.

export type Metric = {
  value: string;
  label: string;
};

export type ResultGroup = {
  source: string;
  metrics: Metric[];
};

export type CaseStudy = {
  id: string;
  eyebrow: string;
  title: string;
  headline: Metric;
  supporting: Metric[];
  problem: string;
  actions: string[];
  results: ResultGroup[];
  note?: string;
};

export type Role = {
  title: string;
  company: string;
  location: string;
  start: string;
  end: string;
  /** Machine-readable dates for <time> elements (YYYY-MM). Use "" for Present. */
  startISO: string;
  endISO: string;
  summary: string;
  highlights: string[];
};

export type SkillGroup = {
  name: string;
  /** Main skills; `strong` ones are shown in bold. */
  primary: { label: string; strong?: boolean }[];
  /** Supporting skills shown as quieter text. */
  secondary: string[];
};

export type Education = {
  degree: string;
  school: string;
  location: string;
  dates: string;
  detail?: string;
};

export const site = {
  // Used for absolute social-preview URLs. Vercel sets these automatically.
  url: process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : process.env.VERCEL_URL
      ? `https://${process.env.VERCEL_URL}`
      : "http://localhost:3000",
  title: "Gaurav More | Manufacturing Operations",
  description:
    "Gaurav More plans production, manages materials, and improves capacity across eight work centers for a diamond and CBN superabrasives manufacturer in Michigan.",
};

export const profile = {
  displayName: "Gaurav More",
  legalName: "Gaurav Umakant More",
  tagline: "Mechanical Engineer · Manufacturing Operations",
  intro:
    "I plan production, manage materials, and improve capacity for diamond and CBN superabrasives manufacturing. My work spans eight work centers, from cutting and slicing to shipping.",
  location: "Detroit, MI",
  email: "gauravmore97@gmail.com",
  /**
   * Résumé PDF served from /public. The in-page viewer and its Download PDF button both use this URL.
   * Set to null to hide the résumé card.
   */
  resumeUrl: "/resume/Gaurav_More_Resume.pdf" as string | null,
  /**
   * LinkedIn profile URL, e.g. "https://www.linkedin.com/in/your-handle/".
   * Leave as null to hide the LinkedIn icon in the header.
   */
  linkedinUrl: "https://www.linkedin.com/in/more-gaurav08/" as string | null,
};

export const nav = [
  { label: "About", href: "#about" },
  { label: "Work Experience", href: "#experience" },
  { label: "Projects", href: "#work" },
  { label: "Achievements", href: "#achievements" },
  { label: "Skills", href: "#skills" },
  { label: "Contact", href: "#contact" },
];

export const farewell = {
  heading: "See you around.",
  // Transparent cutout made by scripts/cutout-portrait.mjs from the supplied illustration.
  portrait: {
    src: "/portrait/gaurav-portrait.webp",
    width: 900,
    height: 1046,
    alt: "Black-and-white cartoon portrait of Gaurav More smiling, wearing sunglasses and a T-shirt",
  },
};

export const footer = {
  name: "Gaurav More",
  title: "Operations Manager",
  copyright: "2026, all rights reserved.",
};

export const headlineResults: (Metric & { context: string })[] = [
  {
    value: "45%",
    label: "fewer SKUs",
    context: "SKU rationalization by department and lead time",
  },
  {
    value: "37%",
    label: "fewer priority-order delays",
    context: "ABC-classified, just-in-time replenishment model",
  },
  {
    value: "20%",
    label: "more cutting capacity",
    context: "Idle cutting machine returned to service",
  },
];

export const caseStudies: CaseStudy[] = [
  {
    id: "inventory",
    eyebrow: "Materials management",
    title: "Inventory that matched production needs",
    headline: { value: "37%", label: "fewer priority-order delays" },
    supporting: [
      { value: "45%", label: "fewer SKUs" },
      { value: "12%", label: "lower monthly inventory cost (about $20,000)" },
      { value: "25%", label: "less storage space" },
    ],
    problem:
      "Priority orders were being delayed and production was slowing down while waiting on material. At the same time, a long SKU list was adding to monthly inventory cost and taking up storage space.",
    actions: [
      "Classified materials with ABC analysis so replenishment effort followed value and usage.",
      "Built a just-in-time replenishment model with value-weighted forecast multipliers.",
      "Set safety stock, reorder points, and lead-time buffers for diamond, CBN, and bond materials through S&OP.",
      "Rationalized SKUs by department and lead time.",
    ],
    results: [
      {
        source: "Replenishment model",
        metrics: [
          { value: "37%", label: "fewer priority-order delays" },
          { value: "25%", label: "fewer production slowdowns" },
        ],
      },
      {
        source: "SKU rationalization",
        metrics: [
          { value: "45%", label: "fewer SKUs" },
          { value: "12%", label: "lower monthly inventory cost (about $20,000)" },
          { value: "25%", label: "less storage space" },
        ],
      },
    ],
  },
  {
    id: "capacity",
    eyebrow: "Capacity",
    title: "More capacity from existing equipment",
    headline: { value: "20%", label: "more cutting capacity" },
    supporting: [
      { value: "10–12%", label: "more firing capacity" },
      { value: "30%", label: "less wheel regrinding" },
    ],
    problem:
      "A surface grinder shared between jobs had become a bottleneck, and an idle furnace and cutting machine were adding nothing to output.",
    actions: [
      "Dedicated a second surface grinder to relieve the shared bottleneck.",
      "Returned the idle furnace and cutting machine to service.",
    ],
    results: [
      {
        source: "Dedicated second grinder",
        metrics: [{ value: "30%", label: "less wheel regrinding" }],
      },
      {
        source: "Furnace and cutting machine back in service",
        metrics: [
          { value: "10–12%", label: "more firing capacity" },
          { value: "20%", label: "more cutting capacity" },
        ],
      },
    ],
  },
  {
    id: "orders",
    eyebrow: "Order processing",
    title: "Faster order processing",
    headline: { value: "50%", label: "less order-processing time" },
    supporting: [
      { value: "18%", label: "less on-shelf stock (about $12,000 monthly)" },
    ],
    problem:
      "Order processing took too long, and more stock than needed was sitting on the shelf.",
    actions: [
      "Streamlined ERP order entry.",
      "Segmented high-dollar products for separate handling.",
      "Batched orders.",
    ],
    results: [
      {
        source: "Streamlined order processing",
        metrics: [
          { value: "50%", label: "less processing time" },
          { value: "18%", label: "less on-shelf stock (about $12,000 monthly)" },
        ],
      },
    ],
    note: "Separate improvement: a web-based receiving application gave the team remote visibility into inbound materials.",
  },
];

export const experience: Role[] = [
  {
    title: "Mechanical Engineer",
    company: "SuperAbrasives",
    location: "Wixom, MI",
    start: "Oct 2022",
    end: "Present",
    startISO: "2022-10",
    endISO: "",
    summary:
      "Runs core manufacturing operations for a diamond and CBN superabrasives manufacturer.",
    highlights: [
      "Finite-capacity scheduling across eight work centers, from cutting and slicing to shipping, in JobBoss ERP. Work orders are sequenced by routing, load, and lead time.",
      "S&OP that aligns demand forecasts with capacity and purchasing, including safety stock, reorder points, and lead-time buffers.",
      "Materials planning for high-value diamond and CBN grit, with lot-level traceability, weigh-and-issue against work orders, and carat-weight reconciliation.",
      "Supplier qualification for alternate abrasive and bond materials, with negotiated pricing, tolerances, and terms for about 50% savings versus premium providers.",
      "Continuous improvement through Lean and Six Sigma (VSM, 5S, Kaizen, DMAIC), root cause analysis, and SPC in WinSPC.",
    ],
  },
  {
    title: "Graduate Engineer Trainee",
    company: "Chandrasheel Casting Pvt Ltd",
    location: "Aurangabad, India",
    start: "Aug 2019",
    end: "Apr 2020",
    startISO: "2019-08",
    endISO: "2020-04",
    summary: "Foundry production of ingots and automotive castings.",
    highlights: [
      "Scheduled melt cycles for two oil-fired furnaces against sales orders.",
      "Organized raw-material and finished-goods handling on FIFO to minimize WIP.",
      "Segregated scrap, reducing re-melting by 7%.",
    ],
  },
  {
    title: "Design Engineer",
    company: "Proceca Automation Pvt Ltd",
    location: "Pune, India",
    start: "Apr 2018",
    end: "Jun 2018",
    startISO: "2018-04",
    endISO: "2018-06",
    summary: "Design for process equipment, including pharmaceutical vessels.",
    highlights: [
      "Drafted 2D/3D models and BOMs in AutoCAD and CATIA V5.",
      "Applied design for manufacturing and process improvements with a Tier 2 supplier, reducing lead time by 53 hours and project cost by 1.3%.",
    ],
  },
];

export const skillGroups: SkillGroup[] = [
  {
    name: "Production Planning",
    primary: [
      { label: "Finite-capacity scheduling", strong: true },
      { label: "S&OP", strong: true },
      { label: "MRP", strong: true },
      { label: "Bottleneck analysis" },
    ],
    secondary: ["Discrete-event simulation", "Facility layout"],
  },
  {
    name: "Materials & Sourcing",
    primary: [
      { label: "Inventory management", strong: true },
      { label: "SKU rationalization" },
      { label: "Just-in-time (JIT) replenishment" },
      { label: "Strategic sourcing", strong: true },
    ],
    secondary: [
      "ABC classification",
      "Safety stock & reorder points",
      "FIFO & lot traceability",
      "BOM",
      "Supplier qualification",
      "Diamond / CBN abrasives",
      "Vitrified, resin & metal bonds",
    ],
  },
  {
    name: "Quality & Improvement",
    primary: [
      { label: "Lean Six Sigma", strong: true },
      { label: "APQP / PPAP", strong: true },
      { label: "SPC", strong: true },
      { label: "Root cause analysis" },
    ],
    secondary: ["5S", "Kaizen", "VSM", "DMAIC", "DFMEA / PFMEA", "X-bar R, Cp/Cpk"],
  },
  {
    name: "Systems & Tools",
    primary: [
      { label: "JobBoss ERP", strong: true },
      { label: "WinSPC" },
      { label: "UniPoint QMS" },
      { label: "MS Excel & Teams" },
      { label: "CAD: CATIA V5, CREO, SolidWorks, AutoCAD" },
    ],
    secondary: ["GD&T"],
  },
];

export const education: Education[] = [
  {
    degree: "MS, Mechanical Engineering",
    school: "Lawrence Technological University",
    location: "Southfield, MI",
    dates: "2021–2023",
    detail: "GPA 3.4",
  },
  {
    degree: "BTech, Mechanical Engineering",
    school: "Symbiosis International University",
    location: "India",
    dates: "2016–2019",
  },
  {
    degree: "Diploma, Mechanical Engineering",
    school: "Maharashtra State Board of Technical Education",
    location: "India",
    dates: "2013–2016",
  },
];

export const contact = {
  heading: "Let’s talk manufacturing operations",
  linkedinLabel: "Gaurav More on LinkedIn",
  body: "I’m interested in production planning, materials management, and continuous improvement roles. Email is the best way to reach me.",
};

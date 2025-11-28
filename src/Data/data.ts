export type ProjectStatus = "Planned" | "In Progress" | "Completed";

export interface Project {
  id: number | string;
  name: string;
  region: string;
  hectares: number;
  status: ProjectStatus;
  description?: string;
}

export interface StatCard {
  id: string;
  title: string;
  value: string;
  note?: string;
}

/* NAVIGATION LINKS*/
export const NAV_LINKS = [
  { label: "Home", path: "/" },
  { label: "Explore", path: "/explore" },
  { label: "Projects", path: "/projects" },
  { label: "Reports", path: "/report" },
  { label: "About", path: "/about" },
] as const;

/* HERO CONTENT */
export const HERO = {
  prelabel: "Kenya Forest Cover Dashboard",
  title:
    "Monitor forest change in Kenya using satellite data.",
  subtitle:
    "ForestWatch turns Google Earth Engine analysis into clear, public insights—showing forest cover, loss and restoration projects across key landscapes.",
  ctaPrimary: "Explore live map",
  ctaSecondary: "View projects",
};

/* KEY STATS */
export const KEY_STATS: StatCard[] = [
  {
    id: "national-cover",
    title: "National forest cover*",
    value: "8.3%",
    note: "Live GEE statistics.",
  },
  {
    id: "change-last-year",
    title: "Forest change (last year)",
    value: "−12,000 ha / +9,000 ha",
    note: "Trends from annual forest cover maps derived from satellite imagery.",
  },
  {
    id: "priority-landscapes",
    title: "Priority landscapes",
    value: "Mau, Abardere, Kakamega & more",
  },
  {
    id: "intended-users",
    title: "Intended users",
    value: "Government, NGOs, researchers, communities",
  },
];

/* FEATURED PROJECTS */
export const FEATURED_PROJECTS: Project[] = [
  {
    id: 1,
    name: "Riparian Restoration – Nyeri",
    region: "Nyeri County",
    hectares: 150,
    status: "In Progress",
    description:
      "Riparian buffer restauration to reduce erosion and improve riverine habitat.",
  },
  {
    id: 2,
    name: "Mau Forest Rehabilitation – Phase 1",
    region: "Mau Complex",
    hectares: 500,
    status: "Planned",
    description: "Initial reforestation steps focusing on native species and firebreaks.",
  },
  {
    id: 3,
    name: "Community Woodlots Initiative",
    region: "Western Kenya",
    hectares: 80,
    status: "Completed",
    description: "Community-led woodlots to reduce pressure on natural forest.",
  },
];


export const HOW_IT_WORKS = {
  intro:
    "ForestWatch is designed to use Google Earth Engine to generate consistent, national-scale forest cover maps. These outputs are exported to a Google Cloud Storage bucket and then visualised through this web dashboard.",
  steps: [
    {
      id: "ingest",
      title: "1. Ingest",
      text:
        "Satellite imagery (e.g. Landsat, Sentinel) and forest extent datasets are combined inside Google Earth Engine.",
    },
    {
      id: "analyse",
      title: "2. Analyse",
      text:
        "Scripts compute forest cover, loss and gain statistics for each region and year.",
    },
    {
      id: "share",
      title: "3. Share",
      text:
        "Maps and summary tables are exported to Cloud Storage, then surfaced here as tiles, charts and downloadable reports.",
    },
  ],
};

export type FeaturedProjectStatus = "Completed" | "In Progress" | "Planned";

export type FeaturedProject = {
  id: string;
  name: string;
  county: string;
  region: string;
  hectares: number;
  status: FeaturedProjectStatus;
  description?: string;
  // restoredHa can stay here – it's a project target, not from Sentinel
  restoredHa?: number;
};

export const FEATURED_PROJECTS: FeaturedProject[] = [
  {
    id: "nyeri-riparian",
    name: "Riparian Restoration – Nyeri",
    county: "Nyeri",
    region: "Central Kenya",
    hectares: 150,
    status: "In Progress",
    restoredHa: 80,
    description:
      "Riparian buffer restoration to reduce erosion, stabilise riverbanks and improve water quality."
  },
  {
    id: "aberdare project",
    name: "Riparian Restoration – Nyeri",
    county: "Nyeri",
    region: "Central Kenya",
    hectares: 150,
    status: "In Progress",
    restoredHa: 80,
    description:
      "Riparian buffer restoration to reduce erosion, stabilise riverbanks and improve water quality."
  },
];

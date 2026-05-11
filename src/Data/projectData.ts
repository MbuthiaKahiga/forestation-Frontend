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

//project static data

export type Priority = "High" | "Medium" | "Targeted";

export type RegionalProject = {
  title: string;
  description: string;
  actions: string[];
  indicators: string[];
};

export type RegionalPlan = {
  id: string;
  region: string;
  subtitle: string;
  priority: Priority;
  mainFocus: string;
  summary: string;
  counties: string[];
  projects: RegionalProject[];
  measures: string[];
};

export const regionalPlans: RegionalPlan[] = [
  {
    id: "central",
    region: "Central Kenya",
    subtitle: "Water towers, riparian zones, and farm forestry",
    priority: "High",
    mainFocus: "Protect Aberdare and Mt. Kenya catchments",
    summary:
      "Central Kenya should focus on protecting river systems, restoring degraded catchments, and supporting farmers to adopt agroforestry so that pressure on natural forests is reduced.",
    counties: ["Nyeri", "Murang’a", "Kiambu", "Kirinyaga", "Nyandarua"],
    projects: [
      {
        title: "Riparian buffer restoration",
        description:
          "Restore degraded riverbanks using indigenous trees, bamboo strips, and grass buffers to reduce erosion and protect water quality.",
        actions: [
          "Map degraded river sections.",
          "Plant indigenous trees along riverbanks.",
          "Create community river protection groups.",
        ],
        indicators: [
          "Kilometres of riverbank restored",
          "Seedling survival rate",
          "Reduction in visible erosion",
        ],
      },
      {
        title: "Farm boundary agroforestry",
        description:
          "Encourage farmers to plant trees along farm boundaries and unused farm edges to provide wood, fruit, shade, and soil protection.",
        actions: [
          "Distribute fruit, fodder, and indigenous seedlings.",
          "Train farmers on tree spacing and pruning.",
          "Link farmers with local tree nurseries.",
        ],
        indicators: [
          "Number of farms adopting agroforestry",
          "Trees planted per household",
          "Increase in household wood supply",
        ],
      },
    ],
    measures: [
      "Promote fuel-efficient cooking to reduce firewood demand.",
      "Strengthen community forest associations.",
      "Support school-based tree nurseries.",
      "Use satellite alerts to detect new clearing near catchments.",
    ],
  },
  {
    id: "coast",
    region: "Coast Kenya",
    subtitle: "Mangroves, Kaya forests, and coastal buffers",
    priority: "High",
    mainFocus: "Restore mangroves and protect sacred forest patches",
    summary:
      "The Coast region needs strong mangrove restoration, protection of Kaya forests, and alternative livelihood programs to reduce charcoal burning and illegal cutting.",
    counties: ["Mombasa", "Kilifi", "Kwale", "Tana River", "Lamu", "Taita Taveta"],
    projects: [
      {
        title: "Community mangrove restoration",
        description:
          "Restore degraded mangrove areas to protect the coastline, support fisheries, and improve coastal carbon storage.",
        actions: [
          "Identify degraded mangrove sites.",
          "Work with beach management units.",
          "Plant suitable mangrove species in tidal areas.",
        ],
        indicators: [
          "Hectares of mangroves restored",
          "Mangrove seedling survival rate",
          "Community groups involved",
        ],
      },
      {
        title: "Kaya forest protection program",
        description:
          "Protect culturally important Kaya forests through boundary marking, community awareness, and local monitoring.",
        actions: [
          "Mark sensitive forest boundaries.",
          "Train community forest scouts.",
          "Run local awareness campaigns.",
        ],
        indicators: [
          "Protected Kaya sites supported",
          "Illegal cutting cases reported",
          "Community patrol frequency",
        ],
      },
    ],
    measures: [
      "Reduce charcoal burning through alternative income programs.",
      "Support coastal tree nurseries managed by youth and women groups.",
      "Promote sustainable beekeeping near forest buffer zones.",
      "Monitor mangrove loss using satellite imagery.",
    ],
  },
  {
    id: "eastern",
    region: "Eastern Kenya",
    subtitle: "Dryland restoration and climate-smart agroforestry",
    priority: "Medium",
    mainFocus: "Restore dryland landscapes and reduce land degradation",
    summary:
      "Eastern Kenya requires drought-tolerant restoration, farmer-managed natural regeneration, and catchment protection around seasonal rivers and sand dams.",
    counties: ["Machakos", "Makueni", "Kitui", "Embu", "Meru", "Tharaka Nithi"],
    projects: [
      {
        title: "Dryland agroforestry project",
        description:
          "Introduce drought-resistant tree species on farms to improve soil cover, provide fodder, and reduce pressure on natural vegetation.",
        actions: [
          "Promote species suited for dry areas.",
          "Train farmers on water-efficient planting.",
          "Create local seedling distribution points.",
        ],
        indicators: [
          "Dryland farms reached",
          "Seedling survival during dry seasons",
          "Increase in tree cover around farms",
        ],
      },
      {
        title: "Sand-dam catchment restoration",
        description:
          "Restore vegetation around sand dams and seasonal rivers to reduce siltation and improve water retention.",
        actions: [
          "Plant trees and grasses around sand-dam catchments.",
          "Protect restored areas from uncontrolled grazing.",
          "Train communities on catchment care.",
        ],
        indicators: [
          "Sand-dam sites restored",
          "Vegetation cover improvement",
          "Reduced siltation around water points",
        ],
      },
    ],
    measures: [
      "Promote farmer-managed natural regeneration.",
      "Use drought-tolerant indigenous species.",
      "Encourage controlled grazing around restored sites.",
      "Support community woodlots for fuelwood supply.",
    ],
  },
  {
    id: "north-eastern",
    region: "North Eastern Kenya",
    subtitle: "Rangeland restoration and controlled resource use",
    priority: "Targeted",
    mainFocus: "Restore vegetation around settlements and water points",
    summary:
      "North Eastern Kenya should focus on rangeland recovery, protection around boreholes, controlled grazing, and reducing tree cutting near settlements.",
    counties: ["Garissa", "Wajir", "Mandera"],
    projects: [
      {
        title: "Water-point vegetation recovery",
        description:
          "Restore vegetation around boreholes, seasonal rivers, and community water points where tree cutting and overgrazing are common.",
        actions: [
          "Fence small recovery zones near water points.",
          "Plant hardy indigenous shrubs and trees.",
          "Create grazing rotation agreements.",
        ],
        indicators: [
          "Vegetation recovery around water points",
          "Protected restoration zones created",
          "Reduction in bare ground",
        ],
      },
      {
        title: "Community rangeland restoration",
        description:
          "Support local communities to restore degraded grazing zones using reseeding, controlled grazing, and natural regeneration.",
        actions: [
          "Identify degraded grazing corridors.",
          "Promote reseeding of native grasses.",
          "Support community grazing rules.",
        ],
        indicators: [
          "Hectares under recovery",
          "Grass cover improvement",
          "Community grazing plans adopted",
        ],
      },
    ],
    measures: [
      "Promote alternative cooking energy.",
      "Control tree cutting near settlements.",
      "Use community agreements for grazing and tree protection.",
      "Monitor dryland vegetation change seasonally.",
    ],
  },
  {
    id: "nyanza",
    region: "Nyanza Region",
    subtitle: "Lake basin restoration and hillside protection",
    priority: "Medium",
    mainFocus: "Reduce erosion and protect Lake Victoria catchments",
    summary:
      "Nyanza should focus on Lake Victoria catchment protection, riverbank restoration, hillside planting, and wetland conservation.",
    counties: ["Kisumu", "Siaya", "Homa Bay", "Migori", "Kisii", "Nyamira"],
    projects: [
      {
        title: "Lake Victoria catchment restoration",
        description:
          "Restore vegetation in areas draining into Lake Victoria to reduce erosion, sedimentation, and pressure on wetlands.",
        actions: [
          "Map degraded river and lake buffer zones.",
          "Plant bamboo and indigenous trees along waterways.",
          "Train farmers on soil conservation.",
        ],
        indicators: [
          "Buffer zones restored",
          "Reduction in exposed soil near waterways",
          "Farmers trained",
        ],
      },
      {
        title: "Hillside stabilization project",
        description:
          "Plant trees and grasses on steep slopes to reduce erosion and protect fertile topsoil.",
        actions: [
          "Identify erosion-prone hillsides.",
          "Use terracing with tree planting.",
          "Promote fruit and fodder trees.",
        ],
        indicators: [
          "Hectares of hillside restored",
          "Farms using soil conservation",
          "Visible erosion reduction",
        ],
      },
    ],
    measures: [
      "Protect wetlands from encroachment.",
      "Promote bamboo buffers along rivers.",
      "Support household woodlots.",
      "Train communities on lake catchment protection.",
    ],
  },
  {
    id: "rift-valley",
    region: "Rift Valley",
    subtitle: "Mau complex, escarpments, and charcoal pressure zones",
    priority: "High",
    mainFocus: "Protect major water towers and high-risk forest blocks",
    summary:
      "Rift Valley needs strong action around the Mau complex, escarpment forests, and charcoal pressure zones using restoration, monitoring, and alternative livelihoods.",
    counties: [
      "Nakuru",
      "Narok",
      "Bomet",
      "Kericho",
      "Uasin Gishu",
      "Elgeyo Marakwet",
      "Nandi",
      "Baringo",
    ],
    projects: [
      {
        title: "Mau water tower restoration",
        description:
          "Restore degraded areas around the Mau forest complex using indigenous trees and strict protection of sensitive zones.",
        actions: [
          "Identify degraded blocks using satellite loss data.",
          "Plant indigenous species in priority sites.",
          "Support community forest patrols.",
        ],
        indicators: [
          "Hectares restored",
          "Reduction in new forest loss alerts",
          "Community patrols completed",
        ],
      },
      {
        title: "Charcoal transition program",
        description:
          "Reduce dependence on charcoal by supporting clean cooking, alternative income, and community-based enterprises.",
        actions: [
          "Identify charcoal hotspot communities.",
          "Promote efficient stoves and alternative energy.",
          "Support beekeeping, nurseries, and eco-enterprises.",
        ],
        indicators: [
          "Households adopting clean cooking",
          "Reduction in charcoal pressure",
          "Alternative livelihood groups created",
        ],
      },
    ],
    measures: [
      "Strengthen forest boundary monitoring.",
      "Use forest-loss alerts to detect clearing early.",
      "Support community forest associations.",
      "Promote bamboo and indigenous restoration.",
    ],
  },
  {
    id: "western",
    region: "Western Kenya",
    subtitle: "Kakamega forest buffers and farm forestry",
    priority: "High",
    mainFocus: "Protect remaining tropical forest and reduce household pressure",
    summary:
      "Western Kenya should protect forest fragments such as Kakamega Forest, restore forest edges, and increase farm forestry in densely populated areas.",
    counties: ["Kakamega", "Vihiga", "Bungoma", "Busia"],
    projects: [
      {
        title: "Kakamega forest buffer restoration",
        description:
          "Restore forest buffer zones around Kakamega Forest to reduce encroachment and support biodiversity protection.",
        actions: [
          "Map degraded forest edges.",
          "Plant indigenous buffer trees.",
          "Train community forest scouts.",
        ],
        indicators: [
          "Forest edge restored",
          "Encroachment cases reduced",
          "Tree survival rate",
        ],
      },
      {
        title: "Household woodlot program",
        description:
          "Support households to plant fast-growing woodlots and fruit trees to reduce pressure on nearby forests.",
        actions: [
          "Provide seedlings to households and schools.",
          "Train communities on small-space tree planting.",
          "Promote sustainable harvesting practices.",
        ],
        indicators: [
          "Household woodlots created",
          "Seedlings planted and surviving",
          "Reduced forest firewood demand",
        ],
      },
    ],
    measures: [
      "Promote school and community tree nurseries.",
      "Strengthen forest edge monitoring.",
      "Support alternative fuel and efficient stoves.",
      "Encourage agroforestry in high-density farming areas.",
    ],
  },
];
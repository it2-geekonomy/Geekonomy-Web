import type { ComparisonContent } from "@/components/Landingpage/ComparisonTable";

export const rows = [
  {
    need: "Google Ads targeted to SD neighbourhoods",
    geekonomy: "City and zip code precision",
    generalist: "Broad regional targeting",
    selfManaged: "Possible but setup is complex",
  },
  {
    need: "Pool company SEO for local SD searches",
    geekonomy: "Google Business + location pages",
    generalist: "Generic approach, slow local gains",
    selfManaged: "Usually skipped or inconsistent",
  },
  {
    need: "Facebook ads targeting SD homeowners",
    geekonomy: "SD-audience parameters built in",
    generalist: "Often a separate add-on cost",
    selfManaged: "Creative and targeting quality varies",
  },
  {
    need: "Social media management for pool company",
    geekonomy: "Managed with SD-specific content",
    generalist: "Generic content, not SD-focused",
    selfManaged: "Sporadic, no consistent strategy",
  },
  {
    need: "Email marketing for lead nurture",
    geekonomy: "Segmented sequences from day one",
    generalist: "Rarely included at base price",
    selfManaged: "Almost never implemented",
  },
  {
    need: "Reputation management across SD platforms",
    geekonomy: "Google, Yelp, Houzz, Nextdoor",
    generalist: "Not typically SD-platform focused",
    selfManaged: "Reactive, no proactive approach",
  },
  {
    need: "PPC managed by licensed specialists",
    geekonomy: "Vetted, credentialed team",
    generalist: "Often junior-level accounts",
    selfManaged: "High budget risk without expertise",
  },
  {
    need: "Registered and licensed agency",
    geekonomy: "Fully registered and licensed",
    generalist: "Varies by agency",
    selfManaged: "Not applicable",
  },
];

export const comparisonContent = {
  label: "CLEAR COMPARISON",
  heading: "The Benefits of Working With a Dedicated San Diego Pool Marketing Agency",
  intro: [
    "Pool companies in San Diego have attempted all levels of marketing from in house to generalist agencies to simple self-managed advertising. Here's how they stack up against a specific local pool marketing strategy."
  ],
  columns: [
    {
      "key": "need",
      "label": "What Your Pool Business Needs"
    },
    {
      "key": "geekonomy",
      "label": "Geekonomy (SD-Specific)",
      "highlight": true
    },
    {
      "key": "generalist",
      "label": "Generalist Agency"
    },
    {
      "key": "selfManaged",
      "label": "Self-Managed Ads"
    }
  ],
  rows: rows
} satisfies ComparisonContent;

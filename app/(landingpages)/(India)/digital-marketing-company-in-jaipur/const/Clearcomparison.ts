import type { ComparisonContent } from "@/lib/constants/Landingpagetypes";

export const rows = [
  { 
    need: "Google Ads targeting Jaipur customers",
    geekonomy: "City, area and pin-code precision",
    generalist: "Broad regional targeting",
    selfManaged: "Possible but setup is complex",
  },
  {
    need: "SEO for Jaipur local searches",
    geekonomy: "Google Business + Jaipur location pages",
    generalist: "Generic approach, slow local gains",
    selfManaged: "Usually skipped or inconsistent",
  },
  {
    need: "Facebook & Instagram ads for Jaipur audiences",
    geekonomy: "Jaipur-specific audience targeting",
    generalist: "Often a separate add-on cost",
    selfManaged: "Creative and targeting quality varies",
  },
  {
    need: "Social media management for Jaipur businesses",
    geekonomy: "Managed with Jaipur-focused content",
    generalist: "Generic content, limited local focus",
    selfManaged: "Sporadic, no consistent strategy",
  },
  {
    need: "Email marketing for lead nurturing",
    geekonomy: "Segmented campaigns from day one",
    generalist: "Rarely included at base price",
    selfManaged: "Almost never implemented",
  },
  {
    need: "Online reputation management in Jaipur",
    geekonomy: "Google, Justdial, IndiaMART, local platforms",
    generalist: "Not typically Jaipur-platform focused",
    selfManaged: "Reactive, no proactive approach",
  },
  {
    need: "PPC managed by experienced specialists",
    geekonomy: "Vetted, experienced marketing team",
    generalist: "Often junior-level account management",
    selfManaged: "High budget risk without expertise",
  },
  {
    need: "Digital marketing strategy built for Jaipur",
    geekonomy: "Local market, competitors & customer behavior",
    generalist: "One-size-fits-all strategy",
    selfManaged: "Difficult to plan and execute",
  },
  {
    need: "Registered digital marketing company",
    geekonomy: "Professional, established agency",
    generalist: "Varies by agency",
    selfManaged: "Not applicable",
  },
];

export const comparisonContent = {
  label: "CLEAR COMPARISON",
  heading: "What Makes Our Approach Different From a Typical Digital Marketing Agency?",
  intro: [
    "There are a great many marketing agencies in Jaipur that do SEO, paid advertising, manage social media, or do content marketing. Many of those will offer the same services. The distinction is often in the realm of leading digital marketing strategies. how they tie into the proven SEO strategies that enhance online visibility. those services back to the business.",
    "Geekonomy follows a more holistic view of professional digital marketing to enhance organic traffic. We analyze your brand, marketing channels, technology, customer experiences, and commercial objectives first, then determine what should be implemented."
  ],
  columns: [
    {
      "key": "need",
      "label": "What Your Jaipur Business Needs"
    },
    {
      "key": "geekonomy",
      "label": "Geekonomy (Jaipur-Specific)",
      "highlight": true
    },
    {
      "key": "generalist",
      "label": "Generalist Agency"
    },
    {
      "key": "selfManaged",
      "label": "Self-Managed Marketing"
    }
  ],
  rows: rows
} satisfies ComparisonContent;

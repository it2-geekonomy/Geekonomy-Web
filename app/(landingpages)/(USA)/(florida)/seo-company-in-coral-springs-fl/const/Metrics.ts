import type { TextSectionContent } from "@/lib/constants/Landingpagetypes";

export const BulletPoint1 = [
  {
    point: "Keyword rankings for important services",
  },
  {
    point: "Organic impressions and clicks",
  },
  {
    point: "Relevant organic traffic",
  },
  {
    point: "Growth in search visibility",
  },
];


export const BulletPoint2 = [
  {
    point: "Google Maps visibility",
  },
  {
    point: "Local Pack performance",
  },
  {
    point: "Google Business Profile activity",
  },
  {
    point: "Visibility for service and location searches",
  },
];


export const BulletPoint3 = [
  {
    point: "Phone calls",
  },
  {
    point: "Contact form submissions",
  },
  {
    point: "Quote or estimate requests",
  },
  {
    point: "Appointment enquiries",
  },
  {
    point: "Organic conversion rate",
  },
];

export const metricsContent = {
  label: "Metrics",
  heading: "Track the Metrics That Matter",
  paragraphs: [
    "Measuring SEO performance should not be limited to what your keywords rank, ranks and traffic are metrics that are important, but their significance is determined by if they are actually attracting the right people to your business.",
    "We monitor the metrics that give a more accurate representation of your local and organic listings.",
  ],
  groups: [
    {
      heading: "Organic Search Visibility",
      items: BulletPoint1.map(({ point }) => point),
    },
    {
      heading: "Local Search Performance",
      items: BulletPoint2.map(({ point }) => point),
    },
    {
      heading: "Lead & Conversion Performance",
      items: BulletPoint3.map(({ point }) => point),
    },
  ],
  bottom: [
    "In the role of an SEO Company in Coral Springs, we utilize these lessons to determine the successful aspects, unexploited possibilities and the areas of your campaign that need further focus. This ensures the SEO is related to tangible growth rather than an obsession with rankings.",
  ],
} satisfies TextSectionContent;

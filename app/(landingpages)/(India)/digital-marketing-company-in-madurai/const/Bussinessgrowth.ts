import type { OurProcessContent } from "@/lib/constants/Landingpagetypes";

export const steps = [
  {
    n: "1",
    title: "Organic Traffic",
    desc: ["Find out how many targeted visitors are coming to your website through search and if you‘re bringing in the right people with your SEO."
    ]
  },
  {
    n: "2",
    title: "Keyword Visibility",
    desc: ["Monitor the ranking of your key service and pages for relevant search queries. Better visibility indicates whether you‘re reaching the right audience."
    ]
  },
  {
    n: "3",
    title: "Google Maps Presence",
    desc: ["Find out in what instances your company pages show up for local searches where you can be found and how well your Google Business Profile is targeting nearby consumers."
    ]
  },
  {
    n: "4",
    title: "Calls & Enquiries",
    desc: ["StarTrack actual results from online marketing activities such as phone calls, contact forms, quote requests and other enquiries.ting"
    ]
  },
  {
    n: "5",
    title: "Qualified Leads",
    desc: ["Know if your marketing efforts are reaching the right people that are your prospects and have a real potential to become your customers."
    ]
  },
  {
    n: "6",
    title: "Cost per Lead",
    desc: ["Find how well your paid media campaigns convert advertising spends into quality leads and explore cost efficiencies you can make."
    ]
  },
  {
    n: "7",
    title: "Conversion Rate",
    desc: ["See how well your website and landing pages are converting visitors into leads, enquiries, bookings or customers."
    ]
  },
  {
    n: "8",
    title: "Advertising ROI",
    desc: ["Find out if your paid advertising campaigns are providing sufficient value to the business, and identify the possible areas to trim your budget."
    ]
  },
];


export const types = [
  {
    image: "https://pub-67a4c50822e240c78b2f040321a1da26.r2.dev/landing-pages/traffic-on-website.png",
    title: "Look Beyond Traffic",
    desc: ["More visitors to your website doesn‘t necessarily equate to more customers. An effective marketing team can bring tremendous growth to your brand. Our digital marketing approach in Madurai is set to customize solutions that tailor to your own search engine needs. should attract the right kind of people to your website and encourage them to become a lead or a customer.",
      "For example, an increase in SEO traffic is valuable, if it also means more calls, enquiries, bookings, quotes or sales."
    ]
  },
  {
    image: "https://pub-67a4c50822e240c78b2f040321a1da26.r2.dev/landing-pages/Performance.png",
    title: "Use Data to Improve Performance",
    desc: ["Since customer behaviour, search trends, competitors and ad costs evolve, marketing performance can also evolve so you need a flexible digital marketing team in a position to make changes to optimize your tailor digital marketing campaign. You need to continuously examine what works and what doesn‘t so you can adapt accordingly.",
      "Performance data allows us to optimize campaigns, enhance content, target better opportunities and direct resources into activities that feed your business goals."
    ]
  },
];

export const growthContent = {
  label: "Business Growth",
  heading: "Measure Marketing by Leads and Business Growth",
  intro: [
    "The effectiveness of digital marketing is not determined by the number of impressions, followers, or clicks your campaign receives, but by how it benefits your business.",
    "We set out to link marketing activity to measurable results so you will know who’s getting the results of your marketing investment and where activities are falling short."
  ],
  subheading: "Track the Metrics That Matter",
  subintro: [
    "We look at the numbers that actually show if your digital marketing is growing your business– not just clicks or impressions."
  ],
  steps: steps
} satisfies OurProcessContent;

import type { ImageCardContent } from "@/lib/constants/Landingpagetypes";

export const growthCardsContent = {
  label: "",
  heading: "",
  intro: [],
  hideHeader: true,
  columns: 2,
  items: types
} satisfies ImageCardContent;

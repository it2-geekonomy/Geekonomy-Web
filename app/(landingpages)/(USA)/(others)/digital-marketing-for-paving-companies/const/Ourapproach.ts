import type { OurProcessContent } from "@/lib/constants/Landingpagetypes";

export const steps = [
  {
    n: "1",
    title: "Audit",
    desc: ["We evaluate your existing paving website, search visibility, local profile, competitors and existing online marketing for paving effectiveness to find where you can enhance the online presence of your business."
    ]
  },
  {
    n: "2",
    title: "Strategy",
    desc: ["We determine your key services, the most effective areas to target, how your customers search for your services and what tools will offer the greatest opportunities for your paving company."
    ]
  },
  {
    n: "3",
    title: "Growth",
    desc: ["We execute the strategy using SEO, paid search, website optimization, content, and other digital marketing channels according to your objectives, focusing on asphalt paving contractors."
    ]
  },
    {
    n: "4",
    title: "Optimize",
    desc: ["We track performance, assess lead quality, and consistently optimize your campaigns and marketing materials to keep enhancing your performance."
    ]
  },
];


export const flow = [
  "Audit",
  "Strategy",
  "Growth",
  "More Jobs",
];

export const processContent = {
  label: "Our Approach",
  heading: "A Digital Marketing Strategy Built Around Your Paving Goals",
  intro: ["You need to develop your marketing plan with respect to the areas you wish to grow your paving company in and the specific services you wish to market through online marketing for paving companies, especially targeting local paving. We employ a targeted process in our online marketing for paving to help find opportunities that are aligned with your business objectives."],
  steps,
  flow,
} satisfies OurProcessContent;

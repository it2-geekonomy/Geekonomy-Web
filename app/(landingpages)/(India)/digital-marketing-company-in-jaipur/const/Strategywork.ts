import type { OurProcessContent } from "@/lib/constants/Landingpagetypes";

export const steps = [
  {
    n: "1",
    title: "Diagnose",
    desc: ["We start by assessing who you are, what you do, your markets, customers, competitors, and who you are digitally.",
      "Our analysis could include search presence, on-site, paid media, content, social media, conversion paths, brand landscape, as well as analytics. We will find the hole in your acquisition funnel and pinpoint what your competitors don’t have yet.",
      "To discover what works, what is constraining your potential growth by not utilizing a responsive digital marketing strategy. growth, and where the opportunities of greatest value are."
    ]
  },
  {
    n: "2",
    title: "Define",
    desc: ["Once we have mapped the landscape, our strategy for SEO in 2026 is defined.",
      "This involves understanding who your main target audiences are, customer types, search queries, position, proposition, channels, conversion objectives, and measurable KPIs to drive growth.",
      "We focus on the activity that is most relevant to your business goals rather than trying to cover all marketing channels, ensuring you receive the best digital marketing services."
    ]
  },
  {
    n: "3",
    title: "Design",
    desc: ["Strategy is execution.",
      "We craft the campaigns, content, landing pages, messaging, creative assets, SEO framework, advertising framework, and digital touchpoints necessary to engage your target audience and convert them.",
      "Each element supports the customer journey, which begins when they learn about your brand, through to viewing your offer, to acting."
    ]
  },
    {
    n: "4",
    title: "Deploy",
    desc: ["We launch the strategy in the market and use our systems to control performance.",
      "For example, you might pursue all of these activities, or just some of them, depending on your objectives, such as increasing organic traffic or enhancing customer engagement. This could involve launching SEO initiatives, Google Ads campaigns, social media initiatives, content programmes, landing pages, conversion tracking, analytics, and other digital marketing initiatives.",
      "We observe the information throughout the entire beginning of a campaign rather than at the end of a campaign, testing to see how a campaign has performed."
    ]
  },
  {
    n: "5",
    title: "Optimize & Scale",
    desc: ["Digital marketing isn’t something that can be set up and forgotten.",
      "Utilizing performance information, we can determine which keywords, audiences, campaigns, content, landing pages, and conversions are delivering significant results for our best digital marketing services. Weak areas can be optimized and strong areas scaled up.",
      "Over time, this creates a feedback loop for effective marketing solutions."
    ]
  }, 
];


export const flow = [
  "Launch",
  "Measure",
  "Learn",
  "Optimize",
  "Scale",
];

export const processContent = {
  label: "Strategy that Works",
  heading: "How Our Digital Marketing Strategy Works",
  intro: [
    "Successful online marketing and website development begin well in advance of a campaign. We get to grips with where your business is now, where you want to take it to, and what is stopping customers from making the decision to buy.",
    "The Geekonomy Growth Model. Geekonomy uses a consistent Growth Model that links research, strategy, execution, technology, metrics, and optimization in a continuous, iterative process. Each marketing touchpoint supports that business goal."
  ],
  bottom: [
    "Hence, the result is a system of digital marketing that gets smarter with each iteration and is capable of sustaining business growth as opposed to just increasing traffic temporarily."
  ],
  steps: steps,
  flow: flow
} satisfies OurProcessContent;

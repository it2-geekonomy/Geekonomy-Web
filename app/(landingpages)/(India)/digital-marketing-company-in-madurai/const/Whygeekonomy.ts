import type { IconCardLayout } from "@/lib/constants/Landingpagetypes";
import {
  Funnel,
  Layers,
  Eye,
  Rocket,
  MapPin,
  Brain,
  TrendingUp,
} from "lucide-react";

export const WhyGeekonomyItems = [
  {
    icon: Brain,
    title: "A Strategy Built Around Your Business",
    desc: ["We are not working from a predetermined list of what you want. The list of services we offer is designed around your individual marketing requirements.",
      "We analyze your business, who your customers are, what your competitors are doing online and what your ambitions are before selecting the right targeted campaigns at the right time for you."
    ]
  },
  {
    icon: Layers,
    title: "Integrated Digital Marketing",
    desc: ["SEO, local SEO, Google Ads, social media management, Content and Conversion optimization work far more effectively when they support one another as part of a high-level digital marketing strategy.",
      "We develop strategies that give every channel a clear role, instead of running separate, uncoordinated campaigns."
    ]
  },
  {
    icon: TrendingUp,
    title: "Focus on Qualified Leads",
    desc: ["Traffic and engagement are good signals but are not the end goal.",
      "We concentrate on relevant prospects and optimising actions that result in calls, enquiries, bookings, quotes and sales."
    ]
  },
  {
    icon: MapPin,
    title: "Local Market Understanding",
    desc: ["Local aspects are important to the business if they are focusing on Madurai customers.",
      "We take the search behaviour by location, local competition in Madurai, customer intention, and service coverage during the process."
    ]
  },
  {
    icon: Eye,
    title: "Transparent Reporting",
    desc: ["Establish what your investments in marketing are spending on and how well they are performing, particularly if you’re using a stable digital marketing agency.",
      "Transparent reporting enables you to track the effectiveness of your campaigns, the flow of new leads, the organic reach and where additional improvements can be made to reach your target market effectively."
    ]
  },
  {
    icon: Funnel,
    title: "Continuous Optimization",
    desc: ["Digital marketing isn‘t a one-time exercise, it's about constantly building a relationship with your target audience. Search engines, competitors, customer behavior and the advertising markets are constantly evolving.",
      "We feed performance data back into the strategy and direct our resources toward those opportunities providing the greatest leverage."
    ]
  },
  {
    icon: Rocket,
    title: "Focused on Sustainable Growth",
    desc: ["Our aim is to enable you to establish an internet presence that keeps providing opportunities – not just providing a short-term boost to your web traffic or…expression of interest.",
      "Your approach can adapt over time, as your business develops, explores new markets or offers new products or services."
    ]
  },
];

export const whyContent = {
  label: "Why Geekonomy",
  heading: "Why Businesses Choose Geekonomy for Digital Marketing in Madurai",
  intro: [
    "Selecting a digital marketing partner is not just about selecting the best digital marketing agency; it is about choosing a marketing team that will understand your needs. You want a marketing team that understands your business objectives, is able to adapt the strategy to changing market circumstances and concentrates on what really counts.",
    "In Madurai for a pragmatic, aim oriented execution of digital marketing we integrate the different channels to provide a more seamless journey from discovery to enquiry thereby increasing engagement with the target audience and helping the business sustain."
  ],
  card: WhyGeekonomyItems
} satisfies IconCardLayout;

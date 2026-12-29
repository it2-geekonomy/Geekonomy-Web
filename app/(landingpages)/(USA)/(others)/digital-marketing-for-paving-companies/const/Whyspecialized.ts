import type { IconCardLayout } from "@/lib/constants/Landingpagetypes";

import {
  Target,
  MapPin,
  Clock,
  Layers,
  BriefcaseBusiness,
  TrendingUp,
} from "lucide-react";

export const SpecializedItems = [
  {
    icon: BriefcaseBusiness,
    title: "Local Competition",
    desc: ["Competition from other paving contractors in your market may be fierce. Make sure to tailor your on-line marketing campaigns, so you stand out from other paving contractors when people are searching for paving companies in your area.",
    ],
  },
   {
    icon: Target,
    title: "Target Right Audience",
    desc: ["Create awareness of better quality paving work by good marketing strategies. Jobs in the paving business increase during the paving season. For search situations that result in large residential & commercial projects, work on researching for paving related SEO & Online marketing, PPC & Adwords marketing for asphalt paving contractors.",
    ],
  },
  {
    icon: Clock,
    title: "Seasonal demand",
    desc: ["Adapt to the seasonal demand for paving services to be maintained appropriately with specific email marketing campaigns for targeting paving clients. Adapt campaigns and content to variations of demand of paving services according to the season with appropriate marketing ideas for the paving industry and local paving opportunities.",
    ]
  },
  {
    icon: MapPin,
    title: "Service-area targeting",
    desc: ["Publish your paving company in the towns and neighborhoods you‘re able to work in."
    ]
  },
  {
    icon: TrendingUp,
    title: "Proper Growth Strategy",
    desc: ["Increase your profile by improving your internet marketing to get more local leads for paving. Keeping a good reputation online marketing for paving contractors is important for future success. Use reviews, experience with past jobs, and other indicators of customer trust to provide value on your paving business while potential customers search for paving.",
    ]
  },
  {
    icon: Layers,
    title: "Corporate buying cycles",
    desc: ["Supply useful information, wide-ranging service pages and enabling the commercial and residential paving market to take longer."
    ]
  },
];

export const specializedContent = {
  label: "Why Specialized",
  heading: "Why Paving Companies Need a Specialized Digital Marketing Strategy",
  intro: [
    "Paving firms operate in a local, customer service-oriented marketplace, in which customers typically shop around and check multiple contractors prior to obtaining an estimate for their paving projects. A more broad-based marketing strategy would likely overlook search behaviors, service areas, and purchase decisions that pave the way for leads for paving customers.",
    "A very focused approach to contractor marketing in the paving contracting field has been to concentrate on what is truly important to paving contractors.",
  ],
  card: SpecializedItems,
} satisfies IconCardLayout;

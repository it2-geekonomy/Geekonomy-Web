import {
  MapPin,
  BarChart3,
  Search,
  Cpu,
} from "lucide-react";
import type { IconCardLayout } from "@/lib/constants/Landingpagetypes";

export const WhyGeekonomyItems = [
  {
    icon: MapPin,
    title: "Local Search Expertise",
    desc: [
      "Having a strong local presence allows businesses to be discovered by customers looking for a service in that location. We incorporate location-specific search intent, local search click streams, business data, local landing pages and more to enhance relevancy in searches."
    ]
  },
  {
    icon: BarChart3,
    title: "Data-Driven SEO Strategies",
    desc: [
      "SEO decisions are only as good as the data that informs them. We study search demand, site analysis, keyword competitiveness, the competition and conversion rates to determine where optimization can have a tangible effect."
    ]
  },
  {
    icon: Search,
    title: "Content Built Around Search Intent",
    desc: [
      "Relevant content should be focused on the questions that real customers ask. We develop and optimize content centered on the right subjects, search intent, and various phases of the buyer‘s journey to enable websites to deliver more value and broaden their organic search reach."
    ]
  },
  {
    icon: Cpu,
    title: "Technical SEO That Supports Rankings",
    desc: [
      "A technically optimized website provides search engines with a better understanding of your pages and content. We cover aspects of your website like site architecture, crawlability, indexing, page experience, internal linking and various technical factors that impact organic performance."
    ]
  }
];

export const whyGeekonomyContent = {
  label: "Why Geekonomy",
  heading: "Why Businesses Choose Geekonomy for SEO",
  intro: [
    "The key to selecting the right SEO partner is not to simply seek a vendor that guarantees higher rankings. Any company should have a plan that is tailored to the specific market, competitors, the site, customers and the business‘s future growth goals. Geekonomy adopts a formal methodology of SEO that includes market research, application optimization, content development and metrics.",
  ],
  card: WhyGeekonomyItems,
} satisfies IconCardLayout;
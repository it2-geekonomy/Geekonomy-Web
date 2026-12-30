import type { IconCardLayout } from "@/lib/constants/Landingpagetypes";
import {
  Phone,
  TrendingUp,
  MapPin,
  LayoutGrid,
  LayoutTemplate,
  BriefcaseBusiness,
} from "lucide-react";

export const metrics = [
  {
    icon: Phone,
    title: "Drive Organic Traffic",
    desc: "To your website by increasing the amount of targeted traffic visiting it from major search engines, such as Google.",
  },
  {
    icon: TrendingUp,
    title: "Keyword Visibility",
    desc: "Enhanced positioning for both the Commercial and Informational searches that matter.",
  },
  {
    icon: MapPin,
    title: "Local Search Visibility",
    desc: "Enhance your visibility in all related Carlsbad and local search listings.",
  },
  {
    icon: LayoutGrid,
    title: "Qualified Leads",
    desc: "Generate calls, inquiries, consultation requests, and more from organic search traffic.",
  },
  {
    icon: LayoutTemplate,
    title: "Conversions",
    desc: "Enhance the proportion of visitors who convert on your site.",
  },
  {
    icon: BriefcaseBusiness,
    title: "Business Growth",
    desc: " Relate SEO performance to meaningful organizational results.",
  },
];

export const growthContent: IconCardLayout = {
  label: "MEASURABLE GROWTH",
  heading: "SEO Results That Matter to Your Business",
  intro: ["Success in SEO doesn’t just mean ranking for a few nice keywords. Geekonomy built itself on sustainable business growth achieved through search visibility and the right kind of activity.Our SEO campaigns are measured against meaningful performance indicators such as:"],
  card: metrics,
  bottomHeading: "Strategy, Execution, Measurement:",
  bottom: [
    "As a rule, all SEO projects start with an honest appraisal of your current position and prospects. We utilize technical and content audits, semantic search and local SEO, authority building, and the like to optimize your organic performance.",
    "As your visibility increases, we constantly monitor what is bringing in the most results and fine-tune the plan.",
    "Accept only traffic that is working to improve your position. Create and execute an SEO plan that is built around the right audience, the right search terms, and the right results.",
  ],
};

import type { IconCardLayout } from "@/lib/constants/Landingpagetypes";
import {
  Settings,
  Search,
  Users,
  Target,
  Share2,
  Layers,
} from "lucide-react";


export const items = [
  {
    icon: Search,
    title: "Google Search Ads",
    desc: "Bring your potential clients to your landing page by keyword-rich search campaigns that tell the benefits you deliver to them.  Improve the quality of your traffic and results by refining your ad copy, keywords, negative keywords and landing pages.",
  },
  {
    icon: Share2,
    title: "Google Display Ads",
    desc: "Go beyond search engine results by advertising on the Google Display Network. Display campaigns are suitable for branding, engagement and remarketing.",
  },
  {
    icon: Layers,
    title: "Performance Max Campaigns",
    desc: "Use Google's Performance Max campaigns to reach potential customers across all Google properties in one campaign. Track campaign success relative to your set conversion goals and business objectives.",
  },
  {
    icon: Users,
    title: "Remarketing Campaigns",
    desc: "Reconnect with Business Website Visitors Who Have Previously Visited your business website or done work for your Business. These Can Re-Engage Visitors to your Business or Website When they Are Ready To Purchase.",
  },
  {
    icon: Target,
    title: "Conversion Tracking",
    desc: "Accurate measurement connects what we do in advertising with business outcomes. We measure the critical actions that lead to business success: the calls, the forms, the orders, the bookings, the conversions.",
  },
  {
    icon: Settings,
    title: "Ongoing Campaign Optimization",
    desc: "Google Ads performance becomes volatile, as search habits, competitors, budgets and conversions change. Ongoing optimization erases wastage, sharpens focus, makes ads more effective, refines bidding and reallocates budgets where they are more likely to be successful.",
  },
];

export const googleAdsContent = {
  label: "GOOGLE ADS",
  heading: "Google Ads Management for Charlotte Businesses",
  intro: ["Google Ads will always show your business to potential customers who are searching for what you sell. The Google Ads campaigns that Geekonomy manages are relevant to the most likely search intent, saving ad dollars and monitored for conversions and results."],
  card: items,

} satisfies IconCardLayout;

import {
  Search,
  MapPin,
  Target,
  FileText,
  Map,
  Brain,
  Eye,
  ScanSearch,
} from "lucide-react";
import type { IconCardLayout } from "@/lib/constants/Landingpagetypes";

export const Items = [
  {
    icon: Brain,
    title: "Understand the Columbia Search Market",
    desc: [
      "First, learn about the way people find your business and your competition in Columbia, MO. Such as local searches, service searches, commercial searches, or “near me” searches.",
      "Using search demand and user intent we will be able to identify the most promising keywords and pages to focus on rather than selecting for a broad search volume."
    ]
  },
  {
    icon: Target,
    title: "Target Service + Location Searches",
    desc: [
      "Combining a service with a location is a common method of searching for local vendors. Service + Columbia, MO searches may have commercial intent and can be a strong opportunity for local businesses.",
      "Hence, we optimize pertaining service pages on these searches in a natural and helpful manner. This also helps search engines identify the nature of your company‘s business and the location."
    ]
  },
  {
    icon: Map,
    title: "Strengthen Google Maps Visibility",
    desc: [
      "For local businesses, appearing in Google Maps and the local pack can be an important point of entry for calls, directions, website visits and enquiries.",
      "Our local SEO approach looks at your Google Business Profile and all aspects of your business data, reviews, how relevant you are to Columbia in addition to your website signals and other factors that can help you rank higher for appropriate searches."
    ]
  },
  {
    icon: Search,
    title: "Analyze Local Competitors",
    desc: [
      "Your search engine optimization plan must take into consideration the competition for your targeted searches. We analyze competing sites, service pages, content, keywords targeted, back links, and local search behaviors.",
      "This allows us to identify any gaps your competitors have missed, and to focus on the SEO enhancements with the potential to truly yield results in the Columbia search landscape."
    ]
  },
  {
    icon: FileText,
    title: "Build Locally Relevant Service Pages",
    desc: [
      "A well-optimized local landing page needs to do more than include a city name. We develop and optimize service pages that set your business apart from any other claiming to do “the same thing”.",
      "Where applicable, the process involves adding Columbia-specific data, relevant services, customer needs, and other supporting local signals to generate pages that will be valuable to search engines and visitors alike."
    ]
  },
  {
    icon: Eye,
    title: "Expand Visibility Across Surrounding Areas",
    desc: [
      "If your business is catering to clients beyond Columbia, we can compile closely by servicing territories indicating actual opportunities for business. Instead of duplicating location pages, a concentrated effort on local content and a site architecture based on the areas you truly service can be developed.",
      "This enables your site to generate deeper regional awareness increasing visibility of Columbia site as a vital screen element within Local SEO plan."
    ]
  },
  {
    icon: ScanSearch,
    title: "Focus on High-Intent Searches",
    desc: [
      "Some keywords are more than others. We search for signs that the user is seeking a service, provider, quote, appointment or solution now.",
      "Matching keywords with search intent and conversion-oriented pages it‘s our way to make sure we draw more leads and sales."
    ]
  },
  {
    icon: MapPin,
    title: "Turn Local Visibility Into Business Growth",
    desc: [
      "The purpose of local SEO is not just to rank for Columbia MO keywords, but to link your business with those who are ready to do something about it.",
      "We constantly assess the following metrics to understand whether our SEO efforts are translating into tangible business growth: rankings, direct organic traffic, Google Maps listings, calls, enquiries and conversions."
    ]
  },
];

export const seoStrategyContent = {
  label: "SEO Strategy",
  heading: "A Columbia-Focused SEO Strategy",
  intro: [
    "Achieving ranking in Columbia, MO is not a matter of ticking off an SEO checklist. The prospective customer searches for keywords based on what we offer, where we offer it, and the intent to buy. Geekonomy creates SEO campaigns by delving into local search patterns to push your business into views that turn into leads.",
  ],
  card: Items,
  cta: {
    title: "Not sure where to start?",
    description:
      "We help Columbia businesses build a stronger online presence with SEO strategies tailored to their goals. From improving search rankings to attracting local customers, we guide you toward better visibility, more qualified traffic, and steady business growth.",
    buttonText: "Get a Free Plan",
  },
} satisfies IconCardLayout;
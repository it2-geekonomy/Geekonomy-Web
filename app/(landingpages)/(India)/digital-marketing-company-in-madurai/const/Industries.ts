import type { IconCardLayout } from "@/lib/constants/Landingpagetypes";
import {
  Building,
  HeartPlus,
  Box,
  MapPin,
  GraduationCap,
  BriefcaseBusiness,
  Gem,
  Spool,
} from "lucide-react";

export const metrics = [
  {
    icon: Spool,
    title: "Textile Businesses",
    desc: "Target customers who are looking for textile stores, manufacturers, wholesalers, and textile products by Search Engine Optimization, Google Ads, Influencer marketing, and product or service focused blog, articles, and videos. Pictorial way of marketing and location targeted search can also help in local branding.",
  },
  {
    icon: Gem,
    title: "Jewellery Businesses",
    desc: "Build visibility for jewellery searches, with well-produced images to demonstrate collections, offerings, craftsmanship and identity. Local SEO, Google ads, Instagram campaigns and reputation management all work equally well to bring customers in the door or call up for further information.",
  },
  {
    icon: HeartPlus,
    title: "Hospitals & Clinics",
    desc: "Healthcare businesses must be easily discoverable while also conveying authority and value through successful digital marketing techniques including SEO, local search optimization, service pages, management of Google Business Profile, and value added content can guide prospective patients to locating the right services in Madurai to improve their health and boost your business.",
  },
  {
    icon: Building,
    title: "Real Estate Businesses",
    desc: "Create property enquiries by combining geofocussed SEO, paid Google Ads, social media advertising, property content and conversion optimized landing pages. Campaigns can be based on property type, location, price range and intent to buy ensuring marketing efforts are highly targeted.",
  },
  {
    icon: GraduationCap,
    title: "Educational Institutions",
    desc: "Connect with students and parents using search campaigns, SEO, social media, content marketing, landing pages. Use course-specific related keywords and geo-targeted campaigns for Tamil Nadu to reach the prospective students.",
  },
  {
    icon: Box,
    title: "Retail Businesses",
    desc: "Assist your local retailers in driving awareness on Google Search, Google Maps, social media and paid advertising. Promotions, product article content, reviews and local programs will motivate customers to find your business and visit it in conjunction with a digital marketing strategy to establish a comprehensive online presence.",
  },
  {
    icon: BriefcaseBusiness,
    title: "B2B & Manufacturing Companies",
    desc: "Most b2b businesses in Tamil Nadu have longer buying cycles or niche markets that depend on customized digital marketing strategies. SEO, technical content, search campaigns, LinkedIn marketing and leadcentric landing pages can build credible brand connectivity with decision makers who are researching solutions and Suppliers.",
  },
  {
    icon: MapPin,
    title: "Local Service Businesses",
    desc: "It is all about visibility at the moment of need for service providers. In the changing online environment, services have to be made visible and easy to find in local SEO, Google Maps, Google Adwords, landing pages for each service, reviews and conversion optimization can make them visible to the right customer when needed.",
  },
];

export const industriesContent = {
  label: "Industries",
  heading: "Digital Marketing Strategies for Different Businesses in Madurai",
  intro: [
    "Each type of business gets customers in a different way. A jewellery shop might rely on local searches and well-placed images, whereas a hospital might require high search engine prominence and credibility versus other providers. What a property company may need is a fusion of paid campaigns, geotargeted SEO and lead nurturing initiatives.",
    "The digital marketing in Madurai.we are using a customized approach for each local business to establish a solid online presence. Digital marketing is customized for your business, your prospects, your competitors and your sales cycle instead of adopting a one-size-fits-all campaign structure."
  ],
  card: metrics
} satisfies IconCardLayout;

export type BrandId = "atlas" | "taarika" | "ovelle" | "roveo" | "niva";

export interface NavLinkItem {
  label: string;
  href: string;
}

export interface ProductItem {
  id: string;
  name: string;
  category: string;
  description: string;
  price: number;
  currency: "INR";
  mainImage: string;
  galleryImages: string[];
  imageAlt: string;
  objectPosition?: string;
  variants: string[];
  material: string;
  featured: boolean;
  displayOrder: number;
  notes?: string[];
  badge?: string;
  whatsappMessage?: string;
}

export interface CollectionItem {
  id: string;
  index: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  targetSection: string;
  objectPosition?: string;
  shape: "arch" | "pill" | "circle" | "organic" | "slant" | "rect";
}

export interface StoryItem {
  id: string;
  index: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  objectPosition?: string;
}

export interface SocialItem {
  id: string;
  type: "reel" | "post";
  title: string;
  eyebrow: string;
  image: string;
  video?: string;
  caption: string;
  format: "9:16" | "4:5";
  displayOrder: number;
  objectPosition?: string;
  duration?: string;
}

export interface RoutineStepItem {
  id: string;
  stepNumber: string;
  stage: string;
  title: string;
  summary: string;
  timeOfDay: string;
  productIds: string[];
  image: string;
  imageAlt: string;
}

export interface AtlasGatewayItem {
  id: Exclude<BrandId, "atlas">;
  index: string;
  name: string;
  category: string;
  tagline: string;
  philosophy: string;
  route: string;
  image: string;
  secondaryImage?: string;
  imageAlt: string;
  secondaryImageAlt?: string;
  accentHex: string;
  variant: "taarika" | "ovelle" | "roveo" | "niva";
}

export function formatINR(price: number): string {
  return `₹${price.toLocaleString("en-IN")}`;
}

import { CollectionItem, NavLinkItem, ProductItem, SocialItem, StoryItem } from "@/types/brand";

export const taarikaConfig = {
  /**
   * Add your real WhatsApp business number in international format without "+" or spaces
   * e.g. "919876543210". When empty, WhatsApp opens with the prefilled message ready
   * for the visitor to choose a recipient.
   */
  whatsappNumber: "",
  brandDisplayName: "Taarika Loom",
};

export function buildTaarikaWhatsAppUrl(product: ProductItem): string {
  const text =
    product.whatsappMessage ||
    `Hello ${taarikaConfig.brandDisplayName}, I'm interested in the ${product.name}. Could you please share more details about its availability and sizing?`;
  const encoded = encodeURIComponent(text);
  const cleanNumber = taarikaConfig.whatsappNumber.replace(/\D/g, "");
  return cleanNumber
    ? `https://wa.me/${cleanNumber}?text=${encoded}`
    : `https://wa.me/?text=${encoded}`;
}

export const taarikaMeta = {
  id: "taarika" as const,
  name: "TAARIKA LOOM",
  logo: "/media/taarika-loom/taarika-loom-logo.webp",
  tagline: "Tradition, reimagined for today.",
  category: "Contemporary Indian ethnic fashion",
  description:
    "Contemporary Indian clothing for women and men inspired by craft, culture and the beauty of everyday dressing.",
  instagramHandle: "@taarikaloom",
};

export const taarikaNav: NavLinkItem[] = [
  { label: "New Arrivals", href: "#signature" },
  { label: "Collections", href: "#collections" },
  { label: "Our Story", href: "#story" },
  { label: "Craft", href: "#craft" },
  { label: "Journal", href: "#social" },
];

export const taarikaHero = {
  eyebrow: "SEASON 04 · WOMEN & MEN HERITAGE EDIT",
  headline: ["Rooted in tradition.", "Made for today."],
  subcopy:
    "Contemporary Indian ethnic wear for women and men inspired by craft, culture and the beauty of dressing well.",
  primaryCta: { label: "Explore the collection", href: "#signature" },
  secondaryCta: { label: "Our story", href: "#story" },
  image: "/media/taarika-loom/female-bridal-lehenga.webp",
  imageAlt: "Taarika Loom bridal lehenga editorial portrait",
};

export const taarikaStory = {
  heading: "An old story, told differently.",
  paragraphs: [
    "India has always told stories through its textiles. Through the colours we wear, the patterns we preserve and the craftsmanship passed from one generation to another.",
    "Taarika Loom brings those stories into the present across both women's and men's wardrobes—respecting heritage roots while embracing how we dress today.",
    "For everyday moments, celebrations and everything in between. Tradition is our inspiration. Individuality is our expression.",
  ],
  image: "/media/taarika-loom/male-sherwani.webp",
  imageAlt: "Taarika Loom men's ceremonial sherwani",
};

export const taarikaCollections: CollectionItem[] = [
  {
    id: "womens-festive",
    index: "01",
    title: "Women · Festive Anarkalis",
    description: "Graceful panelled silhouettes crafted for celebrations.",
    image: "/media/taarika-loom/female-anarkali.webp",
    imageAlt: "Taarika Loom women's festive anarkali",
    targetSection: "#signature",
    shape: "arch",
    objectPosition: "50% 15%",
  },
  {
    id: "womens-sarees",
    index: "02",
    title: "Women · Silk Sarees",
    description: "Rich emerald drapes finished with refined borders.",
    image: "/media/taarika-loom/female-silk-saree-green.webp",
    imageAlt: "Taarika Loom women's emerald green silk saree",
    targetSection: "#signature",
    shape: "rect",
    objectPosition: "50% 15%",
  },
  {
    id: "mens-everyday",
    index: "03",
    title: "Men · Tailored Kurtas",
    description: "Crisp monochrome black kurtas for modern evenings.",
    image: "/media/taarika-loom/male-black-kurta.webp",
    imageAlt: "Taarika Loom men's black kurta set",
    targetSection: "#signature",
    shape: "pill",
    objectPosition: "50% 15%",
  },
  {
    id: "mens-ceremonial",
    index: "04",
    title: "Men · Kurta & Dhoti Sets",
    description: "Classic festive pairings built with relaxed tailoring.",
    image: "/media/taarika-loom/male-kurta-dhoti.webp",
    imageAlt: "Taarika Loom men's kurta and dhoti set",
    targetSection: "#signature",
    shape: "arch",
    objectPosition: "50% 15%",
  },
];

export const taarikaProducts: ProductItem[] = [
  {
    id: "female-anarkali",
    name: "Mehr Festive Anarkali",
    category: "Women · Festive Stories",
    description:
      "A fluid panelled anarkali tailored with heritage proportions and understated woven accents for effortless movement.",
    price: 4590,
    currency: "INR",
    mainImage: "/media/taarika-loom/female-anarkali.webp",
    galleryImages: ["/media/taarika-loom/female-bridal-lehenga.webp"],
    imageAlt: "Mehr Festive Anarkali for women",
    objectPosition: "50% 15%",
    variants: ["Deep Wine", "Antique Rose"],
    material: "Fluid cotton-silk concept",
    featured: true,
    displayOrder: 1,
    notes: [
      "Women's festive edit",
      "Breathable lining with clean hem detailing",
      "Pairs easily with sheer organza dupattas",
    ],
  },
  {
    id: "female-bridal-lehenga",
    name: "Zoya Bridal Lehenga",
    category: "Women · Bridal & Occasion",
    description:
      "A sculptural bridal lehenga ensemble designed to honour Indian craft traditions while feeling light and composed throughout celebrations.",
    price: 12490,
    currency: "INR",
    mainImage: "/media/taarika-loom/female-bridal-lehenga.webp",
    galleryImages: ["/media/taarika-loom/female-anarkali.webp"],
    imageAlt: "Zoya Bridal Lehenga for women",
    objectPosition: "50% 15%",
    variants: ["Heritage Crimson", "Royal Wine"],
    material: "Woven silk-blend concept",
    featured: true,
    displayOrder: 2,
    notes: [
      "Women's signature bridal piece",
      "Layered skirt silhouette with ornate woven border",
      "Matched blouse and flowing dupatta concept",
    ],
  },
  {
    id: "female-silk-saree-green",
    name: "Aabha Emerald Silk Saree",
    category: "Women · Saree Stories",
    description:
      "An heirloom-inspired emerald green silk saree celebrating luminous weave texture and clean contemporary borders.",
    price: 5890,
    currency: "INR",
    mainImage: "/media/taarika-loom/female-silk-saree-green.webp",
    galleryImages: ["/media/taarika-loom/female-anarkali.webp"],
    imageAlt: "Aabha Emerald Silk Saree for women",
    objectPosition: "50% 15%",
    variants: ["Emerald Green", "Deep Forest"],
    material: "Lustrous silk-blend concept",
    featured: true,
    displayOrder: 3,
    notes: [
      "Women's saree collection",
      "5.5m drape with matching unstitched blouse piece",
      "Balanced pallu finish suited to day or evening gatherings",
    ],
  },
  {
    id: "male-black-kurta",
    name: "Aarav Black Kurta Set",
    category: "Men · Everyday Edit",
    description:
      "A sharp, minimalist black kurta cut in clean straight lines—effortless for intimate dinners, festivities and modern layering.",
    price: 2990,
    currency: "INR",
    mainImage: "/media/taarika-loom/male-black-kurta.webp",
    galleryImages: ["/media/taarika-loom/male-kurta-dhoti.webp"],
    imageAlt: "Aarav Black Kurta Set for men",
    objectPosition: "50% 15%",
    variants: ["Obsidian Black", "Charcoal Ink"],
    material: "Structured cotton concept",
    featured: true,
    displayOrder: 4,
    notes: [
      "Men's contemporary kurta edit",
      "Mandarin collar with crisp concealed placket",
      "Tailored for relaxed shoulder mobility",
    ],
  },
  {
    id: "male-kurta-dhoti",
    name: "Kabir Kurta & Dhoti Set",
    category: "Men · Festive Stories",
    description:
      "A refined kurta and dhoti pairing bringing classic celebratory drape together with modern breathable comfort.",
    price: 4290,
    currency: "INR",
    mainImage: "/media/taarika-loom/male-kurta-dhoti.webp",
    galleryImages: ["/media/taarika-loom/male-sherwani.webp"],
    imageAlt: "Kabir Kurta and Dhoti Set for men",
    objectPosition: "50% 15%",
    variants: ["Warm Ivory", "Sand Gold"],
    material: "Woven cotton-silk concept",
    featured: true,
    displayOrder: 5,
    notes: [
      "Men's festive silhouette",
      "Pre-structured dhoti drape for effortless wear",
      "Fine tonal piping along collar and cuffs",
    ],
  },
  {
    id: "male-sherwani",
    name: "Raghav Ceremonial Sherwani",
    category: "Men · Ceremonial Edit",
    description:
      "A regal tailored sherwani blending architectural structure with rich traditional surface craft for milestone occasions.",
    price: 9890,
    currency: "INR",
    mainImage: "/media/taarika-loom/male-sherwani.webp",
    galleryImages: ["/media/taarika-loom/male-kurta-dhoti.webp"],
    imageAlt: "Raghav Ceremonial Sherwani for men",
    objectPosition: "50% 15%",
    variants: ["Antique Ivory", "Champagne Gold"],
    material: "Textured ceremonial jacquard concept",
    featured: true,
    displayOrder: 6,
    notes: [
      "Men's signature ceremonial wear",
      "Full-length structured cut with refined button placket",
      "Pairs seamlessly with ivory churidar or dhoti",
    ],
  },
];

export const taarikaCraftStories: StoryItem[] = [
  {
    id: "fabric",
    index: "01",
    title: "Silk & Weave",
    description:
      "Luminous emerald silk sarees and airy cotton-silk blends chosen for graceful fall across every season.",
    image: "/media/taarika-loom/female-silk-saree-green.webp",
    imageAlt: "Emerald silk saree showcasing rich woven texture",
  },
  {
    id: "tailoring",
    index: "02",
    title: "Structured Tailoring",
    description:
      "Sharp shoulders on men's sherwanis and black kurtas balanced against fluid volume in women's lehengas and anarkalis.",
    image: "/media/taarika-loom/male-black-kurta.webp",
    imageAlt: "Structured tailoring of men's black kurta",
  },
  {
    id: "craftsmanship",
    index: "03",
    title: "Occasion Craft",
    description:
      "Every neckline, button placket and border honors traditional Indian craftsmanship without feeling heavy.",
    image: "/media/taarika-loom/female-bridal-lehenga.webp",
    imageAlt: "Detailed craftwork on bridal lehenga",
  },
];

export const taarikaLookbook = [
  {
    id: "lb-wide",
    image: "/media/taarika-loom/female-silk-saree-green.webp",
    alt: "Emerald green silk saree campaign look",
    caption: "Emerald Drape — Women's Saree Edit",
    orientation: "landscape" as const,
  },
  {
    id: "lb-1",
    image: "/media/taarika-loom/male-sherwani.webp",
    alt: "Men's ceremonial sherwani editorial look",
    caption: "Ceremonial Form — Men's Edit",
    orientation: "portrait" as const,
  },
  {
    id: "lb-2",
    image: "/media/taarika-loom/female-anarkali.webp",
    alt: "Women's festive anarkali portrait",
    caption: "Festive Motion — Mehr Anarkali",
    orientation: "portrait" as const,
  },
];

export const taarikaSocial: SocialItem[] = [
  {
    id: "t-reel-1",
    type: "reel",
    title: "Bridal silhouettes, styled with restraint.",
    eyebrow: "REEL 01 · WOMEN",
    image: "/media/taarika-loom/female-bridal-lehenga.webp",
    caption:
      "Zoya Bridal Lehenga photographed in natural warmth—celebratory presence without unnecessary weight.",
    format: "9:16",
    displayOrder: 1,
    duration: "0:34",
    objectPosition: "50% 15%",
  },
  {
    id: "t-reel-2",
    type: "reel",
    title: "Inside our men's festive wardrobe.",
    eyebrow: "REEL 02 · MEN",
    image: "/media/taarika-loom/male-kurta-dhoti.webp",
    caption:
      "From the crisp Aarav Black Kurta to the ceremonial Raghav Sherwani and classic Kabir Kurta & Dhoti Set.",
    format: "9:16",
    displayOrder: 2,
    duration: "0:42",
    objectPosition: "50% 15%",
  },
  {
    id: "t-reel-3",
    type: "reel",
    title: "Draping the emerald silk saree.",
    eyebrow: "REEL 03 · SAREE",
    image: "/media/taarika-loom/female-silk-saree-green.webp",
    caption:
      "Luminous green silk built for effortless movement from morning ceremonies into evening celebrations.",
    format: "9:16",
    displayOrder: 3,
    duration: "0:29",
    objectPosition: "50% 15%",
  },
  {
    id: "t-post-1",
    type: "post",
    title: "Women & Men — Season 04.",
    eyebrow: "NEW COLLECTION",
    image: "/media/taarika-loom/female-anarkali.webp",
    caption:
      "Six signature silhouettes uniting contemporary Indian ethnic dressing for both women and men.",
    format: "4:5",
    displayOrder: 4,
    objectPosition: "50% 15%",
  },
  {
    id: "t-post-2",
    type: "post",
    title: "Monochrome evening tailoring.",
    eyebrow: "MEN'S EDIT",
    image: "/media/taarika-loom/male-black-kurta.webp",
    caption:
      "The Aarav Black Kurta Set brings clean minimal lines to festive nights.",
    format: "4:5",
    displayOrder: 5,
    objectPosition: "50% 15%",
  },
  {
    id: "t-post-3",
    type: "post",
    title: "Ceremonial heritage, tailored today.",
    eyebrow: "CEREMONIAL EDIT",
    image: "/media/taarika-loom/male-sherwani.webp",
    caption:
      "Architectural structure and timeless detail in the Raghav Ceremonial Sherwani.",
    format: "4:5",
    displayOrder: 6,
    objectPosition: "50% 15%",
  },
];

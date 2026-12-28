import { AtlasGatewayItem, NavLinkItem } from "@/types/brand";

export const atlasMeta = {
  name: "THE EVERYDAY ATLAS",
  tagline: "Different worlds. Distinct identities. Designed to be experienced.",
  description:
    "A curated collection of lifestyle brands, identities and digital experiences.",
  disclaimer:
    "An independent collection of fictional brand concepts created to demonstrate branding, website and content creative direction.",
};

export const atlasNav: NavLinkItem[] = [
  { label: "The Collection", href: "#collection" },
  { label: "About the Project", href: "#experience" },
];

export const atlasHeroMedia = {
  fashion: {
    src: "/media/taarika-loom/female-bridal-lehenga.webp",
    alt: "Contemporary Indian bridal lehenga representing Taarika Loom",
  },
  skincare: {
    src: "/media/ovelle-skin/vitamin-c-serum.webp",
    alt: "Minimalist Vitamin C Serum bottle representing Ovelle Skin",
  },
  footwear: {
    src: "/media/roveo/white-sneakers.webp",
    alt: "Crisp white low-top sneakers representing Roveo",
  },
  interiors: {
    src: "/media/niva-objects/vase.webp",
    alt: "Sculptural ceramic vase representing Niva Objects",
  },
};

export const atlasGateways: AtlasGatewayItem[] = [
  {
    id: "taarika",
    index: "01",
    name: "Taarika Loom",
    category: "Contemporary Indian Ethnic Fashion",
    tagline: "Tradition, reimagined for today.",
    philosophy:
      "Women's and men's Indian craftwear—bridal lehengas, silk sarees, anarkalis, sherwanis and tailored kurtas.",
    route: "/taarika-loom",
    image: "/media/taarika-loom/female-anarkali.webp",
    secondaryImage: "/media/taarika-loom/male-sherwani.webp",
    imageAlt: "Taarika Loom women's festive anarkali",
    secondaryImageAlt: "Taarika Loom men's ceremonial sherwani",
    accentHex: "#65243B",
    variant: "taarika",
  },
  {
    id: "ovelle",
    index: "02",
    name: "Ovelle Skin",
    category: "Modern Skincare & Haircare",
    tagline: "Less noise. More thoughtful skincare.",
    philosophy:
      "Calm, uncomplicated daily skin and hair essentials presented with clarity and honest descriptions.",
    route: "/ovelle-skin",
    image: "/media/ovelle-skin/face-cleanser.webp",
    secondaryImage: "/media/ovelle-skin/vitamin-c-serum.webp",
    imageAlt: "Ovelle Skin gentle daily face cleanser",
    secondaryImageAlt: "Ovelle Skin Vitamin C Serum bottle",
    accentHex: "#455B4A",
    variant: "ovelle",
  },
  {
    id: "roveo",
    index: "03",
    name: "Roveo",
    category: "Contemporary Footwear",
    tagline: "Made to move. Designed to stand out.",
    philosophy:
      "Expressive everyday sneakers, retro runners and chunky performance silhouettes built for shifting daily rhythms.",
    route: "/roveo",
    image: "/media/roveo/chunky-performance-sneakers.webp",
    secondaryImage: "/media/roveo/retro-running-sneakers.webp",
    imageAlt: "Roveo chunky performance sneakers",
    secondaryImageAlt: "Roveo retro running sneakers",
    accentHex: "#3859A5",
    variant: "roveo",
  },
  {
    id: "niva",
    index: "04",
    name: "Niva Objects",
    category: "Home Decor and Living",
    tagline: "Make space for beautiful everyday things.",
    philosophy:
      "Tactile ceramics, stone bowls, candle holders, lamps and quiet minimal objects for lived-in sanctuaries.",
    route: "/niva-objects",
    image: "/media/niva-objects/table-lamp.webp",
    secondaryImage: "/media/niva-objects/stone-bowl.webp",
    imageAlt: "Niva Objects sculptural table lamp",
    secondaryImageAlt: "Niva Objects carved stone bowl",
    accentHex: "#B7674A",
    variant: "niva",
  },
];

export const atlasCapabilities = [
  {
    index: "01",
    title: "Brand identity and visual direction",
    detail:
      "Distinct colour architectures, custom logos, typographic voices and graphic systems built from each category's cultural context.",
  },
  {
    index: "02",
    title: "Website strategy and user experience",
    detail:
      "Single-page editorial journeys designed around hierarchy, clear navigation and purposeful interactive moments.",
  },
  {
    index: "03",
    title: "Product presentation and storytelling",
    detail:
      "Structured data systems pairing realistic photography, material notes and accessible progressive disclosure.",
  },
  {
    index: "04",
    title: "Creative campaigns and photography",
    detail:
      "Art-directed lighting, believable environments and cohesive imagery tailored to each brand's audience.",
  },
  {
    index: "05",
    title: "Social media content and creative systems",
    detail:
      "Staggered 9:16 Reels and 4:5 Instagram feed systems extending every website directly into the scroll.",
  },
];

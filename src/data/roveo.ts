import { CollectionItem, NavLinkItem, ProductItem, SocialItem, StoryItem } from "@/types/brand";

export const roveoMeta = {
  id: "roveo" as const,
  name: "ROVEO",
  logo: "/media/roveo/roveo-logo.webp",
  tagline: "Made to move. Designed to stand out.",
  category: "Contemporary everyday footwear",
  description:
    "Footwear designed for everyday movement and individual expression.",
  instagramHandle: "@roveofootwear",
};

export const roveoNav: NavLinkItem[] = [
  { label: "New Drops", href: "#products" },
  { label: "Footwear", href: "#collections" },
  { label: "Our Story", href: "#statement" },
  { label: "The Roveo Edit", href: "#lookbook" },
];

export const roveoHero = {
  eyebrow: "DROP 04 · MOTION SERIES",
  headline: ["Find your pace.", "Make your move."],
  subcopy:
    "Footwear designed for everyday movement and individual expression.",
  primaryCta: { label: "Explore the collection", href: "#products" },
  secondaryCta: { label: "Why Roveo", href: "#statement" },
  image: "/media/roveo/chunky-performance-sneakers.webp",
  imageAlt: "Roveo chunky performance sneakers hero studio photograph",
};

export const roveoStatement = {
  heading: "Your pace. Your rules.",
  paragraphs: [
    "Your day is never just one thing. Different places. Different plans. Different versions of you.",
    "Roveo creates footwear designed to move between those moments. From everyday sneakers to bold performance silhouettes, comfort and personal style move together.",
  ],
  mantra: ["Own your pace.", "Find your form.", "Keep moving."],
};

export const roveoCollections: CollectionItem[] = [
  {
    id: "everyday-white",
    index: "01",
    title: "White Sneakers",
    description: "Clean minimalist low-top profiles for daily rotation.",
    image: "/media/roveo/white-sneakers.webp",
    imageAlt: "Roveo crisp white everyday sneakers",
    targetSection: "#products",
    shape: "slant",
  },
  {
    id: "streetwear-green",
    index: "02",
    title: "Casual Green",
    description: "Laid-back heritage green tones for relaxed weekends.",
    image: "/media/roveo/casual=sneakers-green.webp",
    imageAlt: "Roveo casual green sneakers",
    targetSection: "#products",
    shape: "rect",
  },
  {
    id: "stealth-black",
    index: "03",
    title: "Black Sneakers",
    description: "Sharp monochrome silhouettes built to pair anywhere.",
    image: "/media/roveo/black-sneakers.webp",
    imageAlt: "Roveo black sneakers",
    targetSection: "#products",
    shape: "circle",
  },
  {
    id: "retro-runners",
    index: "04",
    title: "Retro Runners",
    description: "Classic track-inspired silhouettes cut for modern streets.",
    image: "/media/roveo/retro-running-sneakers.webp",
    imageAlt: "Roveo retro running sneakers",
    targetSection: "#products",
    shape: "slant",
  },
];

export const roveoProducts: ProductItem[] = [
  {
    id: "white-sneakers",
    name: "Roveo Pace White Sneakers",
    category: "Everyday Sneakers",
    description:
      "A crisp minimalist white sneaker built around clean panelling and a balanced everyday sole.",
    price: 2499,
    currency: "INR",
    mainImage: "/media/roveo/white-sneakers.webp",
    galleryImages: ["/media/roveo/black-sneakers.webp"],
    imageAlt: "Roveo Pace White Sneakers",
    variants: ["Chalk White", "Off-White"],
    material: "Smooth synthetic leather concept",
    featured: true,
    displayOrder: 1,
    notes: [
      "Clean low-top daily rotation silhouette",
      "Tonal flat laces and cushioned collar",
      "Pairs effortlessly with denim, chinos or tailoring",
    ],
    badge: "01 · WHITE",
  },
  {
    id: "black-sneakers",
    name: "Roveo Stealth Black Sneakers",
    category: "Everyday Sneakers",
    description:
      "A sleek carbon-black sneaker crafted for understated monochrome outfits from studio hours to late evenings.",
    price: 2699,
    currency: "INR",
    mainImage: "/media/roveo/black-sneakers.webp",
    galleryImages: ["/media/roveo/white-sneakers.webp"],
    imageAlt: "Roveo Stealth Black Sneakers",
    variants: ["Carbon Black", "Graphite"],
    material: "Matte upper & sculpted rubber outsole concept",
    featured: true,
    displayOrder: 2,
    notes: [
      "Monochrome minimal aesthetic",
      "Supportive structured heel cup",
      "Easy wipe-clean surface finish",
    ],
    badge: "02 · BLACK",
  },
  {
    id: "casual-green-sneakers",
    name: "Roveo Drift Green Casual Sneakers",
    category: "Casual Sneakers",
    description:
      "Relaxed everyday sneakers anchored in expressive green panels for effortless off-duty style.",
    price: 2599,
    currency: "INR",
    mainImage: "/media/roveo/casual=sneakers-green.webp",
    galleryImages: ["/media/roveo/retro-running-sneakers.webp"],
    imageAlt: "Roveo Drift Green Casual Sneakers",
    variants: ["Forest Green", "Sage / Chalk"],
    material: "Textured suede-look overlays & canvas concept",
    featured: true,
    displayOrder: 3,
    notes: [
      "Statement earth-green colourway",
      "Heritage cupsole geometry",
      "Designed for casual everyday wear",
    ],
    badge: "03 · CASUAL",
  },
  {
    id: "chunky-performance-sneakers",
    name: "Roveo Tempo Chunky Performance",
    category: "Performance Series",
    description:
      "A sculptural chunky silhouette engineered with dynamic layered panels and bold contemporary volume.",
    price: 3299,
    currency: "INR",
    mainImage: "/media/roveo/chunky-performance-sneakers.webp",
    galleryImages: ["/media/roveo/retro-running-sneakers.webp"],
    imageAlt: "Roveo Tempo Chunky Performance Sneakers",
    variants: ["Chalk / Lime", "Multi-Panel"],
    material: "Open mesh & sculptural midsole concept",
    featured: true,
    displayOrder: 4,
    notes: [
      "Flagship chunky performance silhouette",
      "Multi-density geometric sole profile",
      "Breathable panelled upper construction",
    ],
    badge: "04 · PERFORMANCE",
  },
  {
    id: "retro-running-sneakers",
    name: "Roveo Stride Retro Runner",
    category: "Retro Runners",
    description:
      "Classic running proportions reimagined with crisp modern lines, layered textures and everyday wearability.",
    price: 2999,
    currency: "INR",
    mainImage: "/media/roveo/retro-running-sneakers.webp",
    galleryImages: ["/media/roveo/chunky-performance-sneakers.webp"],
    imageAlt: "Roveo Stride Retro Running Sneakers",
    variants: ["Retro Multi", "Cobalt / Chalk"],
    material: "Mesh, suede-look trim & EVA-style sole concept",
    featured: true,
    displayOrder: 5,
    notes: [
      "Track-inspired vintage runner profile",
      "Balanced cushioning geometry",
      "Standout colour-blocked styling",
    ],
    badge: "05 · RETRO",
  },
];

export const roveoDesignPhilosophy: StoryItem[] = [
  {
    id: "silhouette",
    index: "01",
    title: "Silhouette",
    description:
      "From crisp low-tops to chunky performance profiles, every pair carries a sharp outline.",
    image: "/media/roveo/chunky-performance-sneakers.webp",
    imageAlt: "Sculptural chunky sneaker profile",
  },
  {
    id: "material",
    index: "02",
    title: "Material",
    description:
      "Layered mesh, matte overlays, clean stitching and textured outsoles engineered for contrast.",
    image: "/media/roveo/retro-running-sneakers.webp",
    imageAlt: "Retro runner material texture",
  },
  {
    id: "versatility",
    index: "03",
    title: "Everyday versatility",
    description:
      "Neutral white and black staples paired with expressive green and retro colourways.",
    image: "/media/roveo/white-sneakers.webp",
    imageAlt: "Minimalist white sneakers",
  },
];

export const roveoScenes = [
  {
    id: "commute",
    index: "01",
    title: "The everyday commute",
    subtitle: "Paired with White & Black Sneakers",
    image: "/media/roveo/white-sneakers.webp",
    alt: "Roveo white sneakers for everyday commute",
  },
  {
    id: "weekend",
    index: "02",
    title: "The weekend escape",
    subtitle: "Paired with Drift Green Casual Sneakers",
    image: "/media/roveo/casual=sneakers-green.webp",
    alt: "Roveo green casual sneakers for weekend styling",
  },
  {
    id: "afterhours",
    index: "03",
    title: "The after-hours plan",
    subtitle: "Paired with Stealth Black Sneakers",
    image: "/media/roveo/black-sneakers.webp",
    alt: "Roveo black sneakers for evening plans",
  },
];

export const roveoSocial: SocialItem[] = [
  {
    id: "r-reel-1",
    type: "reel",
    title: "One white sneaker. Three outfits.",
    eyebrow: "REEL 01 · ROTATION",
    image: "/media/roveo/white-sneakers.webp",
    caption:
      "Wide trousers, denim or sharp monochrome—Pace White anchors every day cleanly.",
    format: "9:16",
    displayOrder: 1,
    duration: "0:27",
  },
  {
    id: "r-reel-2",
    type: "reel",
    title: "A closer look at Tempo Performance.",
    eyebrow: "REEL 02 · DETAIL",
    image: "/media/roveo/chunky-performance-sneakers.webp",
    caption: "Bold volume, layered panels and dynamic sole structure from Drop 04.",
    format: "9:16",
    displayOrder: 2,
    duration: "0:31",
  },
  {
    id: "r-reel-3",
    type: "reel",
    title: "Meet the green casual drop.",
    eyebrow: "REEL 03 · NEW DROP",
    image: "/media/roveo/casual=sneakers-green.webp",
    caption: "Fresh heritage green tones made to lift everyday neutral fits.",
    format: "9:16",
    displayOrder: 3,
    duration: "0:38",
  },
  {
    id: "r-post-1",
    type: "post",
    title: "Retro Runner energy.",
    eyebrow: "TRACK ARCHIVE",
    image: "/media/roveo/retro-running-sneakers.webp",
    caption: "Classic running roots updated for city pavement.",
    format: "4:5",
    displayOrder: 4,
  },
  {
    id: "r-post-2",
    type: "post",
    title: "All-black essentials.",
    eyebrow: "STEALTH EDIT",
    image: "/media/roveo/black-sneakers.webp",
    caption: "Clean monochrome lines ready for workdays and late plans.",
    format: "4:5",
    displayOrder: 5,
  },
  {
    id: "r-post-3",
    type: "post",
    title: "Built for daily pace.",
    eyebrow: "STYLING EDIT",
    image: "/media/roveo/chunky-performance-sneakers.webp",
    caption: "Five contemporary silhouettes. One expressive rotation.",
    format: "4:5",
    displayOrder: 6,
  },
];

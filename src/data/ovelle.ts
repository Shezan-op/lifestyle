import { NavLinkItem, RoutineStepItem, SocialItem, StoryItem } from "@/types/brand";

export interface OvelleReview {
  id: string;
  author: string;
  rating: number;
  text: string;
  productName: string;
  productId: string;
}

export interface OvelleProduct {
  id: string;
  name: string;
  category: string;
  description: string;
  price: number;
  currency: "INR";
  image: string;
  imageAlt: string;
  gallery: string[];
  rating: number;
  reviewCount: number;
  texture: string;
  routineStep: string;
  ingredients: string[];
  howToUse: string[];
  sampleReviews: OvelleReview[];
  relatedIds: string[];
  displayOrder: number;
}

export const ovelleConfig = {
  /**
   * Optional purchase destination URL. Leave blank to display an honest portfolio
   * notice on BUY NOW clicks rather than sending visitors to a fake checkout.
   */
  purchaseBaseUrl: "",
  brandName: "OVELLE SKIN",
  tagline: "Less noise. More thoughtful skincare.",
  instagramHandle: "@ovelleskin",
};

export const ovelleMeta = {
  id: "ovelle" as const,
  name: "OVELLE SKIN",
  logo: "/media/ovelle-skin/ovelle-logo.webp",
  tagline: "Less noise. More thoughtful skincare.",
  category: "Modern botanical skincare",
  description:
    "Thoughtfully presented skincare essentials for a simpler, more considered routine.",
  instagramHandle: "@ovelleskin",
};

export const ovelleNav: NavLinkItem[] = [
  { label: "The Essentials", href: "#arc-hero" },
  { label: "Our Philosophy", href: "#philosophy" },
  { label: "The Routine", href: "#routine" },
  { label: "Ingredients", href: "#ingredients" },
  { label: "Reviews", href: "#reviews" },
];

export const ovelleProducts: OvelleProduct[] = [
  {
    id: "melt-daily-cleanser",
    name: "Melt Daily Cleanser",
    category: "Step 01 · Cleanse",
    description: "A gentle everyday cleansing essential for a fresh-feeling start.",
    price: 699,
    currency: "INR",
    image: "/media/ovelle-skin/face-cleanser.webp",
    imageAlt: "Melt Daily Cleanser in minimalist Ovelle bottle",
    gallery: [
      "/media/ovelle-skin/face-cleanser.webp",
      "/media/ovelle-skin/face-toner.webp",
    ],
    rating: 4.8,
    reviewCount: 142,
    texture: "Soft low-foam gel",
    routineStep: "Morning & Evening · Step 01",
    ingredients: ["Glycerin", "Centella asiatica extract", "Mild plant glucosides"],
    howToUse: [
      "Dampen face with lukewarm water.",
      "Massage one to two pumps gently across skin for 30–45 seconds.",
      "Rinse thoroughly and pat dry with a soft towel.",
    ],
    sampleReviews: [
      { id: "r1a", author: "Ananya M.", rating: 5, text: "Feels calm and never tight after washing—exactly what a daily cleanser should feel like.", productName: "Melt Daily Cleanser", productId: "melt-daily-cleanser" },
      { id: "r1b", author: "Rhea S.", rating: 5, text: "Simple texture, clean rinse, looks peaceful on the bathroom shelf.", productName: "Melt Daily Cleanser", productId: "melt-daily-cleanser" },
      { id: "r1c", author: "Devika K.", rating: 4, text: "Concept profile feels super gentle and uncomplicated for morning routines.", productName: "Melt Daily Cleanser", productId: "melt-daily-cleanser" },
    ],
    relatedIds: ["calm-reset-toner", "dewline-hydrating-serum", "cloud-veil-moisturiser"],
    displayOrder: 1,
  },
  {
    id: "dewline-hydrating-serum",
    name: "Dewline Hydrating Serum",
    category: "Step 02 · Hydrate",
    description: "A lightweight hydration-focused serum for a comfortable everyday routine.",
    price: 1099,
    currency: "INR",
    image: "/media/ovelle-skin/vitamin-c-serum.webp",
    imageAlt: "Dewline Hydrating Serum dropper bottle",
    gallery: [
      "/media/ovelle-skin/vitamin-c-serum.webp",
      "/media/ovelle-skin/mositurizer.webp",
    ],
    rating: 4.8,
    reviewCount: 124,
    texture: "Fluid water-gel serum",
    routineStep: "Morning & Evening · Step 02",
    ingredients: ["Hyaluronic acid", "Niacinamide", "Botanical glycerin"],
    howToUse: [
      "Apply 2–3 drops onto slightly damp cleansed skin.",
      "Press gently across cheeks, forehead and neck.",
      "Follow immediately with moisturiser to lock in comfort.",
    ],
    sampleReviews: [
      { id: "r2a", author: "Meera T.", rating: 5, text: "Weightless slip that disappears cleanly before sunscreen.", productName: "Dewline Hydrating Serum", productId: "dewline-hydrating-serum" },
      { id: "r2b", author: "Kavya N.", rating: 5, text: "The bottle design and calm hydration positioning feel really thoughtful.", productName: "Dewline Hydrating Serum", productId: "dewline-hydrating-serum" },
      { id: "r2c", author: "Ishaan R.", rating: 4, text: "Easy step-two staple without sticky residue.", productName: "Dewline Hydrating Serum", productId: "dewline-hydrating-serum" },
    ],
    relatedIds: ["melt-daily-cleanser", "cloud-veil-moisturiser", "dayform-spf-50"],
    displayOrder: 2,
  },
  {
    id: "cloud-veil-moisturiser",
    name: "Cloud Veil Moisturiser",
    category: "Step 03 · Moisturise",
    description: "A comforting moisturiser designed to complete your daily skincare routine.",
    price: 899,
    currency: "INR",
    image: "/media/ovelle-skin/mositurizer.webp",
    imageAlt: "Cloud Veil Moisturiser jar",
    gallery: [
      "/media/ovelle-skin/mositurizer.webp",
      "/media/ovelle-skin/repair-cream.webp",
    ],
    rating: 4.7,
    reviewCount: 98,
    texture: "Airy whipped cream-gel",
    routineStep: "Morning & Evening · Step 03",
    ingredients: ["Ceramides", "Squalane", "Soothing oat extract"],
    howToUse: [
      "Take a pearl-sized amount onto clean fingertips.",
      "Smooth evenly over face and neck after serum.",
      "In the morning, follow with Dayform SPF 50.",
    ],
    sampleReviews: [
      { id: "r3a", author: "Nandini P.", rating: 5, text: "Soft, cushioned finish without feeling heavy in warm weather.", productName: "Cloud Veil Moisturiser", productId: "cloud-veil-moisturiser" },
      { id: "r3b", author: "Sana D.", rating: 5, text: "Pairs naturally over lightweight serums.", productName: "Cloud Veil Moisturiser", productId: "cloud-veil-moisturiser" },
      { id: "r3c", author: "Tanya V.", rating: 4, text: "Love the calm cream jar aesthetic and minimal ingredient focus.", productName: "Cloud Veil Moisturiser", productId: "cloud-veil-moisturiser" },
    ],
    relatedIds: ["dewline-hydrating-serum", "dayform-spf-50", "soft-muse-night-cream"],
    displayOrder: 3,
  },
  {
    id: "dayform-spf-50",
    name: "Dayform SPF 50 Sunscreen",
    category: "Step 03 · Protect",
    description: "An everyday sun-care essential designed for daily application.",
    price: 999,
    currency: "INR",
    image: "/media/ovelle-skin/sunscreen.webp",
    imageAlt: "Dayform SPF 50 Sunscreen tube",
    gallery: [
      "/media/ovelle-skin/sunscreen.webp",
      "/media/ovelle-skin/mositurizer.webp",
    ],
    rating: 4.9,
    reviewCount: 168,
    texture: "Silky fluid lotion",
    routineStep: "Morning · Final Step",
    ingredients: ["Daily fluid UV-filter concept", "Niacinamide", "Aloe leaf water"],
    howToUse: [
      "Use as the final step of your morning skincare routine.",
      "Apply two finger-lengths evenly over face, ears and neck.",
      "Reapply as needed during extended daylight exposure.",
    ],
    sampleReviews: [
      { id: "r4a", author: "Aisha L.", rating: 5, text: "Makes the final morning step feel effortless instead of a chore.", productName: "Dayform SPF 50 Sunscreen", productId: "dayform-spf-50" },
      { id: "r4b", author: "Rohan G.", rating: 5, text: "Clean packaging and easy everyday lotion concept.", productName: "Dayform SPF 50 Sunscreen", productId: "dayform-spf-50" },
      { id: "r4c", author: "Shruti B.", rating: 5, text: "Thoughtful positioning—simple, calm and modern.", productName: "Dayform SPF 50 Sunscreen", productId: "dayform-spf-50" },
    ],
    relatedIds: ["cloud-veil-moisturiser", "melt-daily-cleanser", "dewline-hydrating-serum"],
    displayOrder: 4,
  },
  {
    id: "botanic-glow-oil",
    name: "Botanic Glow Face Oil",
    category: "Evening Ritual · Nourish",
    description: "A nourishing facial oil concept for a thoughtful evening ritual.",
    price: 1299,
    currency: "INR",
    image: "/media/ovelle-skin/hair-conditioner.webp",
    imageAlt: "Botanic Glow Face Oil concept bottle",
    gallery: [
      "/media/ovelle-skin/hair-conditioner.webp",
      "/media/ovelle-skin/vitamin-c-serum.webp",
    ],
    rating: 4.7,
    reviewCount: 76,
    texture: "Lightweight botanical dry oil",
    routineStep: "Evening · Final Seal",
    ingredients: ["Jojoba seed oil", "Rosehip oil", "Vitamin E"],
    howToUse: [
      "Warm two to three drops between your palms.",
      "Press gently over moisturiser as the final evening step.",
      "Pause briefly and breathe in the quiet ritual.",
    ],
    sampleReviews: [
      { id: "r5a", author: "Priya J.", rating: 5, text: "Feels like a quiet spa minute at the end of a busy week.", productName: "Botanic Glow Face Oil", productId: "botanic-glow-oil" },
      { id: "r5b", author: "Simran H.", rating: 5, text: "Lovely botanical story and understated bottle styling.", productName: "Botanic Glow Face Oil", productId: "botanic-glow-oil" },
      { id: "r5c", author: "Neha C.", rating: 4, text: "A thoughtful evening finishing touch concept.", productName: "Botanic Glow Face Oil", productId: "botanic-glow-oil" },
    ],
    relatedIds: ["soft-muse-night-cream", "calm-reset-toner", "pure-balance-mask"],
    displayOrder: 5,
  },
  {
    id: "calm-reset-toner",
    name: "Calm Reset Toner",
    category: "Post-Cleanse · Prep",
    description: "A refreshing toner concept for a simple post-cleansing step.",
    price: 799,
    currency: "INR",
    image: "/media/ovelle-skin/face-toner.webp",
    imageAlt: "Calm Reset Toner minimalist bottle",
    gallery: [
      "/media/ovelle-skin/face-toner.webp",
      "/media/ovelle-skin/face-cleanser.webp",
    ],
    rating: 4.6,
    reviewCount: 84,
    texture: "Cooling botanical water",
    routineStep: "Morning & Evening · Post-Cleanse",
    ingredients: ["Centella asiatica", "Chamomile water", "Panthenol"],
    howToUse: [
      "Pour a few drops into clean palms right after cleansing.",
      "Pat softly across face without rubbing.",
      "Proceed directly to Dewline Hydrating Serum.",
    ],
    sampleReviews: [
      { id: "r6a", author: "Diya R.", rating: 5, text: "Refreshing post-cleanse step that keeps the routine featherlight.", productName: "Calm Reset Toner", productId: "calm-reset-toner" },
      { id: "r6b", author: "Aditi W.", rating: 4, text: "Simple, calm concept with clear usage notes.", productName: "Calm Reset Toner", productId: "calm-reset-toner" },
      { id: "r6c", author: "Vikram S.", rating: 5, text: "Clean bottle silhouette fits right into a minimal shelf.", productName: "Calm Reset Toner", productId: "calm-reset-toner" },
    ],
    relatedIds: ["melt-daily-cleanser", "dewline-hydrating-serum", "pure-balance-mask"],
    displayOrder: 6,
  },
  {
    id: "soft-muse-night-cream",
    name: "Soft Muse Night Cream",
    category: "Evening · Restore",
    description: "A rich evening moisturiser concept for a comfortable nighttime routine.",
    price: 1199,
    currency: "INR",
    image: "/media/ovelle-skin/repair-cream.webp",
    imageAlt: "Soft Muse Night Cream jar",
    gallery: [
      "/media/ovelle-skin/repair-cream.webp",
      "/media/ovelle-skin/mositurizer.webp",
    ],
    rating: 4.9,
    reviewCount: 113,
    texture: "Velvety rich cocoon cream",
    routineStep: "Evening · Step 03",
    ingredients: ["Ceramides", "Shea butter concept", "Botanical squalane"],
    howToUse: [
      "Scoop a small amount after evening serum.",
      "Smooth gently across cheeks, jawline and neck.",
      "Let settle naturally before sleep.",
    ],
    sampleReviews: [
      { id: "r7a", author: "Kritika A.", rating: 5, text: "Lush yet calm—feels tailored for slow evening wind-downs.", productName: "Soft Muse Night Cream", productId: "soft-muse-night-cream" },
      { id: "r7b", author: "Mira P.", rating: 5, text: "The forest green and cream packaging palette is gorgeous.", productName: "Soft Muse Night Cream", productId: "soft-muse-night-cream" },
      { id: "r7c", author: "Radha K.", rating: 5, text: "A thoughtful night cream concept without overwhelming claims.", productName: "Soft Muse Night Cream", productId: "soft-muse-night-cream" },
    ],
    relatedIds: ["botanic-glow-oil", "cloud-veil-moisturiser", "dewline-hydrating-serum"],
    displayOrder: 7,
  },
  {
    id: "pure-balance-mask",
    name: "Pure Balance Face Mask",
    category: "Weekly Ritual · Reset",
    description: "A weekly skincare ritual designed to make self-care feel intentional.",
    price: 899,
    currency: "INR",
    image: "/media/ovelle-skin/hair-shampoo.webp",
    imageAlt: "Pure Balance Face Mask vessel",
    gallery: [
      "/media/ovelle-skin/hair-shampoo.webp",
      "/media/ovelle-skin/face-cleanser.webp",
    ],
    rating: 4.8,
    reviewCount: 91,
    texture: "Soft whipped clay-cream",
    routineStep: "1–2× Weekly · Reset Ritual",
    ingredients: ["Kaolin clay concept", "Centella asiatica", "Glycerin"],
    howToUse: [
      "Smooth an even layer onto clean, dry skin once or twice weekly.",
      "Leave on for 8–10 quiet minutes.",
      "Rinse gently with lukewarm water and follow with moisturiser.",
    ],
    sampleReviews: [
      { id: "r8a", author: "Tara D.", rating: 5, text: "Turns Sunday evenings into a calm ten-minute pause.", productName: "Pure Balance Face Mask", productId: "pure-balance-mask" },
      { id: "r8b", author: "Aarohi V.", rating: 5, text: "Love how cohesive all eight vessels look together in the arc.", productName: "Pure Balance Face Mask", productId: "pure-balance-mask" },
      { id: "r8c", author: "Nikhil M.", rating: 4, text: "Clean concept and clear step-by-step instructions.", productName: "Pure Balance Face Mask", productId: "pure-balance-mask" },
    ],
    relatedIds: ["melt-daily-cleanser", "calm-reset-toner", "soft-muse-night-cream"],
    displayOrder: 8,
  },
];

export const ovellePhilosophy = {
  heading: "Skincare should feel simpler.",
  intro:
    "Too many trends. Too many conflicting routines. Ovelle Skin focuses on calm, uncomplicated essentials designed to bring clarity back to everyday care.",
  pillars: [
    {
      index: "01",
      title: "Thoughtful essentials.",
      description: "Eight focused staples covering morning clarity and calm evening rituals.",
    },
    {
      index: "02",
      title: "Clear routines.",
      description: "Simple language explaining what each product is and where it fits.",
    },
    {
      index: "03",
      title: "Everyday consistency.",
      description: "Manageable daily care beats chasing every passing trend.",
    },
  ],
};

export const ovelleRoutineSteps: RoutineStepItem[] = [
  {
    id: "step-cleanse",
    stepNumber: "01",
    stage: "Cleanse",
    title: "Begin with a calm reset.",
    summary:
      "Wash away the day with Melt Daily Cleanser, then lightly prep with Calm Reset Toner.",
    timeOfDay: "AM + PM",
    productIds: ["melt-daily-cleanser", "calm-reset-toner"],
    image: "/media/ovelle-skin/face-cleanser.webp",
    imageAlt: "Melt Daily Cleanser bottle",
  },
  {
    id: "step-hydrate",
    stepNumber: "02",
    stage: "Hydrate",
    title: "Layer quiet comfort.",
    summary:
      "Press Dewline Hydrating Serum onto damp skin to maintain light, breathable hydration.",
    timeOfDay: "AM + PM",
    productIds: ["dewline-hydrating-serum"],
    image: "/media/ovelle-skin/vitamin-c-serum.webp",
    imageAlt: "Dewline Hydrating Serum bottle",
  },
  {
    id: "step-protect",
    stepNumber: "03",
    stage: "Protect",
    title: "Seal in everyday care.",
    summary:
      "Follow with Cloud Veil Moisturiser (or Soft Muse at night), and finish mornings with Dayform SPF 50.",
    timeOfDay: "AM (SPF) + PM",
    productIds: ["cloud-veil-moisturiser", "dayform-spf-50", "soft-muse-night-cream"],
    image: "/media/ovelle-skin/sunscreen.webp",
    imageAlt: "Dayform SPF 50 Sunscreen tube",
  },
];

export const ovelleIngredients: StoryItem[] = [
  {
    id: "niacinamide",
    index: "01",
    title: "Niacinamide",
    description:
      "A familiar form of vitamin B3 widely explored in everyday routines for balanced-looking skin.",
    image: "/media/ovelle-skin/vitamin-c-serum.webp",
    imageAlt: "Serum vessel showcasing niacinamide concept",
  },
  {
    id: "hyaluronic-acid",
    index: "02",
    title: "Hyaluronic acid",
    description:
      "A classic humectant known for drawing surface moisture and lending serums their soft slip.",
    image: "/media/ovelle-skin/face-toner.webp",
    imageAlt: "Toner bottle showcasing hydration concept",
  },
  {
    id: "ceramides",
    index: "03",
    title: "Ceramides",
    description:
      "Lipids naturally present in the skin barrier, commonly included in comforting moisturisers.",
    image: "/media/ovelle-skin/repair-cream.webp",
    imageAlt: "Night cream showcasing ceramides concept",
  },
  {
    id: "centella",
    index: "04",
    title: "Centella asiatica",
    description:
      "A timeless botanical leaf extract celebrated for its calm, gentle place in modern skincare.",
    image: "/media/ovelle-skin/face-cleanser.webp",
    imageAlt: "Cleanser bottle showcasing botanical extract concept",
  },
];

export const ovelleTextures = [
  {
    id: "tex-1",
    title: "Serum droplets",
    subtitle: "Weightless water-gel slip",
    image: "/media/ovelle-skin/vitamin-c-serum.webp",
    alt: "Dewline serum bottle",
  },
  {
    id: "tex-2",
    title: "Cream textures",
    subtitle: "Whipped velvet comfort",
    image: "/media/ovelle-skin/mositurizer.webp",
    alt: "Cloud Veil Moisturiser jar",
  },
  {
    id: "tex-3",
    title: "Cleanser gel",
    subtitle: "Soft low-foam wash",
    image: "/media/ovelle-skin/face-cleanser.webp",
    alt: "Melt Daily Cleanser bottle",
  },
  {
    id: "tex-4",
    title: "Sunscreen lotion",
    subtitle: "Fluid everyday finish",
    image: "/media/ovelle-skin/sunscreen.webp",
    alt: "Dayform SPF 50 tube",
  },
];

export const ovelleWhyPillars = [
  {
    index: "01",
    statement: "Fewer steps, chosen with intention.",
    note: "Eight cohesive essentials replace cluttered multi-shelf routines.",
  },
  {
    index: "02",
    statement: "Calm language over loud hype.",
    note: "Clear educational descriptions without exaggerated promises.",
  },
  {
    index: "03",
    statement: "Designed to live beautifully on your shelf.",
    note: "Deep forest green, sage and warm ivory packaging built as one family.",
  },
];

export const ovelleTestimonials: OvelleReview[] = [
  {
    id: "t1",
    author: "Ananya M.",
    rating: 5,
    text: "Switching to three calm steps made my mornings genuinely peaceful. Melt Daily Cleanser and Dewline Serum feel effortless together.",
    productName: "Melt Daily Cleanser",
    productId: "melt-daily-cleanser",
  },
  {
    id: "t2",
    author: "Aisha L.",
    rating: 5,
    text: "Everything feels cohesive—no harsh packaging, no loud claims, just a thoughtful everyday ritual that makes sense.",
    productName: "Dayform SPF 50 Sunscreen",
    productId: "dayform-spf-50",
  },
  {
    id: "t3",
    author: "Kritika A.",
    rating: 5,
    text: "Soft Muse Night Cream feels like a quiet reward at the end of long days. Love the botanical green identity.",
    productName: "Soft Muse Night Cream",
    productId: "soft-muse-night-cream",
  },
  {
    id: "t4",
    author: "Meera T.",
    rating: 4,
    text: "The drag-up details and step-by-step usage notes make discovering a routine calm and intuitive.",
    productName: "Dewline Hydrating Serum",
    productId: "dewline-hydrating-serum",
  },
];

export const ovelleSocial: SocialItem[] = [
  {
    id: "o-reel-1",
    type: "reel",
    title: "A simple morning skincare routine.",
    eyebrow: "REEL 01 · ROUTINE",
    image: "/media/ovelle-skin/face-cleanser.webp",
    caption: "Cleanse, hydrate, moisturise, protect—four calm minutes before the day gets loud.",
    format: "9:16",
    displayOrder: 1,
    duration: "0:32",
  },
  {
    id: "o-reel-2",
    type: "reel",
    title: "Meet the eight Ovelle essentials.",
    eyebrow: "REEL 02 · ORBIT",
    image: "/media/ovelle-skin/vitamin-c-serum.webp",
    caption: "From Melt Daily Cleanser to Pure Balance Face Mask, every piece fits naturally into daily care.",
    format: "9:16",
    displayOrder: 2,
    duration: "0:38",
  },
  {
    id: "o-reel-3",
    type: "reel",
    title: "A closer look at skincare textures.",
    eyebrow: "REEL 03 · TEXTURES",
    image: "/media/ovelle-skin/repair-cream.webp",
    caption: "Airy gels, velvety creams and calming botanical waters.",
    format: "9:16",
    displayOrder: 3,
    duration: "0:29",
  },
  {
    id: "o-post-1",
    type: "post",
    title: "Ingredient spotlight: Centella.",
    eyebrow: "INGREDIENT SPOTLIGHT",
    image: "/media/ovelle-skin/face-toner.webp",
    caption: "Educational notes on the botanicals and hydrators behind the Ovelle collection.",
    format: "4:5",
    displayOrder: 4,
  },
  {
    id: "o-post-2",
    type: "post",
    title: "Meet Cloud Veil Moisturiser.",
    eyebrow: "PRODUCT INTRO",
    image: "/media/ovelle-skin/mositurizer.webp",
    caption: "A comforting everyday staple crafted to finish your morning or evening routine.",
    format: "4:5",
    displayOrder: 5,
  },
  {
    id: "o-post-3",
    type: "post",
    title: "Three steps. A little more clarity.",
    eyebrow: "ROUTINE GUIDE",
    image: "/media/ovelle-skin/sunscreen.webp",
    caption: "Cleanse gently, hydrate lightly, and finish every morning with Dayform SPF 50.",
    format: "4:5",
    displayOrder: 6,
  },
];

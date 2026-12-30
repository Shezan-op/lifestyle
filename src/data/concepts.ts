export interface BrandConceptConfig {
  id: "atlas" | "taarika" | "ovelle" | "roveo" | "niva";
  brandName: string;
  domainUrl: string;
  previewImage: string;
  previewAlt: string;
  seoQuery: string;
  seoTitle: string;
  seoDesc: string;
  seoLinks: string[];
  calendar: { day: string; format: string; topic: string; image: string }[];
  swatches: { name: string; hex: string }[];
  fontLabel: string;
  fontNote: string;
  waMessages: { from: "in" | "out"; text: string; time: string }[];
  gbpBeforeTitle: string;
  gbpAfterTitle: string;
  gbpAfterSub: string;
}

export const brandConcepts: Record<BrandConceptConfig["id"], BrandConceptConfig> = {
  atlas: {
    id: "atlas",
    brandName: "The Everyday Atlas",
    domainUrl: "theeverydayatlas.com",
    previewImage: "/media/taarika-loom/female-bridal-lehenga.webp",
    previewAlt: "The Everyday Atlas flagship preview",
    seoQuery: "lifestyle brand design studio portfolio",
    seoTitle: "The Everyday Atlas — Multi-Brand Creative Direction & Web Portfolio",
    seoDesc:
      "Explore four distinct lifestyle brands built with custom identities, interactive websites, SEO architecture, and social systems.",
    seoLinks: ["Taarika Loom ›", "Ovelle Skin ›", "Roveo ›", "Niva Objects ›"],
    calendar: [
      { day: "Mon", format: "Case Study", topic: "Brand palette breakdown", image: "/media/taarika-loom/female-anarkali.webp" },
      { day: "Tue", format: "Motion Reel", topic: "Interactive hero walkthrough", image: "/media/ovelle-skin/vitamin-c-serum.webp" },
      { day: "Thu", format: "Carousel", topic: "Typography & visual system", image: "/media/roveo/chunky-performance-sneakers.webp" },
      { day: "Sat", format: "Behind the Scenes", topic: "Asset & layout direction", image: "/media/niva-objects/vase.webp" },
      { day: "Sun", format: "Atlas Note", topic: "Quarterly portfolio digest", image: "/media/taarika-loom/male-sherwani.webp" },
    ],
    swatches: [
      { name: "Parchment", hex: "#F1EBDD" },
      { name: "Charcoal", hex: "#25251F" },
      { name: "Terracotta", hex: "#A65E43" },
      { name: "Olive", hex: "#9A9D82" },
    ],
    fontLabel: "Cormorant",
    fontNote:
      "Editorial serif headlines paired with clean DM Sans body typography for publication-grade clarity.",
    waMessages: [
      { from: "in", text: "Hi! We love The Everyday Atlas. Can you build a custom brand website like this for our business?", time: "9:42 PM" },
      { from: "out", text: "Hello! Thank you for reaching out. We would love to explore a custom identity and web experience for your brand.", time: "9:42 PM" },
      { from: "in", text: "Would this week work for a quick discovery call?", time: "9:44 PM" },
      { from: "out", text: "Yes — we've reserved a slot and will send a calendar note with our creative brief beforehand.", time: "Next day · 10:00 AM" },
    ],
    gbpBeforeTitle: "design agency",
    gbpAfterTitle: "The Everyday Atlas Studio",
    gbpAfterSub: "Verified creative studio · Portfolio & brand inquiries",
  },
  taarika: {
    id: "taarika",
    brandName: "Taarika Loom",
    domainUrl: "taarikaloom.com/season-04",
    previewImage: "/media/taarika-loom/female-bridal-lehenga.webp",
    previewAlt: "Taarika Loom flagship preview",
    seoQuery: "contemporary indian ethnic wear boutique",
    seoTitle: "Taarika Loom — Contemporary Indian Fashion for Women & Men",
    seoDesc:
      "Discover bridal lehengas, emerald silk sarees, festive anarkalis, sherwanis and modern kurtas rooted in craft.",
    seoLinks: ["Women's Edit ›", "Men's Sherwanis ›", "Bridal Appointments ›", "Craft Story ›"],
    calendar: [
      { day: "Mon", format: "Editorial Still", topic: "Zoya bridal border close-up", image: "/media/taarika-loom/female-bridal-lehenga.webp" },
      { day: "Tue", format: "Story Poll", topic: "Wine vs emerald drape choice", image: "/media/taarika-loom/female-silk-saree-green.webp" },
      { day: "Thu", format: "Styling Reel", topic: "One kurta, three occasions", image: "/media/taarika-loom/male-black-kurta.webp" },
      { day: "Sat", format: "Lookbook Set", topic: "Men's festive kurta edit", image: "/media/taarika-loom/male-kurta-dhoti.webp" },
      { day: "Sun", format: "Craft Note", topic: "Behind the woven zari trim", image: "/media/taarika-loom/female-anarkali.webp" },
    ],
    swatches: [
      { name: "Burgundy", hex: "#581B2A" },
      { name: "Deep Wine", hex: "#3F111F" },
      { name: "Antique Gold", hex: "#B18A42" },
      { name: "Warm Ivory", hex: "#F5EFE3" },
    ],
    fontLabel: "Cormorant",
    fontNote:
      "Classical burgundy serif headings paired with warm DM Sans body copy and antique-gold stitching rules.",
    waMessages: [
      { from: "in", text: "Hello, I saw the Zoya Bridal Lehenga in your hero carousel. Is custom sizing available?", time: "8:15 PM" },
      { from: "out", text: "Namaste! Yes, Zoya Bridal Lehenga supports tailored sizing consultations. Would you prefer Saturday afternoon?", time: "8:15 PM" },
      { from: "in", text: "Saturday 4 PM works wonderfully.", time: "8:18 PM" },
      { from: "out", text: "Confirmed for Saturday at 4:00 PM — we'll share fabric notes and studio directions in the morning.", time: "Next day · 9:30 AM" },
    ],
    gbpBeforeTitle: "ethnic wear shop",
    gbpAfterTitle: "Taarika Loom Atelier",
    gbpAfterSub: "Verified ethnic couture · Women & Men · Private fittings",
  },
  ovelle: {
    id: "ovelle",
    brandName: "Ovelle Skin",
    domainUrl: "ovelleskin.com/essentials",
    previewImage: "/media/ovelle-skin/vitamin-c-serum.webp",
    previewAlt: "Ovelle Skin flagship preview",
    seoQuery: "minimalist botanical skincare routine",
    seoTitle: "Ovelle Skin — Less Noise. More Thoughtful Skincare.",
    seoDesc:
      "Eight calm daily skincare essentials covering cleansing, hydration, barrier moisturisers, and everyday SPF.",
    seoLinks: ["Daily Routine ›", "Ingredient Glossary ›", "All 8 Essentials ›", "Skin Diary ›"],
    calendar: [
      { day: "Mon", format: "Ingredient Post", topic: "Centella asiatica explained", image: "/media/ovelle-skin/face-toner.webp" },
      { day: "Tue", format: "Morning Reel", topic: "Three-step calm routine", image: "/media/ovelle-skin/face-cleanser.webp" },
      { day: "Thu", format: "Texture Study", topic: "Dewline serum drop macro", image: "/media/ovelle-skin/vitamin-c-serum.webp" },
      { day: "Sat", format: "Community Q&A", topic: "How much SPF to apply", image: "/media/ovelle-skin/sunscreen.webp" },
      { day: "Sun", format: "Ritual Note", topic: "Evening barrier wind-down", image: "/media/ovelle-skin/repair-cream.webp" },
    ],
    swatches: [
      { name: "Forest Green", hex: "#073B2C" },
      { name: "Botanical", hex: "#052F24" },
      { name: "Sage Green", hex: "#879D72" },
      { name: "Warm Ivory", hex: "#F5F2E9" },
    ],
    fontLabel: "Cormorant",
    fontNote:
      "Calm botanical serif headings matched with crisp Manrope labels for effortless ingredient readability.",
    waMessages: [
      { from: "in", text: "Hi Ovelle! Which serum pairs best after Melt Daily Cleanser?", time: "9:05 PM" },
      { from: "out", text: "Hello! Dewline Hydrating Serum layers beautifully on damp skin right after cleansing, followed by Cloud Veil.", time: "9:05 PM" },
      { from: "in", text: "Thanks! Should I use SPF over it every morning?", time: "9:07 PM" },
      { from: "out", text: "Yes — finish every morning routine with Dayform SPF 50. Let us know if you'd like the full 3-step card.", time: "9:08 PM" },
    ],
    gbpBeforeTitle: "skincare store",
    gbpAfterTitle: "Ovelle Skin Sanctuary",
    gbpAfterSub: "Verified botanical skincare · Routine guides · Clean essentials",
  },
  roveo: {
    id: "roveo",
    brandName: "Roveo",
    domainUrl: "roveo.com/drop-04",
    previewImage: "/media/roveo/chunky-performance-sneakers.webp",
    previewAlt: "Roveo flagship preview",
    seoQuery: "contemporary everyday sneakers india",
    seoTitle: "Roveo — Made to Move. Designed to Stand Out.",
    seoDesc:
      "Explore Drop 04: Pace White, Stealth Black, Drift Green, Tempo Chunky Performance, and Stride Retro Runners.",
    seoLinks: ["Drop 04 ›", "White Sneakers ›", "Retro Runners ›", "Size Guide ›"],
    calendar: [
      { day: "Mon", format: "Drop Teaser", topic: "Tempo Chunky angle reveal", image: "/media/roveo/chunky-performance-sneakers.webp" },
      { day: "Tue", format: "Fit Check Reel", topic: "One white sneaker, 3 outfits", image: "/media/roveo/white-sneakers.webp" },
      { day: "Thu", format: "Macro Study", topic: "Sole contour & mesh stitch", image: "/media/roveo/retro-running-sneakers.webp" },
      { day: "Sat", format: "Street Lookbook", topic: "Drift Green weekend energy", image: "/media/roveo/casual=sneakers-green.webp" },
      { day: "Sun", format: "Rotation Poll", topic: "Next drop colorway vote", image: "/media/roveo/black-sneakers.webp" },
    ],
    swatches: [
      { name: "Carbon", hex: "#111111" },
      { name: "Jet Black", hex: "#080808" },
      { name: "Electric Lime", hex: "#B7E600" },
      { name: "Chalk White", hex: "#F4F3ED" },
    ],
    fontLabel: "Barlow",
    fontNote:
      "Heavy condensed athletic uppercase headings paired with Space Grotesk for kinetic street precision.",
    waMessages: [
      { from: "in", text: "Yo! Is Roveo Tempo Chunky true to size?", time: "6:20 PM" },
      { from: "out", text: "Hey! Yes, Tempo runs true to size with a roomy toe box. If you're between sizes, size up half.", time: "6:20 PM" },
      { from: "in", text: "Nice, got it — when does Drift Green restock?", time: "6:22 PM" },
      { from: "out", text: "Drift Green is live now in Drop 04! Want us to share the quick sizing chart?", time: "6:22 PM" },
    ],
    gbpBeforeTitle: "shoe store",
    gbpAfterTitle: "Roveo Footwear Flagship",
    gbpAfterSub: "Verified sneaker studio · Drop 04 · Everyday silhouettes",
  },
  niva: {
    id: "niva",
    brandName: "Niva Objects",
    domainUrl: "nivaobjects.com/issue-04",
    previewImage: "/media/niva-objects/vase.webp",
    previewAlt: "Niva Objects flagship preview",
    seoQuery: "minimal ceramic home decor objects",
    seoTitle: "Niva Objects — Make Space for Beautiful Everyday Things",
    seoDesc:
      "Thoughtful stoneware vases, sculptural table lamps, carved stone bowls, candle holders and minimal clocks.",
    seoLinks: ["Signature Objects ›", "Living Room ›", "Dining Table ›", "Material Notes ›"],
    calendar: [
      { day: "Mon", format: "Material Macro", topic: "Unglazed clay rim study", image: "/media/niva-objects/vase.webp" },
      { day: "Tue", format: "Corner Reel", topic: "3 ways to style Arc Vase", image: "/media/niva-objects/candle-holder.webp" },
      { day: "Thu", format: "Interior Post", topic: "Evening glow with Solis Lamp", image: "/media/niva-objects/table-lamp.webp" },
      { day: "Sat", format: "Shelf Tour", topic: "Warm dining stone bowls", image: "/media/niva-objects/stone-bowl.webp" },
      { day: "Sun", format: "Studio Note", topic: "Slow living & natural light", image: "/media/niva-objects/wall-clock.webp" },
    ],
    swatches: [
      { name: "Charcoal", hex: "#24221F" },
      { name: "Warm Sand", hex: "#D9C6AD" },
      { name: "Terracotta", hex: "#B9785E" },
      { name: "Soft Ivory", hex: "#F5F0E8" },
    ],
    fontLabel: "Playfair",
    fontNote:
      "Sculptural high-contrast serif headlines anchored by calm Manrope body text in warm plaster tones.",
    waMessages: [
      { from: "in", text: "Hello Niva, does the Solis Table Lamp include the pleated linen shade?", time: "7:10 PM" },
      { from: "out", text: "Good evening! Yes, the Solis Sculptural Table Lamp comes complete with its warm pleated linen dome shade.", time: "7:10 PM" },
      { from: "in", text: "Lovely! Would it pair well beside the Arc One Vase?", time: "7:14 PM" },
      { from: "out", text: "They look wonderful together — the matte chalk vase balances the warm clay lamp base beautifully.", time: "7:15 PM" },
    ],
    gbpBeforeTitle: "home decor shop",
    gbpAfterTitle: "Niva Objects Gallery",
    gbpAfterSub: "Verified living studio · Ceramics, lighting & quiet objects",
  },
};

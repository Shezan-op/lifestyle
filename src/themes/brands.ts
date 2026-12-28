export interface BrandThemeConfig {
  id: "taarika" | "ovelle" | "roveo" | "niva";
  name: string;
  logoPath: string;
  colors: {
    primary: string;
    primaryDark: string;
    secondary: string;
    accent: string;
    background: string;
    surface: string;
    text: string;
    textMuted: string;
  };
  typography: {
    headingFont: string;
    bodyFont: string;
    accentStyle: string;
  };
  buttonStyle: string;
  borderStyle: string;
  graphicLanguage: string;
  imageTreatment: string;
}

export const taarikaTheme: BrandThemeConfig = {
  id: "taarika",
  name: "TAARIKA LOOM",
  logoPath: "/media/taarika-loom/taarika-loom-logo.webp",
  colors: {
    primary: "#581B2A",
    primaryDark: "#3F111F",
    secondary: "#D6BD88",
    accent: "#B18A42",
    background: "#F5EFE3",
    surface: "#ECE3D3",
    text: "#30231F",
    textMuted: "#6A544C",
  },
  typography: {
    headingFont: "Cormorant Garamond",
    bodyFont: "DM Sans",
    accentStyle: "Refined editorial serif with wide uppercase eyebrows",
  },
  buttonStyle: "Sharp burgundy fill with antique gold hairline hover state",
  borderStyle: "Fine dashed gold stitching lines and delicate 1px champagne rules",
  graphicLanguage: "Arches, antique gold stitch paths, scalloped transitions",
  imageTreatment: "Full-length portrait framing with warm ivory/burgundy depth",
};

export const ovelleTheme: BrandThemeConfig = {
  id: "ovelle",
  name: "OVELLE SKIN",
  logoPath: "/media/ovelle-skin/ovelle-logo.webp",
  colors: {
    primary: "#073B2C",
    primaryDark: "#052F24",
    secondary: "#A9B994",
    accent: "#879D72",
    background: "#F5F2E9",
    surface: "#E9E5D8",
    text: "#1B2823",
    textMuted: "#516358",
  },
  typography: {
    headingFont: "Cormorant Garamond",
    bodyFont: "Manrope",
    accentStyle: "Clean minimal sans-serif botanical labels",
  },
  buttonStyle: "Soft pill buttons in deep forest green shifting to sage",
  borderStyle: "Whisper-light translucent botanical hairlines",
  graphicLanguage: "Organic fluid shapes, soft botanical waves, circular masks",
  imageTreatment: "Bright natural studio framing with calm sage-tinted depth",
};

export const roveoTheme: BrandThemeConfig = {
  id: "roveo",
  name: "ROVEO",
  logoPath: "/media/roveo/roveo-logo.webp",
  colors: {
    primary: "#111111",
    primaryDark: "#080808",
    secondary: "#D1F000",
    accent: "#B7E600",
    background: "#F4F3ED",
    surface: "#E7E6DE",
    text: "#111111",
    textMuted: "#5A5A55",
  },
  typography: {
    headingFont: "Barlow Condensed",
    bodyFont: "Space Grotesk",
    accentStyle: "Bold condensed uppercase athletic display labels",
  },
  buttonStyle: "Angular electric-lime clipped buttons with jet-black ink",
  borderStyle: "Bold 2px carbon rules and sharp 3px electric lime accents",
  graphicLanguage: "Diagonal speed lines, angled section cuts, circular track marks",
  imageTreatment: "High-contrast dynamic studio framing with sharp angular masks",
};

export const nivaTheme: BrandThemeConfig = {
  id: "niva",
  name: "NIVA OBJECTS",
  logoPath: "/media/niva-objects/niva-logo.webp",
  colors: {
    primary: "#24221F",
    primaryDark: "#191715",
    secondary: "#E8D8C3",
    accent: "#B9785E",
    background: "#F5F0E8",
    surface: "#E8D8C3",
    text: "#24221F",
    textMuted: "#68594D",
  },
  typography: {
    headingFont: "Playfair Display",
    bodyFont: "Manrope",
    accentStyle: "Warm refined minimal sans-serif captions",
  },
  buttonStyle: "Rectilinear muted terracotta fills and understated hairline outlines",
  borderStyle: "Soft warm taupe 1px editorial dividers",
  graphicLanguage: "Architectural arches, organic curves, sculptural plaster voids",
  imageTreatment: "Warm sunlit interior framing inside soft arch and organic masks",
};

export const brandThemes = {
  taarika: taarikaTheme,
  ovelle: ovelleTheme,
  roveo: roveoTheme,
  niva: nivaTheme,
};

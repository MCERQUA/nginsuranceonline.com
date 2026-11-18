import localFont from "next/font/local";

// Heading font — DM Sans Bold (geometric, clean, industrial energy brand)
export const headingFont = localFont({
  src: [
    { path: "./fonts/DMSans-variable.woff2", weight: "400", style: "normal" },
    { path: "./fonts/DMSans-variable.woff2", weight: "500", style: "normal" },
    { path: "./fonts/DMSans-variable.woff2", weight: "600", style: "normal" },
    { path: "./fonts/DMSans-variable.woff2", weight: "700", style: "normal" },
    { path: "./fonts/DMSans-variable.woff2", weight: "800", style: "normal" },
    { path: "./fonts/DMSans-variable.woff2", weight: "900", style: "normal" },
  ],
  variable: "--font-heading",
  display: "swap",
});

// Body font — DM Sans (same family, lighter weights for body text)
export const bodyFont = localFont({
  src: [
    { path: "./fonts/DMSans-variable.woff2", weight: "400", style: "normal" },
    { path: "./fonts/DMSans-variable.woff2", weight: "500", style: "normal" },
    { path: "./fonts/DMSans-variable.woff2", weight: "600", style: "normal" },
    { path: "./fonts/DMSans-variable.woff2", weight: "700", style: "normal" },
    { path: "./fonts/DMSans-variable.woff2", weight: "800", style: "normal" },
    { path: "./fonts/DMSans-variable.woff2", weight: "900", style: "normal" },
  ],
  variable: "--font-body",
  display: "swap",
});

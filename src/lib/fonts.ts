import { DM_Sans } from "next/font/google";

// Heading font — DM Sans Bold (geometric, clean, industrial energy brand)
export const headingFont = DM_Sans({
  subsets: ["latin"],
  variable: "--font-heading",
  weight: ["400", "500", "600", "700", "800", "900"],
  display: "swap",
});

// Body font — DM Sans (same family, lighter weights for body text)
export const bodyFont = DM_Sans({
  subsets: ["latin"],
  variable: "--font-body",
  weight: ["400", "500", "600"],
  display: "swap",
});

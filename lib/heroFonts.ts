import {
  Archivo_Black,
  Cormorant_Garamond,
  Playfair_Display,
  UnifrakturCook,
} from "next/font/google";
import localFont from "next/font/local";

/* Wordmark faces for the hero proof strip. Declared in a plain (non-client)
   module so the server and the browser resolve the same font class names. */
export const blackletter = UnifrakturCook({ weight: "700", subsets: ["latin"], display: "swap" });
export const playfair = Playfair_Display({ weight: ["700", "900"], subsets: ["latin"], display: "swap" });
/* Bodoni Moda is self-hosted: Google Fonts serves it to Vercel's build network
   from extensionless URLs that Next 14.2's google loader can't parse, and the
   family is absent from Next's fallback-metrics table. Variable file, latin
   subset, covers the whole wght axis. */
export const bodoni = localFont({
  src: "./fonts/bodoni-moda-latin-var.woff2",
  weight: "400 700",
  style: "normal",
  display: "swap",
});
export const archivo = Archivo_Black({ weight: "400", subsets: ["latin"], display: "swap" });
export const cormorant = Cormorant_Garamond({ weight: ["500"], style: ["italic"], subsets: ["latin"], display: "swap" });

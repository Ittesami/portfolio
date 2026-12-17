import { Bricolage_Grotesque, Instrument_Sans } from "next/font/google";
import "./globals.css";

// Bricolage is only for the logo and my name; everything else is Instrument Sans.
const brand = Bricolage_Grotesque({ subsets: ["latin"], weight: ["800"], variable: "--font-brand" });
const body = Instrument_Sans({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--font-body" });

export const metadata = {
  title: "Ittehad Rahman",
  description: "Ittehad Rahman, software engineer and MSc AI student at Brunel University London.",
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({ children }) {
  return (
    // suppressHydrationWarning: extensions like Grammarly add attributes to <html>/<body>
    // before React loads. This only silences attribute mismatches on these two tags.
    <html lang="en" className={`${brand.variable} ${body.variable}`} suppressHydrationWarning>
      <body suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}

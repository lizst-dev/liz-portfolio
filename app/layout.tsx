import type { Metadata } from "next";
import { DM_Sans, Inconsolata, Karla } from "next/font/google";
import { PageLoader } from "./components/PageLoader";
import "./globals.css";

// Karla: headings (brand guide).
const karla = Karla({
  variable: "--font-karla",
  subsets: ["latin"],
  display: "swap",
});

// DM Sans: everything people read.
const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  display: "swap",
});

// Inconsolata: capital labels and side captions.
const inconsolata = Inconsolata({
  variable: "--font-inconsolata",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  // The site's public address, which turns picture and page paths in these tags into full links
  metadataBase: new URL("https://www.lizstolnicki.com"),
  title: "Liz Stolnicki — UX & product designer",
  description:
    "Portfolio of Liz Stolnicki, a holistic UX & product designer. Selected work: Blue Origin, Commit2Fit, Uber.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    // The loading animation marks <html> from outside React (instrumentation-client.ts), possibly before it takes over.
    // data-scroll-behavior tells Next to turn smooth scrolling off while it moves between pages. Without it, a new page
    // could open at the top and then slide down.
    <html lang="en" className={`${karla.variable} ${dmSans.variable} ${inconsolata.variable}`} data-scroll-behavior="smooth" suppressHydrationWarning>
      <body>
        {children}
        <PageLoader />
      </body>
    </html>
  );
}

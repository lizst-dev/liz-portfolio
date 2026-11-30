import type { Metadata } from "next";
import { Inconsolata, Karla } from "next/font/google";
import { PageLoader } from "./components/PageLoader";
import "./globals.css";

// Karla: headings (brand guide).
const karla = Karla({
  variable: "--font-karla",
  subsets: ["latin"],
  display: "swap",
});

// Inconsolata: everything people read (brand guide).
const inconsolata = Inconsolata({
  variable: "--font-inconsolata",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Liz Stolnicki — UX & product designer",
  description:
    "Portfolio of Liz Stolnicki, a holistic UX & product designer. Selected work: Blue Origin, Commit2Fit, Uber.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    // The loading animation marks <html> from outside React (instrumentation-client.ts), possibly before it takes over.
    <html lang="en" className={`${karla.variable} ${inconsolata.variable}`} suppressHydrationWarning>
      <body>
        {children}
        <PageLoader />
      </body>
    </html>
  );
}

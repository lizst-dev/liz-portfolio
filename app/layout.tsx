import type { Metadata } from "next";
import { Inconsolata, Karla } from "next/font/google";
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
    <html lang="en" className={`${karla.variable} ${inconsolata.variable}`}>
      <body>
        {children}
      </body>
    </html>
  );
}

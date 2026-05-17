import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Inter, Playfair_Display } from "next/font/google";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "JG University — Knowledge Beyond Books | Ahmedabad, Gujarat",
  description:
    "JG University is a UGC-approved, tech-driven university in Ahmedabad, Gujarat offering MBA, BBA, BCA, MCA, B.Tech, LL.B., Ph.D. and more. Admissions open 2026–27.",
  keywords:
    "JG University, Ahmedabad university, UGC approved, MBA Gujarat, BCA, MCA, B.Tech, admissions 2026",
  openGraph: {
    title: "JG University — Knowledge Beyond Books",
    description:
      "A UGC-approved, tech-driven university in Ahmedabad offering future-ready programs.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${plusJakarta.variable} ${inter.variable} ${playfair.variable}`}
      style={{ fontFamily: "var(--font-plus-jakarta), var(--font-inter), sans-serif" }}
    >
      <body className="antialiased overflow-x-hidden">{children}</body>
    </html>
  );
}

import type { Metadata } from "next";
import { Plus_Jakarta_Sans, DM_Sans } from "next/font/google";
import "./globals.css";

// ── Display font: bold, geometric, modern — matches the energetic brand feel
const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

// ── Body font: clean, highly legible, friendly
const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-dm-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "DailyProtein – Roz ka Protein, Roj ki Sehat | Healthy Food Cart Prayagraj",
  description:
    "DailyProtein serves fresh, protein-rich healthy bowls, wraps, salads and more from our food cart at Gate No. 1, Company Garden, Civil Lines, Prayagraj. Open 7AM–10PM daily.",
  keywords: [
    "DailyProtein",
    "healthy food Prayagraj",
    "protein bowls Prayagraj",
    "protein salad",
    "healthy food cart",
    "high protein food",
    "daily protein 2025",
    "Civil Lines food",
    "Company Garden Prayagraj",
  ],
  openGraph: {
    title: "DailyProtein – Roz ka Protein, Roj ki Sehat",
    description:
      "Fresh protein-rich bowls, wraps and salads served daily from our iconic yellow food cart in Prayagraj.",
    type: "website",
    locale: "en_IN",
    siteName: "DailyProtein",
  },
  twitter: {
    card: "summary_large_image",
    title: "DailyProtein – Healthy Food Cart Prayagraj",
    description:
      "Fresh protein-rich bowls, wraps and salads. Open 7AM–10PM at Company Garden, Civil Lines, Prayagraj.",
  },
  robots: { index: true, follow: true },
  alternates: { canonical: "https://dailyprotein.in" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${plusJakarta.variable} ${dmSans.variable}`}>
      <body className="antialiased">{children}</body>
    </html>
  );
}

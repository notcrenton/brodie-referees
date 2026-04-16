import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-sans",
  weight: ["300", "400", "500", "600", "700", "800", "900"],
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Referees · Brodie® Rec. League",
  description:
    "Lead the Court. Be the Culture. 35,000+ athletes across 20+ cities. $22/hr starting. Paid certification. 94% retention. Join the best referee community in recreational sports.",
  icons: {
    icon: "https://cdn.prod.website-files.com/6921d2c2bd3b56136200df40/6921d2c2bd3b56136200dff2_Brodie_Icon_Favion.png",
  },
  openGraph: {
    title: "Referees · Brodie® Rec. League",
    description: "Lead the Court. Be the Culture. $22/hr starting. Paid certification. 20+ cities.",
    type: "website",
    url: "https://referees.brodierec.com",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={inter.variable}>
      <body>{children}</body>
    </html>
  );
}

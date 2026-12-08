import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";
import "./refined.css";
import { Header, Footer } from "@/components/Site";

export const metadata: Metadata = {
  title: {
    default: "AARTI JEWELLERS | Jewellery for your moments",
    template: "%s | AARTI JEWELLERS",
  },
  description:
    "Explore gold, diamond and silver jewellery at AARTI JEWELLERS.",
  icons: { icon: "/brand/aarti-jewellers-original.png" },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}

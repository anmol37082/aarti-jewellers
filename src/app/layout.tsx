import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";
import { Header, Footer } from "@/components/Site";
import pageStyles from "@/components/PageContent.module.css";
import sharedStyles from "@/components/SharedEffects.module.css";
import { siteOrigin } from "@/lib/seo";

export const metadata: Metadata = {
  ...(siteOrigin ? { metadataBase: new URL(siteOrigin) } : {}),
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
        <a className={sharedStyles.skipLink} href="#main-content">Skip to content</a>
        <Header />
        <main id="main-content" tabIndex={-1} className={`${pageStyles.anchor} ${sharedStyles.anchor}`}>{children}</main>
        <Footer />
      </body>
    </html>
  );
}

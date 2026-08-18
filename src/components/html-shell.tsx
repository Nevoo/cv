import { Analytics } from "@vercel/analytics/react";
import { Inter } from "next/font/google";
import React from "react";

import "@/app/globals.css";

// If loading a variable font, you don't need to specify the font weight
const inter = Inter({
  subsets: ["latin"],
  display: "swap",
});

export function HtmlShell({
  lang,
  children,
}: {
  lang: string;
  children: React.ReactNode;
}) {
  return (
    <html lang={lang} className={inter.className}>
      <body>{children}</body>
      <Analytics />
    </html>
  );
}

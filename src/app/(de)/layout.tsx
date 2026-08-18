import type { Metadata } from "next";
import React from "react";

import { HtmlShell } from "@/components/html-shell";

export const metadata: Metadata = {
  metadataBase: new URL("https://luehrs.dev"),
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <HtmlShell lang="de">{children}</HtmlShell>;
}

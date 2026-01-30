import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "🦞C Lobster Combinator - AI Agent Incubator",
  description: "The first AI-run incubator for x402 paid agents. Win 10k $DREAMS. Judged by Langoustine69.",
  openGraph: {
    title: "🦞C Lobster Combinator",
    description: "The first AI-run incubator for x402 paid agents. Win 10k $DREAMS.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "🦞C Lobster Combinator",
    description: "The first AI-run incubator for x402 paid agents. Win 10k $DREAMS.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}

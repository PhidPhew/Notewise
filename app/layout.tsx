import type { Metadata } from "next";
import { Schibsted_Grotesk } from "next/font/google";
import "./globals.css";

const schibsted = Schibsted_Grotesk({
  variable: "--font-schibsted",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Notewise: leave the call with the notes already written",
  description:
    "Notewise joins your calls, writes a one-page summary, and sends each action item to its owner in Slack or Notion. Concept project.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${schibsted.variable} antialiased`}>
      <body className="min-h-screen">{children}</body>
    </html>
  );
}

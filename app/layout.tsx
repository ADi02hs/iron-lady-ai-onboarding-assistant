import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Iron Lady AI - Program Guide & Onboarding Assistant",
  description: "Discover the perfect Iron Lady program to accelerate your leadership, entrepreneurship, or career growth journey. Get personalized recommendations powered by AI.",
  keywords: "women leadership, entrepreneurship, career growth, professional development, Iron Lady",
  authors: [{ name: "Iron Lady" }],
  openGraph: {
    title: "Iron Lady AI - Program Guide & Onboarding Assistant",
    description: "Discover the perfect Iron Lady program to accelerate your professional journey",
    url: "https://www.iamironlady.com",
    siteName: "Iron Lady",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

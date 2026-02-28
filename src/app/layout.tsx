import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AURA · HealthOps Intelligence",
  description:
    "Real-time hospital operations intelligence dashboard — predictive capacity forecasting, anomaly detection, and AI-assisted ops analysis. Built for TetherX Hackathon 2026 by Team Pixels.",
  keywords: ["hospital", "dashboard", "analytics", "healthcare", "operations", "AI", "ICU", "ER"],
  authors: [{ name: "Team Pixels" }],
  openGraph: {
    title: "AURA · HealthOps Intelligence",
    description: "Real-time hospital ops dashboard with predictive forecasting",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased min-h-screen font-sans">{children}</body>
    </html>
  );
}

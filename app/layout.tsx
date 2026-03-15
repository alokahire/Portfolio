import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Alokraj Ahire — AI Engineer",
  description:
    "AI Engineer building intelligent systems, machine learning models, and scalable software solutions. Department Rank 1.",
  keywords: ["AI Engineer", "Machine Learning", "Alokraj Ahire", "Portfolio"],
  openGraph: {
    title: "Alokraj Ahire — AI Engineer",
    description: "AI Engineer building intelligent systems and ML solutions.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Space+Grotesk:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased">{children}</body>
    </html>
  );
}

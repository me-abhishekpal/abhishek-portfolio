import type { Metadata } from "next";
import "./globals.css";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Abhishek Pal — Technical Strategist",
  description:
    "Technical Strategist, Product/Project/Service Delivery Manager. Experienced in cloud technologies, Agile methodologies, and team leadership.",
  openGraph: {
    title: "Abhishek Pal — Technical Strategist",
    description:
      "Technical Strategist, Product/Project/Service Delivery Manager based in Gurugram, India.",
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
      <body className="antialiased bg-bg-base text-text-body">
        <Navigation />
        <main className="min-h-screen pt-20">{children}</main>
        <Footer />
      </body>
    </html>
  );
}

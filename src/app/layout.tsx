import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { SmoothScroll } from "@/components/SmoothScroll";
import { CustomCursor } from "@/components/CustomCursor";
import { LoadingScreen } from "@/components/LoadingScreen";
import { BackgroundPhotos } from "@/components/BackgroundPhotos";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
});

export const metadata: Metadata = {
  title: "Litti Chokha - The Soul of Bihar | Cultural Heritage",
  description:
    "Discover Bihar's most iconic culinary heritage — Litti Chokha. Explore its history, cultural significance, traditional preparation, and why it represents the soul of Bihar.",
  keywords:
    "Litti Chokha, Bihar Heritage, Bihar Culture, Traditional Indian Food, Bihar Cuisine, Sattu, Indian Culinary Heritage",
  openGraph: {
    title: "Litti Chokha - The Soul of Bihar",
    description:
      "A timeless culinary heritage that has been nourishing generations with tradition, simplicity, and authentic flavors.",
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
      <body className={`${inter.variable} ${playfair.variable} antialiased overflow-x-hidden w-full`}>
        <LoadingScreen />
        <CustomCursor />
        <BackgroundPhotos />
        <SmoothScroll>
          <Navbar />
          <main className="relative z-10 w-full overflow-x-hidden">{children}</main>
          <Footer />
        </SmoothScroll>
      </body>
    </html>
  );
}

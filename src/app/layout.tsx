import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { AnimatedGradientBackground } from "@/components/ui/animated-gradient-background";
import PageTransitionWrapper from "@/components/PageTransitionWrapper"; // Import the new Client Component

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "easyTurn - Gestión de Citas Simplificada",
  description: "La forma más sencilla de gestionar tus reservas y ofrecer una experiencia fluida a tus clientes.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className="dark">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-gray-50 text-gray-900 dark:bg-gray-950 dark:text-gray-50`}
      >
        <AnimatedGradientBackground>
          <PageTransitionWrapper>
            {children}
          </PageTransitionWrapper>
        </AnimatedGradientBackground>
      </body>
    </html>
  );
}

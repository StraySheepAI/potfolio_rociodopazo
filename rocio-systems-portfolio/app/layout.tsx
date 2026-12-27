import type { Metadata } from "next";
import "./globals.css";
import "./portfolio-system.css";
import "./home-cambios.css";
import "./executive-preview.css";
import PortfolioExperience from "./components/PortfolioExperience";
import cv from "./components/executive-cv.json";

export const metadata: Metadata = {
  title: "Rocío Dopazo — " + cv.headline,
  description: "Systems architecture, IT delivery, organizational transformation and applied AI.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es">
      <body><PortfolioExperience>{children}</PortfolioExperience></body>
    </html>
  );
}

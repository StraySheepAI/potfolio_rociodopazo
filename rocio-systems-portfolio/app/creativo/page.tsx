import type { Metadata } from "next";
import PortfolioStudio from "../components/PortfolioStudio";
export const metadata: Metadata={title:"Rocío Dopazo · Espacio creativo",description:"Obras, voz, narrativa y proyectos digitales. Estrategia, arte y tecnología."};
export default function CreativePortfolio(){return <PortfolioStudio initialArea="creative"/>;}

import type { Metadata } from "next";
import PortfolioStudio from "../components/PortfolioStudio";
export const metadata: Metadata = {title:"Rocío Dopazo · Mapa interactivo",description:"Un recorrido interactivo por las decisiones, transformaciones y capacidades de mi trayectoria."};
export default function InteractiveMap(){return <PortfolioStudio initialArea="professional"/>;}

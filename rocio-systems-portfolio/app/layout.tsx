import type { Metadata } from "next";
import { headers } from "next/headers";
import "./globals.css";
import "./portfolio-system.css";
import "./home-cambios.css";
import "./executive-preview.css";
import "./reading-contrast.css";
import "./efectos.css";
import PortfolioExperience from "./components/PortfolioExperience";
import { knownPath, portfolioMetadata, profileData, type Lang } from "./components/portfolio-seo";

async function getContext(){
  const values=await headers();
  const lang:Lang=values.get("x-rd-portfolio-lang")==="en"?"en":"es";
  const candidate=values.get("x-rd-portfolio-path")??"/not-found";
  const path=knownPath(candidate)?candidate:"/not-found";
  return {lang,path};
}
export async function generateMetadata():Promise<Metadata>{
  const {lang,path}=await getContext();
  return portfolioMetadata(path,lang);
}
export default async function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const {lang,path}=await getContext();
  return (
    <html lang={lang}>
      <body>
        {path==="/" && <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(profileData(lang)).replace(/</g,"\\u003c")}}/>}
        <PortfolioExperience initialLang={lang}>{children}</PortfolioExperience>
      </body>
    </html>
  );
}

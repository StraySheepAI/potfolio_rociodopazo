import type { MetadataRoute } from "next";
import { SITE, isPreview } from "./components/portfolio-seo";
export default function robots():MetadataRoute.Robots {
  if(isPreview())return {rules:{userAgent:"*",disallow:"/"}};
  return {rules:[{userAgent:"*",allow:"/",disallow:"/api/"},{userAgent:"OAI-SearchBot",allow:"/",disallow:"/api/"},{userAgent:"GPTBot",disallow:"/"}],sitemap:`${SITE}/sitemap.xml`};
}

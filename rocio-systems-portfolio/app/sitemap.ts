import type { MetadataRoute } from "next";
import { alternateUrls,indexablePaths,pageUrl,isPreview } from "./components/portfolio-seo";
export default function sitemap():MetadataRoute.Sitemap {
  if(isPreview())return [];
  return indexablePaths.flatMap(path=>(["es","en"] as const).map(lang=>({url:pageUrl(path,lang),alternates:{languages:alternateUrls(path)}})));
}

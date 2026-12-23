import type {MetadataRoute} from "next";
import {serviceSlugs,solutionSlugs,industrySlugs,caseSlugs,articles} from "../lib/content";
export const dynamic="force-static";
export default function sitemap():MetadataRoute.Sitemap{const paths=["","/services","/solutions","/industries","/case-studies","/insights","/about","/contact","/privacy",...serviceSlugs.map(s=>"/services/"+s),...solutionSlugs.map(s=>"/solutions/"+s),...industrySlugs.map(s=>"/industries/"+s),...caseSlugs.map(s=>"/case-studies/"+s),...articles.map(a=>"/insights/"+a.slug)];return paths.map(p=>({url:"https://ozarvi.com"+p,changeFrequency:"monthly",priority:p?0.7:1}))}

import type {Metadata} from "next";
import {PageHero} from "../../components/sections";
import {CaseExplorer} from "../../components/site";
export const metadata:Metadata={title:"Case studies",description:"Selected technology case studies from our past technology partnership.",alternates:{canonical:"/case-studies"}};
export default function Page(){return <main id="main"><PageHero label="Case studies" title="Engineering in practice." description="Explore client deliveries, modernisation approaches and research initiatives from our past technology partnership portfolio."/><section className="section wrap"><div className="notice">These references come from previously published partnership work. Individual project roles and reported outcomes are credited to the original source; research and sample results are identified separately.</div><CaseExplorer/></section></main>}

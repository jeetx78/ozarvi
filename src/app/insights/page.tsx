import type {Metadata} from "next";
import {PageHero,ArticleCards} from "../../components/sections";
export const metadata:Metadata={title:"Insights",alternates:{canonical:"/insights"}};
export default function Page(){return <main id="main"><PageHero label="Insights" title="Perspectives on technology." description="Practical perspectives on AI, commerce modernisation, software and connected operations."/><section className="wrap section"><ArticleCards/></section></main>}

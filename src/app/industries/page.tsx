import type {Metadata} from "next";
import {IndustryCards, PageHero} from "../../components/sections";
export const metadata:Metadata={title:"Industries",description:"Practical digital solutions designed around the realities of different industries.",alternates:{canonical:"/industries"}};
export default function Page(){return <main id="main"><PageHero label="Industries" title="Technology across industries." description="Practical digital solutions designed around the realities of different industries."/><section className="section wrap"><IndustryCards/></section></main>}

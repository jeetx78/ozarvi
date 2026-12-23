import type {Metadata} from "next";
import {SolutionCards, PageHero} from "../../components/sections";
export const metadata:Metadata={title:"Solutions",description:"Explore technology approaches for connected commerce, AI-enabled enterprises and digital operations.",alternates:{canonical:"/solutions"}};
export default function Page(){return <main id="main"><PageHero label="Solutions" title="Solve complex business challenges." description="Explore technology approaches for connected commerce, AI-enabled enterprises and digital operations."/><section className="section wrap"><SolutionCards/></section></main>}

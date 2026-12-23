import type {Metadata} from "next";
import {ServiceCards, PageHero} from "../../components/sections";
export const metadata:Metadata={title:"Services",description:"Modern software, applied AI, commerce, automation, cloud and quality engineering.",alternates:{canonical:"/services"}};
export default function Page(){return <main id="main"><PageHero label="Services" title="Engineering for every stage." description="Modern software, applied AI, commerce, automation, cloud and quality engineering."/><section className="section wrap"><ServiceCards/></section></main>}

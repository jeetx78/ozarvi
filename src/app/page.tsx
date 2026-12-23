import type {Metadata} from "next";
import Link from "../components/static-link";
import Image from "next/image";
import {ArrowRight,ArrowUpRight} from "lucide-react";
import {Heading,IndustryCards,Process,Stack,ArticleCards} from "../components/sections";
import {StudioHero, PlatformGrid, CapabilityBento, CaseShowcase, Reveal} from "../components/experience";
export const metadata:Metadata={alternates:{canonical:"/"}};

export default function Home(){return <main id="main" className="studio-home">
  <StudioHero/>
  <section id="platforms" className="studio-platform-section"><div className="wrap"><Reveal><div className="platform-header"><h2>Commerce expertise across leading platforms</h2><Link href="/solutions" className="text-action">All solutions <ArrowUpRight size={17}/></Link></div><PlatformGrid/></Reveal></div></section>
  <section className="section studio-intro"><div className="wrap"><Reveal className="intro-grid"><div className="eyebrow">Engineering for the real world</div><div><h2>Technology should move your business <em>forward.</em></h2><p>From enterprise B2B commerce and customer experiences to AI embedded in existing applications, we focus on systems that are reliable, connected and ready for change.</p><Link href="/about" className="text-action">About Ozarvi <ArrowUpRight size={17}/></Link></div></Reveal></div></section>
  <section className="studio-capabilities section"><div className="wrap"><Reveal><Heading label="WHAT WE DO" title="Expertise across the stack." description="Modernise complex systems, connect business-critical platforms and bring new intelligence to the technology you already use."/></Reveal><CapabilityBento/><Link className="section-link" href="/services">Explore all services <ArrowRight size={18}/></Link></div></section>
  <section className="section studio-projects"><div className="wrap"><Reveal><Heading label="PARTNERSHIP PORTFOLIO" title="Engineering in practice." description="Selected client projects and research from our past technology partnership. Published project outcomes are partner-reported."/></Reveal><Reveal><CaseShowcase/></Reveal><Link className="section-link" href="/case-studies">Explore all case studies <ArrowRight size={18}/></Link></div></section>
  <section className="section studio-architecture"><div className="wrap architecture-layout"><Reveal className="architecture-photo"><Image src="/engineering-hero.webp" alt="Illustrative image of engineers collaborating on software architecture" fill sizes="(max-width: 850px) 100vw, 48vw"/></Reveal><Reveal><span className="eyebrow">OUR APPROACH</span><h2>Think in systems.<br/>Build for change.</h2><p>Start with the architecture and the business outcome. Deliver in increments, validate the critical paths and make the next release easier than the last.</p><Link className="button outline" href="/about">How we work <ArrowUpRight size={18}/></Link></Reveal></div><div className="wrap"><Reveal><Process/></Reveal></div></section>
  <section className="section studio-stack"><div className="wrap"><Reveal><Heading label="TECHNOLOGIES" title="The right tools for the job." description="A platform-agnostic engineering toolkit, selected around your project requirements."/></Reveal><Reveal><Stack/></Reveal></div></section>
  <section className="section studio-industries"><div className="wrap"><Reveal><Heading label="INDUSTRIES" title="Built around your industry." description="Enterprise engineering shaped by the specific requirements of each business."/></Reveal><Reveal><IndustryCards/></Reveal></div></section>
  <section className="section studio-insights"><div className="wrap"><Reveal><Heading label="INSIGHTS" title="Ideas worth building on." description="Practical perspectives on enterprise platforms, applied AI and engineering."/></Reveal><Reveal><ArticleCards/></Reveal></div></section>
  
</main>}

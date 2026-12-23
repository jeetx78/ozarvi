"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "./static-link";
import { ArrowDown, ArrowRight, ArrowUpRight, BrainCircuit, Layers3, Cloud, Code2, CheckCircle2, Network, RefreshCw, Search } from "lucide-react";
import { services, serviceSlugs, solutions, solutionSlugs, caseStudies, caseSlugs } from "../lib/content";

export function Reveal({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <div className={("studio-reveal " + className).trim()}>{children}</div>;
}

export function StudioHero() {
  return <section className="studio-hero">
    <div className="studio-hero-art"><Image src="/architecture-hero.webp" alt="" fill priority sizes="100vw" className="studio-hero-img"/></div>
    <div className="studio-hero-shade"/>
    <div className="studio-hero-spot" aria-hidden="true"/>
    <div className="wrap studio-hero-inner">
      <div className="hero-kicker hero-css-rise"><i/> Enterprise commerce · AI · Cloud engineering</div>
      <h1 className="studio-title">{["Complexity.","Engineered","into clarity."].map((line,i)=><span key={line} className="title-clip"><span className={i===2?"hero-accent":""}>{line}</span></span>)}</h1>
      <div className="studio-hero-copy hero-css-rise">
        <p>We build, integrate and modernise enterprise platforms. From digital commerce to intelligent automation, engineering that makes the next stage possible.</p>
        <div className="hero-actions"><Link className="button" href="/contact">Start a project <ArrowUpRight size={18}/></Link><Link className="button outline" href="/solutions">Explore our expertise <ArrowRight size={18}/></Link></div>
      </div>
      <div className="studio-hero-bottom"><a href="#platforms" className="scroll-cta"><span><ArrowDown size={17}/></span> Scroll to explore</a><span className="hero-caption"><i/> Architecture-first engineering</span></div>
    </div>
  </section>;
}

const platformLabels = ["HCL Commerce","Salesforce Commerce Cloud","Shopify Plus","Adobe Commerce"];
export function PlatformGrid(){
  return <div className="studio-platforms">{solutions.slice(0,4).map((s,i)=><Link className="platform-tile" href={"/solutions/"+solutionSlugs[i]} key={s.title}><div className="platform-icon"><s.icon size={24} strokeWidth={1.5}/></div><div><h3>{platformLabels[i]}</h3><p>{["Enterprise B2B & B2C","Connected customer journeys","Headless & direct-to-consumer","Custom Magento architecture"][i]}</p></div><ArrowUpRight className="tile-arrow" size={19}/></Link>)}</div>
}

const capabilities = [
  {index:1, type:"AI INTEGRATION", icon:BrainCircuit, visual:"ai", title:"Intelligence that fits your systems."},
  {index:2, type:"ENTERPRISE COMMERCE", icon:Layers3, visual:"commerce", title:"Commerce, fully connected."},
  {index:0, type:"PLATFORM ENGINEERING", icon:Code2, visual:"code", title:"Architecture built to evolve."},
  {index:4, type:"CLOUD & DEVOPS", icon:Cloud, visual:"cloud", title:"Build. Ship. Operate."},
  {index:3, type:"MODERNISATION", icon:RefreshCw, visual:"modern", title:"Modernise without starting over."},
  {index:5, type:"QUALITY ENGINEERING", icon:CheckCircle2, visual:"quality", title:"Confidence at every release."},
  {index:6, type:"TECHNICAL CONSULTING", icon:Network, visual:"consulting", title:"A roadmap before the code."},
];
function CardArt({type}:{type:string}){
  if(type==="ai")return <div className="card-art ai-art" aria-hidden="true"><div className="art-orbit"/><div className="art-orbit second"/><div className="art-core"><BrainCircuit size={37}/></div><div className="art-node n1">Knowledge</div><div className="art-node n2">Agent</div><div className="art-node n3">Action</div></div>;
  if(type==="commerce")return <div className="card-art commerce-art" aria-hidden="true"><div className="commerce-chip"><Search size={16}/> Search</div><span className="flow-connector"/><div className="commerce-chip"><Layers3 size={16}/> Catalogue</div><span className="flow-connector"/><div className="commerce-chip"><CheckCircle2 size={16}/> Order</div></div>;
  if(type==="code")return <div className="card-art code-art" aria-hidden="true"><span><i/> <i/> <i/></span><div><b>interface</b> Platform {"{"}</div><div> &nbsp; architecture: <em>modular</em>;</div><div> &nbsp; integration: <em>API_first</em>;</div><div>{"}"}</div></div>;
  if(type==="cloud")return <div className="card-art cloud-art" aria-hidden="true"><span>BUILD</span><i/><span>TEST</span><i/><span>DEPLOY</span></div>;
  return null;
}
export function CapabilityBento(){
  return <div className="studio-bento">{capabilities.map((c,i)=><Reveal key={c.index} className={"bento-wrap bento-"+i}><Link href={"/services/"+serviceSlugs[c.index]} className="bento-card"><div className="bento-top"><span>{c.type}</span><span className="bento-icon"><c.icon size={23} strokeWidth={1.5}/></span></div><CardArt type={c.visual}/><div className="bento-bottom"><h3>{c.title}</h3><p>{services[c.index].description}</p><span className="tile-link">Explore service <ArrowUpRight size={17}/></span></div></Link></Reveal>)}</div>
}

export function CaseShowcase(){
 const selection=[0,1,3,4];
 const [selected,setSelected]=useState(0);
 const idx=selection[selected], c=caseStudies[idx];
 const themes=["health","mobility","search","qa"];
 return <div className="case-showcase">
   <div className="case-tab-list" role="group" aria-label="Choose a case study">{selection.map((i,j)=><button type="button" aria-pressed={j===selected} className={j===selected?"case-tab active":"case-tab"} key={i} onClick={()=>setSelected(j)}><span>{caseStudies[i].title}</span><ArrowUpRight size={17}/></button>)}</div>
   <div key={idx} className="case-feature case-css-enter">
      <div className={"case-feature-art "+themes[selected]}><div className="case-feature-surface"/><span className="case-art-label">{c.category}</span><div className="case-illustration" aria-hidden="true">{selected===0?<Layers3/>:selected===1?<Network/>:selected===2?<BrainCircuit/>:<CheckCircle2/>}</div><div className="case-feature-name">{c.title}</div></div>
      <div className="case-feature-body"><div className="eyebrow">Partnership portfolio</div><h3>{c.title}</h3><p>{c.summary}</p><div className="case-results">{c.metrics.map(m=><div key={m.label}><strong>{m.value}</strong><span>{m.label}</span></div>)}</div><Link className="button outline" href={"/case-studies/"+caseSlugs[idx]}>Read case study <ArrowUpRight size={18}/></Link></div>
   </div>
 </div>
}

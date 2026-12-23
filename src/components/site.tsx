"use client";
import { useState, useEffect } from "react";
import Link from "./static-link";
import Image from "next/image";
import { NavigationLoader, ScrollProgress } from "./navigation-loader";
import { usePathname } from "next/navigation";
import { ArrowUpRight, ArrowUp, ChevronDown, Menu, X, ArrowRight, MessageCircle } from "lucide-react";
import { services, solutions, serviceSlugs, solutionSlugs, caseStudies, caseSlugs } from "../lib/content";

const nav = [{label:"Solutions",href:"/solutions",entries:solutions.map((x,i)=>({title:x.title,desc:x.headline,href:"/solutions/"+solutionSlugs[i]}))},{label:"Services",href:"/services",entries:services.map((x,i)=>({title:x.title,desc:x.description,href:"/services/"+serviceSlugs[i]}))},{label:"Industries",href:"/industries"},{label:"Case studies",href:"/case-studies"},{label:"Insights",href:"/insights"},{label:"About",href:"/about"}];
export function Brand(){return <Link href="/" className="brand" aria-label="Ozarvi Technologies home"><Image src="/ozarvi-technologies.webp" width={729} height={217} alt="Ozarvi Technologies" priority/></Link>}
export function Header(){
 const path=usePathname(); const [mobile,setMobile]=useState(false);const [open,setOpen]=useState<string|null>(null);
 useEffect(()=>{const onKey=(e:KeyboardEvent)=>{if(e.key==="Escape"){setOpen(null);setMobile(false)}};document.addEventListener("keydown",onKey);return()=>document.removeEventListener("keydown",onKey)},[]);
 const close=()=>{setMobile(false);setOpen(null)};
 return <header className="header"><div className="wrap navbar"><Brand/><button className="mobile-toggle" onClick={()=>setMobile(!mobile)} aria-expanded={mobile} aria-label={mobile?"Close navigation":"Open navigation"}>{mobile?<X/>:<Menu/>}</button><nav className={mobile?"nav open":"nav"} aria-label="Main navigation">{nav.map(item=><div className="nav-item" key={item.href} ><div className="nav-label"><Link onClick={close} href={item.href} className={path?.startsWith(item.href)?"active":""}>{item.label}</Link>{item.entries&&<button type="button" aria-label={"Explore "+item.label} aria-expanded={open===item.label} onClick={()=>setOpen(open===item.label?null:item.label)}><ChevronDown size={15}/></button>}</div>{item.entries&&open===item.label&&<div className="mega"><div className="mega-intro"><span className="eyebrow">{item.label}</span><h3>Explore our capabilities.</h3><Link href={item.href} onClick={close}>View all {item.label.toLowerCase()} <ArrowRight size={16}/></Link></div><div className="mega-grid">{item.entries.map(e=><Link key={e.href} href={e.href} onClick={close}><strong>{e.title}</strong><small>{e.desc}</small></Link>)}</div></div>}</div>)}<Link href="/contact" className="button mobile-contact" onClick={close}>Talk to us <ArrowUpRight size={17}/></Link></nav><Link href="/contact" className="button nav-contact">Talk to us <ArrowUpRight size={17}/></Link></div></header>
}
export function Footer(){
  return <footer className="studio-footer">
    <div className="footer-light-field" aria-hidden="true"><div/><div/><div/></div>
    <div className="wrap footer-inner">
      <div className="footer-top">
        <div className="footer-intro"><span className="eyebrow">Engineering your next move</span><h2>Let’s make<br className="footer-break"/> <em>it happen.</em></h2><p>Build, modernise and connect the technology your business depends on.</p></div>
        <Link href="/contact" className="footer-orb" aria-label="Start a project"><ArrowUpRight size={44} strokeWidth={1.25}/><span>Start a project</span></Link>
      </div>
      <div className="studio-footer-divider"/>
      <div className="studio-footer-grid">
        <div className="footer-identity"><Brand/><p>Enterprise commerce, AI integration and cloud-native engineering. Built around real business needs.</p><Link className="footer-about" href="/about">Meet Ozarvi <ArrowUpRight size={16}/></Link></div>
        <div className="footer-link-group"><h3>Explore</h3>{nav.map(n=><Link key={n.href} href={n.href}>{n.label}<ArrowUpRight size={14}/></Link>)}</div>
        <div className="footer-link-group"><h3>Services</h3>{services.map((service,i)=><Link key={service.title} href={"/services/"+serviceSlugs[i]}>{service.title}<ArrowUpRight size={14}/></Link>)}</div>
        <div className="footer-link-group"><h3>Commerce platforms</h3>{solutions.slice(0,4).map((solution,i)=><Link key={solution.title} href={"/solutions/"+solutionSlugs[i]}>{solution.title}<ArrowUpRight size={14}/></Link>)}<Link href="/contact">Contact us <ArrowUpRight size={14}/></Link></div>
      </div>
      <div className="studio-footer-divider"/>
      <div className="studio-footer-bottom"><span>© {new Date().getFullYear()} Ozarvi Technologies</span><Link href="/privacy">Privacy policy</Link><button type="button" onClick={()=>window.scrollTo({top:0,behavior:window.matchMedia("(prefers-reduced-motion: reduce)").matches?"instant":"smooth"})}>Back to top <span><ArrowUp size={16}/></span></button></div>
    </div>
  </footer>
}
export function Inquiry(){const [topic,setTopic]=useState("Enterprise software");const [message,setMessage]=useState("");return <form id="enquiry" className="inquiry" onSubmit={e=>{e.preventDefault();const text="Hello Ozarvi Technologies, I would like to discuss "+topic+". "+message;window.open("https://wa.me/?text="+encodeURIComponent(text),"_blank","noopener,noreferrer")}}><label htmlFor="topic">What are you exploring?</label><select id="topic" value={topic} onChange={e=>setTopic(e.target.value)}>{["Enterprise software","Enterprise AI","Digital commerce","Business automation","Cloud & DevOps","Quality engineering","Technology consulting","Other"].map(v=><option key={v}>{v}</option>)}</select><label htmlFor="message">Tell us about your project</label><textarea id="message" rows={5} required value={message} onChange={e=>setMessage(e.target.value)} placeholder="Your goals, existing systems or project requirements…"/><button className="button" type="submit">Open WhatsApp draft <MessageCircle size={18}/></button><small>Opens a draft in WhatsApp without a preselected recipient. You choose who receives it. No message is sent to Ozarvi automatically, and the website does not store your entries.</small></form>}
export function CaseExplorer(){const [filter,setFilter]=useState("All");const filters=["All","Client projects","Research & approaches"];return <><div className="filters" aria-label="Filter case studies">{filters.map(f=><button key={f} aria-pressed={filter===f} className={filter===f?"selected":""} onClick={()=>setFilter(f)}>{f}</button>)}</div><div className="card-grid case-grid">{caseStudies.map((c,i)=>({c,i})).filter(({c})=>filter==="All"||(filter==="Client projects"?c.status==="Partnership portfolio":c.status!=="Partnership portfolio")).map(({c,i})=><Link className="case-card" key={c.title} href={"/case-studies/"+caseSlugs[i]}><div className={"case-visual case-"+i}><span>{c.category}</span><b>{c.title}</b><div className="case-lines"/></div><div className="case-body"><span className="eyebrow">{c.status}</span><h3>{c.title}</h3><p>{c.summary}</p><span className="read-link">Read case study <ArrowRight size={17}/></span></div></Link>)}</div></>}

export function SiteShell({children}:{children:React.ReactNode}){const pathname=usePathname();const privateRoute=/^\/(admin|login|portal)(\/|$)/.test(pathname||"");if(privateRoute)return <>{children}</>;return <div className="marketing-shell"><a className="skip-link" href="#main">Skip to content</a><ScrollProgress/><NavigationLoader key={pathname}/><Header/>{children}<Footer/></div>}

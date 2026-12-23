import type {Metadata} from "next";
import Link from "../../../components/static-link";
import {notFound} from "next/navigation";
import {PageHero} from "../../../components/sections";
import {caseStudies,caseSlugs} from "../../../lib/content";
import {ArrowUpRight} from "lucide-react";
type Props={params:Promise<{slug:string}>};
export const dynamicParams=false;
export function generateStaticParams(){return caseSlugs.map(slug=>({slug}))}
export async function generateMetadata({params}:Props):Promise<Metadata>{const {slug}=await params;const study=caseStudies[caseSlugs.indexOf(slug)];return study?{title:study.title,description:study.summary,alternates:{canonical:"/case-studies/"+slug}}:{}}
export default async function Page({params}:Props){const {slug}=await params;const i=caseSlugs.indexOf(slug);if(i<0)notFound();const c=caseStudies[i];return <main id="main"><PageHero label="Case studies" title={c.title} description={c.summary}/><section className="section wrap case-detail"><aside><div className={"case-visual case-"+i}><span>{c.category}</span><b>{c.title}</b><div className="case-lines"/></div><div className="detail-panel"><span className="eyebrow">{c.status}</span><h3>Technology partnership portfolio</h3><p>Published portfolio from our past partnership</p><div className="metric-grid">{c.metrics.map(m=><div key={m.label}><strong>{m.value}</strong><span>{m.label}</span></div>)}</div><a className="read-link" href={c.url} target="_blank" rel="noreferrer">Original source <ArrowUpRight size={16}/></a></div></aside><article><span className="eyebrow">{c.category}</span>{[["The challenge",c.challenge],["The approach",c.solution],["Reported impact",c.impact]].map(([h,p])=><section key={h}><h2>{h}</h2><p>{p}</p></section>)}<div className="tags">{c.tags.map(t=><span key={t}>{t}</span>)}</div><p className="notice">Based on the original published case study. These outcomes describe the referenced project or sample and are not an independent performance guarantee or a claim of sole Ozarvi delivery.</p><Link className="section-link" href="/case-studies">← All case studies</Link></article></section></main>}

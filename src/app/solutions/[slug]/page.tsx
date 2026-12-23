import type {Metadata} from "next";
import Link from "../../../components/static-link";
import {notFound} from "next/navigation";
import {PageHero, Checklist, Process,  Heading} from "../../../components/sections";
import {solutions, solutionSlugs} from "../../../lib/content";
type Props={params:Promise<{slug:string}>};
export const dynamicParams=false;
export function generateStaticParams(){return solutionSlugs.map(slug=>({slug}))}
export async function generateMetadata({params}:Props):Promise<Metadata>{const {slug}=await params;const index=solutionSlugs.indexOf(slug);if(index<0)return {};return {title:solutions[index].title,description:solutions[index].body,alternates:{canonical:"/solutions/"+slug}}}
export default async function Page({params}:Props){const {slug}=await params;const index=solutionSlugs.indexOf(slug);if(index<0)notFound();const data=solutions[index];return <main id="main"><PageHero label="Solutions" title={data.title} description={data.body}/><section className="section wrap detail-grid"><div><span className="eyebrow">WHAT WE CAN HELP WITH</span><h2>{data.headline}</h2><p>{data.body}</p></div><div className="detail-panel"><Checklist items={data.features}/><Link className="button" href="/contact">Discuss your requirements</Link></div></section><section className="section soft"><div className="wrap"><Heading label="DELIVERY" title="An engineering-led approach."/><Process/></div></section><section className="wrap section"><Link className="section-link" href="/solutions">← All solutions</Link></section></main>}

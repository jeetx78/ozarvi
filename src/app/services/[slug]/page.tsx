import type {Metadata} from "next";
import Link from "../../../components/static-link";
import {notFound} from "next/navigation";
import {PageHero, Checklist, Process,  Heading} from "../../../components/sections";
import {services, serviceSlugs} from "../../../lib/content";
type Props={params:Promise<{slug:string}>};
export const dynamicParams=false;
export function generateStaticParams(){return serviceSlugs.map(slug=>({slug}))}
export async function generateMetadata({params}:Props):Promise<Metadata>{const {slug}=await params;const index=serviceSlugs.indexOf(slug);if(index<0)return {};return {title:services[index].title,description:services[index].description,alternates:{canonical:"/services/"+slug}}}
export default async function Page({params}:Props){const {slug}=await params;const index=serviceSlugs.indexOf(slug);if(index<0)notFound();const data=services[index];return <main id="main"><PageHero label="Services" title={data.title} description={data.description}/><section className="section wrap detail-grid"><div><span className="eyebrow">WHAT WE CAN HELP WITH</span><h2>{"Capabilities designed around your goals."}</h2><p>{data.description}</p></div><div className="detail-panel"><Checklist items={data.items}/><Link className="button" href="/contact">Discuss your requirements</Link></div></section><section className="section soft"><div className="wrap"><Heading label="DELIVERY" title="An engineering-led approach."/><Process/></div></section><section className="wrap section"><Link className="section-link" href="/services">← All services</Link></section></main>}

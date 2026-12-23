import type {Metadata} from "next";
import Link from "../../../components/static-link";
import {notFound} from "next/navigation";
import {PageHero, Checklist, Process,  Heading} from "../../../components/sections";
import {industries, industrySlugs, industryDetails} from "../../../lib/content";
type Props={params:Promise<{slug:string}>};
export const dynamicParams=false;
export function generateStaticParams(){return industrySlugs.map(slug=>({slug}))}
export async function generateMetadata({params}:Props):Promise<Metadata>{const {slug}=await params;const index=industrySlugs.indexOf(slug);if(index<0)return {};return {title:industries[index].title,description:industries[index].body,alternates:{canonical:"/industries/"+slug}}}
export default async function Page({params}:Props){const {slug}=await params;const index=industrySlugs.indexOf(slug);if(index<0)notFound();const data=industries[index];return <main id="main"><PageHero label="Industries" title={data.title} description={data.body}/><section className="section wrap detail-grid"><div><span className="eyebrow">WHAT WE CAN HELP WITH</span><h2>{industryDetails[index][0]}</h2><p>{data.body}</p></div><div className="detail-panel"><Checklist items={industryDetails[index].slice(1)}/><Link className="button" href="/contact">Discuss your requirements</Link></div></section><section className="section soft"><div className="wrap"><Heading label="DELIVERY" title="An engineering-led approach."/><Process/></div></section><section className="wrap section"><Link className="section-link" href="/industries">← All industries</Link></section></main>}

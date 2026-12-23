import type {Metadata} from "next";
import Link from "../../../components/static-link";
import {notFound} from "next/navigation";
import {PageHero} from "../../../components/sections";
import {articles} from "../../../lib/content";
type Props={params:Promise<{slug:string}>};
export const dynamicParams=false;
export function generateStaticParams(){return articles.map(a=>({slug:a.slug}))}
export async function generateMetadata({params}:Props):Promise<Metadata>{const {slug}=await params;const a=articles.find(x=>x.slug===slug);return a?{title:a.title,description:a.intro,alternates:{canonical:"/insights/"+slug}}:{}}
export default async function Page({params}:Props){const {slug}=await params;const a=articles.find(x=>x.slug===slug);if(!a)notFound();return <main id="main"><PageHero label="Insights" title={a.title} description={a.intro}/><article className="wrap section prose"><span className="eyebrow">{a.category}</span>{a.sections.map(([h,p])=><section key={h}><h2>{h}</h2><p>{p}</p></section>)}<Link className="section-link" href="/insights">← All insights</Link></article></main>}

import type {Metadata} from "next";
import {PageHero} from "../../components/sections";
import {Inquiry} from "../../components/site";
import {MessageCircle} from "lucide-react";
export const metadata:Metadata={title:"Contact",alternates:{canonical:"/contact"}};
export default function Page(){return <main id="main"><PageHero label="Contact" title="Let’s talk about your next project." description="Prepare an enquiry about what you want to build, modernise or automate."/><section className="section wrap detail-grid"><div><h2>Prepare your project enquiry.</h2><p>Direct contact details are temporarily unavailable. You can still prepare a project brief and open it in WhatsApp without a predefined recipient.</p><div className="contact-list"><div><a href="#enquiry"><MessageCircle size={19}/>Prepare WhatsApp enquiry</a></div></div></div><Inquiry/></section></main>}

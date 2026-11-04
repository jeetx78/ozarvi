"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, useReducedMotion, useScroll, useSpring } from "framer-motion";
import {
  ArrowDown, ArrowUpRight, Menu, X, Code2,
  BrainCircuit, Workflow, Cloud, Lightbulb, MoveUpRight,
  Phone, MessageCircle, Sparkles, Layers3, Rocket, RefreshCw,
} from "lucide-react";

const services = [
  { n: "01", title: "Software Engineering", icon: Code2, description: "Purpose-built digital products, platforms and applications shaped around the way your business works.", items: ["Custom applications", "Web platforms", "SaaS products", "Product engineering"] },
  { n: "02", title: "Applied AI", icon: BrainCircuit, description: "Practical intelligence that helps teams work with information, make decisions and serve customers better.", items: ["AI agents", "LLM integration", "RAG systems", "Intelligent assistants"] },
  { n: "03", title: "Business Automation", icon: Workflow, description: "Connected workflows that reduce repetitive work and let people focus on what actually moves the business forward.", items: ["Workflow automation", "CRM integration", "API orchestration", "Process optimisation"] },
  { n: "04", title: "Cloud & Infrastructure", icon: Cloud, description: "Reliable technical foundations, from deployment and architecture to the systems that support growth.", items: ["Cloud deployment", "DevOps foundations", "System architecture", "Infrastructure"] },
];

const stack = [
  ["FRONTEND", "React", "Next.js", "TypeScript"],
  ["BACKEND", "Python", "Node.js", "Java"],
  ["APPLIED AI", "LLMs", "AI Agents", "RAG"],
  ["AUTOMATION", "n8n", "APIs", "Webhooks"],
  ["INFRASTRUCTURE", "Docker", "Cloud", "CI/CD"],
  ["DATA", "MongoDB", "PostgreSQL", "MySQL"],
];

const method = [
  { n: "01", label: "CLARITY", title: "Understand the real problem.", body: "We start with your people, processes and priorities. The right solution begins with asking better questions.", icon: Sparkles },
  { n: "02", label: "DIRECTION", title: "Design the right system.", body: "We map the experience, architecture and technology around the outcome—not around a trend.", icon: Layers3 },
  { n: "03", label: "ENGINEERING", title: "Build with intent.", body: "We turn the plan into dependable software, intelligent workflows and useful digital products.", icon: Rocket },
  { n: "04", label: "MOMENTUM", title: "Improve as you grow.", body: "We test, refine and help your technology evolve as your business and its needs change.", icon: RefreshCw },
];

const approach = [
  ["01", "Understand", "We start with the problem, the people involved and the outcome that matters. Technology comes after clarity."],
  ["02", "Design & engineer", "We shape the right solution, make deliberate technical choices and build with care."],
  ["03", "Improve", "We test, refine and help the solution evolve as your business and its needs change."],
];

const contacts = [
  { number: "+91 92105 00410", raw: "919210500410", label: "PHONE / WHATSAPP" },
  { number: "+91 95048 59134", raw: "919504859134", label: "PHONE / WHATSAPP" },
];

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 100, damping: 30, restDelta: 0.001 });

  const closeMenu = () => setMenuOpen(false);
  const reveal = reduceMotion ? {} : {
    initial: { opacity: 0, y: 28 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.15 },
    transition: { duration: 0.7, ease: "easeOut" as const },
  };

  return (
    <main id="top">
      <motion.div className="scroll-progress" style={{ scaleX: progress }} />
      <header className="navbar">
        <a href="#top" className="brand" aria-label="Ozarvi home" onClick={closeMenu}>
          <Image src="/ozarvi-wordmark.png" alt="Ozarvi" width={218} height={58} priority className="brand-image" />
        </a>
        <nav className={menuOpen ? "nav-links nav-open" : "nav-links"} aria-label="Main navigation">
          {[["Services", "#services"], ["Our method", "#method"], ["Approach", "#approach"], ["About", "#about"]].map(([label, href]) =>
            <a key={label} href={href} onClick={closeMenu}>{label}</a>
          )}
          <a className="mobile-contact" href="#connect" onClick={closeMenu}>Talk to us <ArrowUpRight size={15} /></a>
        </nav>
        <a className="nav-cta" href="#connect">Talk to us <ArrowUpRight size={16} /></a>
        <button className="menu-toggle" aria-label={menuOpen ? "Close menu" : "Open menu"} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? <X /> : <Menu />}
        </button>
      </header>

      <section className="hero">
        <div className="hero-grid" aria-hidden="true" />

        <div className="hero-topline">
          <span><i /> INDEPENDENT TECHNOLOGY COMPANY</span>
          <span>EST. FOR WHAT&apos;S NEXT — 2026</span>
        </div>

        <div className="hero-main">
          <div className="hero-copy">
            <motion.div
              className="eyebrow"
              initial={reduceMotion ? false : { opacity: 0, y: 15 }}
              animate={reduceMotion ? {} : { opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              SOFTWARE ENGINEERING <i /> APPLIED AI <i /> AUTOMATION
            </motion.div>

            <motion.h1
              initial={reduceMotion ? false : { opacity: 0, y: 35 }}
              animate={reduceMotion ? {} : { opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.1 }}
            >
              We build what<br />
              <span>moves business</span><br />
              forward.
            </motion.h1>

            <motion.div
              className="hero-bottom"
              initial={reduceMotion ? false : { opacity: 0, y: 20 }}
              animate={reduceMotion ? {} : { opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.3 }}
            >
              <p>
                From intelligent software to connected systems,
                we turn complex challenges into technology that
                makes a measurable difference.
              </p>

              
            </motion.div>
          </div>
        </div>

        <div className="hero-bottomline">
          <span>ENGINEERING WHAT&apos;S NEXT.</span>
          <span>THINK CLEAR. BUILD BETTER. <b>↗</b></span>
        </div>
      </section>

      <section className="intro section-pad">
        <motion.div className="section-label" {...reveal}><span>01 / THE IDEA</span><div className="label-line" /></motion.div>
        <motion.div className="intro-copy" {...reveal}>
          <h2>Technology should make business <em>work better.</em></h2>
          <p>OZARVI brings engineering, applied intelligence and practical thinking together. We help turn complicated processes and ambitious ideas into useful, dependable technology.</p>
        </motion.div>
      </section>

      <section id="services" className="services section-pad">
        <div className="section-heading">
          <div><span className="section-kicker">02 / WHAT WE DO</span><h2>BUILD.<br /><em>WHAT&apos;S NEXT.</em></h2></div>
          <p>Different disciplines. One engineering mindset. We bring the right capabilities together around the problem you need to solve.</p>
        </div>
        <div className="service-list">
          {services.map((service, i) => {
            const Icon = service.icon;
            return <motion.article className="service-row" key={service.n} {...reveal} transition={{ duration: 0.6, delay: i * 0.08 }} whileHover={reduceMotion ? {} : { x: 8 }}>
              <span className="service-number">{service.n}</span>
              <div className="service-name"><Icon size={23} strokeWidth={1.5} /><h3>{service.title}</h3></div>
              <div className="service-description"><p>{service.description}</p><div className="service-tags">{service.items.map(item => <span key={item}>{item}</span>)}</div></div>
              <ArrowUpRight className="service-arrow" size={21} />
            </motion.article>;
          })}
        </div>
      </section>

      <section id="method" className="method-section section-pad">
        <div className="method-heading">
          <motion.div {...reveal}>
            <span className="section-kicker">03 / THE OZARVI SYSTEM</span>
            <h2>FROM FIRST<br /><em>THOUGHT TO IMPACT.</em></h2>
          </motion.div>
          <motion.p {...reveal}>A clear path from an early idea to technology that works in the real world. No unnecessary complexity. Just thoughtful engineering at every step.</motion.p>
        </div>
        <div className="method-grid">
          {method.map((item, i) => {
            const Icon = item.icon;
            return <motion.article className="method-card" key={item.n} {...(reduceMotion ? {} : { initial: { opacity: 0, y: 45 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true, amount: 0.2 }, transition: { duration: 0.65, delay: i * 0.1 } })} whileHover={reduceMotion ? {} : { y: -8 }}>
              <div className="method-card-top"><span>{item.n} / {item.label}</span><Icon size={22} strokeWidth={1.4} /></div>
              <h3>{item.title}</h3>
              <p>{item.body}</p>
              <span className="method-arrow"><ArrowUpRight size={18} /></span>
            </motion.article>;
          })}
        </div>
        <div className="method-marquee" aria-hidden="true"><div>ENGINEER WITH INTENT <i>✳</i> BUILD FOR PEOPLE <i>✳</i> MAKE IT WORK BETTER <i>✳</i> ENGINEER WITH INTENT <i>✳</i> BUILD FOR PEOPLE <i>✳</i></div></div>
      </section>

      <section className="technology section-pad">
        <div className="tech-top"><span className="section-kicker">04 / THE TOOLKIT</span><span className="tech-side-note">TOOLS CHANGE. PRINCIPLES DON&apos;T.</span></div>
        <h2>The tools are different.<br /><em>The engineering mindset isn&apos;t.</em></h2>
        <p className="tech-intro">We choose technology to fit the problem—not the other way around. Our toolkit is adaptable, practical and always evolving.</p>
        <div className="stack-grid">{stack.map(([category, ...items]) => <motion.div className="stack-cell" key={category} {...reveal}><span>{category}</span><div>{items.map(item => <b key={item}>{item}</b>)}</div></motion.div>)}</div>
      </section>

      <section id="approach" className="approach section-pad">
        <div className="section-heading"><div><span className="section-kicker">05 / HOW WE WORK</span><h2>Thoughtful from<br /><em>the first question.</em></h2></div><p>Good outcomes come from understanding the context, making clear decisions and staying close to the details.</p></div>
        <div className="approach-grid">{approach.map(([n, title, desc], i) => <motion.div key={n} {...reveal} transition={{ duration: 0.6, delay: i * 0.1 }}><span>{n}</span><h3>{title}</h3><p>{desc}</p></motion.div>)}</div>
        <div className="consulting-note"><Lightbulb size={21} /><p><b>Need help deciding what to build?</b> We can work with you on technical direction, product thinking and solution design before development begins.</p></div>
      </section>

      <section id="about" className="about section-pad">
        <div className="about-label"><span className="section-kicker">06 / WHY OZARVI</span><div className="about-symbol"><Image src="/ozarvi-symbol.png" alt="" width={70} height={62} /></div></div>
        <motion.div className="about-copy" {...reveal}><h2>Technology for a reason.<br /><em>Engineering with intent.</em></h2>
          <p>We don&apos;t believe in technology for technology&apos;s sake.</p>
          <p>We started OZARVI with a simple idea: businesses shouldn&apos;t have to adapt themselves around inefficient systems.</p>
          <p>We bring engineering, intelligence and practical thinking together to build technology that solves real problems.</p>
          <p>The objective isn&apos;t to build more software.<br /><b>It&apos;s to make things work better.</b></p>
        </motion.div>
      </section>

      <section id="connect" className="connect-section section-pad">
        <motion.div className="connect-intro" {...reveal}>
          <span className="section-kicker">07 / START A CONVERSATION</span>
          <h2>HAVE A CHALLENGE?<br /><em>LET&apos;S ENGINEER IT.</em></h2>
          <p>Tell us what you want to build, improve or make possible. Reach out directly—we&apos;d be glad to talk.</p>
        </motion.div>
        <div className="connect-contacts">
          <span className="connect-label">CALL OR WHATSAPP</span>
          {contacts.map((contact) => <div className="contact-line" key={contact.raw}>
            <div><small>{contact.label}</small><a className="contact-number" href={`tel:+${contact.raw}`}><Phone size={17} />{contact.number}</a></div>
            <a className="whatsapp-link" href={`https://wa.me/${contact.raw}?text=Hello%20OZARVI%2C%20I%27d%20like%20to%20discuss%20a%20project.`} target="_blank" rel="noreferrer" aria-label={`Chat with OZARVI on WhatsApp at ${contact.number}`}><MessageCircle size={17} /> WhatsApp <ArrowUpRight size={15} /></a>
          </div>)}
          <p className="connect-note">Direct line. No forms, no unnecessary steps.</p>
        </div>
      </section>

      <footer className="footer">
        <div className="footer-topline"><span>OZARVI / INDEPENDENT TECHNOLOGY COMPANY</span><a href="#top">BACK TO TOP <MoveUpRight size={14} /></a></div>
        <div className="footer-main-grid">
          <div className="footer-brand-block">
            <a href="#top" className="footer-brand"><Image src="/ozarvi-symbol.png" alt="" width={38} height={35} /><span>Ozarvi<span className="footer-dot">.</span></span></a>
            <p>Engineering software, intelligence and automation for what comes next.</p>
            <span className="footer-tagline">ENGINEERING WHAT&apos;S NEXT.</span>
          </div>
          <div className="footer-column"><span>EXPLORE</span><a href="#services">Services</a><a href="#method">Our method</a><a href="#approach">Approach</a><a href="#about">About OZARVI</a></div>
          <div className="footer-column footer-connect"><span>CONNECT DIRECTLY</span>{contacts.map(contact => <div key={contact.raw}><a href={`tel:+${contact.raw}`}>{contact.number}</a><a className="footer-wa" href={`https://wa.me/${contact.raw}`} target="_blank" rel="noreferrer">WhatsApp ↗</a></div>)}</div>
        </div>
        <div className="footer-wordmark" aria-hidden="true">OZARVI<span>.</span></div>
        <div className="footer-bottom"><span>© 2026 OZARVI. ALL RIGHTS RESERVED.</span><span>BUILT WITH INTENTION.</span><a href="#top">BACK TO TOP ↑</a></div>
      </footer>
    </main>
  );
}

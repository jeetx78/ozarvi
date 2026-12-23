import { Code2, BrainCircuit, Workflow, Cloud, Lightbulb, Sparkles, Layers3, Rocket, RefreshCw } from "lucide-react";

export const services = [
  { n: "01", title: "Cloud-native Platform Engineering", icon: Code2, description: "Design and evolve enterprise applications using modular architectures, Java and Spring Boot, with reliable delivery and maintainability in mind.", items: ["Java & Spring Boot", "Microservices & REST APIs", "Docker & Kubernetes", "React & Next.js"] },
  { n: "02", title: "Enterprise AI Engineering", icon: BrainCircuit, description: "Embed AI into established enterprise applications through intelligent search, contextual assistants and agent-led workflows.", items: ["Agentic AI & copilots", "Retrieval-augmented generation (RAG)", "Vector & semantic search", "LLM integration and evaluation"] },
  { n: "03", title: "Commerce Implementation & Integration", icon: Layers3, description: "Implement and connect enterprise commerce platforms for B2B and B2C operations, from storefronts and catalogues to payment and order systems.", items: ["HCL Commerce", "Salesforce Commerce Cloud", "Shopify Plus", "Adobe Commerce (Magento)", "ERP, CRM & OMS integration"] },
  { n: "04", title: "Legacy Modernisation & Automation", icon: Workflow, description: "Reduce technical debt by assessing existing applications, upgrading commerce platforms and gradually replacing bottlenecks with connected services.", items: ["HCL Commerce upgrades & migration", "Monolith-to-microservices migration", "CRM & business workflow automation", "Performance engineering"] },
  { n: "05", title: "Cloud & DevOps Engineering", icon: Cloud, description: "Plan and operate cloud-based environments with repeatable deployments, infrastructure automation and operational visibility.", items: ["AWS, Azure & Google Cloud", "Kubernetes & Helm", "CI/CD pipelines", "Observability & performance"] },
  { n: "06", title: "Quality Engineering & Managed Support", icon: RefreshCw, description: "Validate critical customer journeys and integrations, automate regression checks and plan ongoing application maintenance around agreed support needs.", items: ["Functional & API testing", "Agent-assisted QA", "Performance testing", "Application monitoring & maintenance"] },
  { n: "07", title: "Solution Architecture & Consulting", icon: Lightbulb, description: "Assess current systems, identify integration risks and turn business requirements into an actionable architecture and engineering roadmap.", items: ["Architecture reviews", "Technology selection", "Integration strategy", "Modernisation roadmap"] },
];

export const solutions = [
  { title: "HCL Commerce", icon: Layers3, headline: "Modernise enterprise B2B and B2C commerce.", body: "Plan HCL Commerce implementations, version upgrades and integrations while preserving the business rules and transactional workflows that matter.", features: ["Platform upgrades & migration", "Storefront and catalogue customisation", "Search and Solr integration", "Performance and infrastructure optimisation"] },
  { title: "Salesforce Commerce Cloud", icon: Cloud, headline: "Connect commerce with customer data.", body: "Design Salesforce commerce experiences and integrations that connect digital storefronts with customer service, marketing and sales workflows.", features: ["B2B & B2C commerce", "CRM and order integration", "API-led data exchange", "Commerce journey optimisation"] },
  { title: "Shopify Plus", icon: Rocket, headline: "Create flexible direct-to-consumer commerce.", body: "Plan Shopify Plus storefronts and headless commerce implementations, connecting inventory and fulfilment to the customer experience.", features: ["Storefront implementation", "Headless commerce", "Platform migration", "Payment, inventory and fulfilment integration"] },
  { title: "Adobe Commerce (Magento)", icon: Code2, headline: "Build commerce around complex requirements.", body: "Design customised Adobe Commerce experiences for demanding catalogues, multi-store operations and enterprise integration requirements.", features: ["Magento platform development", "Commerce extensions & integrations", "Catalogue and multi-store architecture", "Performance and upgrade planning"] },
  { title: "Intelligent commerce", icon: Layers3, headline: "Make every step of commerce work together.", body: "Create B2B and B2C platforms that connect the shopping experience with business operations. Enhance discovery, streamline transactions and integrate existing systems.", features: ["HCL Commerce modernisation and integration", "Headless storefronts & product catalogues", "Search, pricing, order and payment integrations", "ERP, CRM and inventory connectivity"] },
  { title: "AI-enabled enterprises", icon: BrainCircuit, headline: "Put AI to work where it matters.", body: "Extend existing software with intelligent capabilities instead of replacing everything. Start with carefully scoped use cases, evaluate performance and keep people in control of key decisions.", features: ["AI assistants grounded in business knowledge", "Intent-aware search and document processing", "Agent-assisted tasks and workflows", "Evaluation, access controls and human review"] },
  { title: "Modern digital platforms", icon: Code2, headline: "Build systems ready for the next stage.", body: "Turn legacy applications and fragmented business tools into connected, maintainable digital platforms with a clear architecture.", features: ["Custom portals and enterprise applications", "REST APIs and service integrations", "Cloud migration and release automation", "Performance, testing and ongoing maintenance"] },
  { title: "Connected operations", icon: Workflow, headline: "Reduce the work between the work.", body: "Automate repetitive handoffs and connect your tools so that information arrives when and where it is needed.", features: ["Lead management and sales workflows", "Messaging and notification automation", "Data synchronisation and reporting", "Approvals, alerts and operational dashboards"] },
];

export const industries = [
  { title: "Retail & Commerce", body: "B2B and B2C storefronts, product discovery, catalogues and order workflows." },
  { title: "Healthcare & Life Sciences", body: "Digital product catalogues, inquiry management and customer-facing B2B portals." },
  { title: "Transportation & Mobility", body: "Booking platforms, customer workflows, responsive applications and backend services." },
  { title: "Enterprise & Professional Services", body: "Internal business platforms, software modernisation, system integrations and automation." },
  { title: "Real Estate & Property", body: "Digital property platforms, lead management and document-focused workflows." },
  { title: "Technology & Software", body: "Product development, AI research and engineering, quality automation and cloud foundations." },
];

export const caseStudies = [
  {
    title: "SV Lifecare", category: "Healthcare & B2B Commerce", status: "Partnership portfolio",
    summary: "Moving a healthcare supplier from disconnected spreadsheets and printed catalogues to a searchable online sales portal.",
    challenge: "Sales teams repeatedly shared product information by hand, making it difficult to maintain an up-to-date catalogue and onboard business customers.",
    solution: "The published case study reports that the project introduced a central product catalogue, self-service browsing, enquiry flows and administrative tools for updating listings.",
    impact: "The original case study reports improved sales productivity and fewer manual ordering errors.",
    metrics: [{ value: "500+", label: "Digitised products" }, { value: "55%", label: "Reported sales efficiency improvement" }],
    tags: ["B2B portal", "Product catalogue", "Sales workflows"],
    url: "https://dvanta.com/case-studies/sv-lifecare/",
  },
  {
    title: "Wizz Cabs", category: "Transportation & Mobility", status: "Partnership portfolio",
    summary: "A modern booking and customer experience platform for a taxi and airport transfer business in Perth, Australia.",
    challenge: "The business needed a faster, mobile-friendly experience that made ride enquiries easier and could support future growth.",
    solution: "A responsive Next.js frontend was paired with Spring Boot services, REST APIs and a MySQL database to modernise the digital platform.",
    impact: "The published case study describes faster page loading, improved cross-device usability and a more extensible technical foundation.",
    metrics: [{ value: "Next.js", label: "Responsive frontend" }, { value: "Spring Boot", label: "Backend architecture" }],
    tags: ["Booking experience", "API engineering", "Digital transformation"],
    url: "https://dvanta.com/case-studies/wizz-cabs/",
  },
  {
    title: "HCL Commerce Modernisation", category: "Enterprise Commerce", status: "Reference architecture",
    summary: "A structured approach to upgrading a legacy HCL Commerce environment and reducing technical debt.",
    challenge: "Older commerce versions, unsupported databases and manual release processes make upgrades increasingly difficult and risky.",
    solution: "Plan the platform and database upgrade, assess legacy customisations, introduce containerised delivery and establish automated release pipelines.",
    impact: "The modernisation approach is designed to reduce reliance on obsolete infrastructure and improve maintainability.",
    metrics: [{ value: "V8 → V9", label: "Platform transition" }, { value: "CI/CD", label: "Release automation" }],
    tags: ["Commerce", "Database migration", "DevOps"],
    url: "https://dvanta.com/case-studies/",
  },
  {
    title: "Agentic Search for HCL Commerce", category: "Enterprise AI & Commerce", status: "Published partner delivery",
    summary: "An AI-assisted search integration that interprets conversational product queries in an enterprise HCL Commerce environment.",
    challenge: "Traditional keyword matching can miss products when customers describe their needs in everyday language.",
    solution: "The published reference describes an agentic search architecture that interprets user intent, extends HCL Commerce and connects natural-language queries with Solr.",
    impact: "The original case study reports a delivered integration and presents caching and fallback results from its demonstration. These are partner-reported results, not independent Ozarvi benchmarks.",
    metrics: [{ value: "HCL", label: "Commerce platform" }, { value: "Solr", label: "Search integration" }],
    tags: ["Semantic search", "HCL Commerce", "AI integration"],
    url: "https://dvanta.com/case-studies/",
  },
  {
    title: "Autonomous QA Testing", category: "AI & Quality Engineering", status: "Partner R&D",
    summary: "An agent-driven quality engineering platform that explores applications, generates tests and reports software issues.",
    challenge: "Manual regression testing becomes difficult to scale across large websites, devices and release cycles.",
    solution: "The original research team developed a Docker-packaged QA system using agents for application discovery, test planning, browser and API validation, and failure investigation.",
    impact: "The original research team reports an audit covering 54 pages with a website quality score of 87%. These are results from its published audit, not guaranteed outcomes.",
    metrics: [{ value: "54", label: "Pages in sample audit" }, { value: "87%", label: "Reported website quality score" }],
    tags: ["Agentic AI", "QA automation", "Docker"],
    url: "https://dvanta.com/case-studies/",
  },
];

export const stack = [
  ["COMMERCE PLATFORMS", "HCL Commerce", "Salesforce Commerce Cloud", "Shopify Plus", "Adobe Commerce"],
  ["APPLICATION ENGINEERING", "Java", "Spring Boot", "React", "Next.js", "TypeScript"],
  ["ENTERPRISE AI", "LLMs", "AI Agents", "RAG", "Vector Search"],
  ["INTEGRATION & AUTOMATION", "REST APIs", "Webhooks", "n8n", "Solr"],
  ["CLOUD & DEVOPS", "AWS", "Azure", "Google Cloud", "Docker", "Kubernetes", "Helm", "CI/CD"],
  ["DATA", "PostgreSQL", "MySQL", "MongoDB"],
];

export const method = [
  { n: "01", label: "DISCOVERY", title: "Understand & align.", body: "Review the business goals, current systems, users and constraints. Define what success looks like.", icon: Sparkles },
  { n: "02", label: "ARCHITECTURE", title: "Plan the right system.", body: "Design the technical architecture, user experience, integration strategy and delivery roadmap.", icon: Layers3 },
  { n: "03", label: "DELIVERY", title: "Develop, test & launch.", body: "Build iteratively, validate functionality and performance, and plan a dependable rollout.", icon: Rocket },
  { n: "04", label: "EVOLUTION", title: "Measure & improve.", body: "Review outcomes, resolve issues and evolve the platform as requirements change.", icon: RefreshCw },
];

export const approach = [
  ["01", "Business-first engineering", "We connect technical decisions with the outcomes your teams and customers actually need."],
  ["02", "Integration over disruption", "Where it makes sense, we extend and modernise the systems you already rely on instead of starting over."],
  ["03", "Built for maintainability", "Clear architecture, testing, documentation and responsible engineering are part of the solution from the start."],
];

export const serviceSlugs = ["software-engineering","enterprise-ai","digital-commerce","process-automation","cloud-devops","quality-engineering","technology-consulting"];
export const solutionSlugs = ["hcl-commerce","salesforce-commerce","shopify-plus","adobe-commerce","intelligent-commerce","enterprise-ai","digital-platforms","connected-operations"];
export const caseSlugs = ["sv-lifecare","wizz-cabs","hcl-commerce-modernisation","ai-commerce-search","autonomous-qa"];
export const industrySlugs = ["retail-commerce","healthcare","transportation","enterprise-services","real-estate","technology"];
export const industryDetails = [
 ["Bring product information, transactions and fulfilment into a connected experience.", "Catalogues and merchandising", "Customer-facing storefronts", "Inventory and order integrations"],
 ["Make product information and business enquiries easier to manage without compromising operational control.", "B2B product portals", "Workflow and enquiry management", "Role-based information access"],
 ["Create digital experiences that make booking, dispatch and customer communication easier.", "Booking journeys", "Backend platform integrations", "Customer notifications"],
 ["Reduce friction in business operations by designing around existing processes and systems.", "Internal applications", "CRM and ERP integration", "Document and approval workflows"],
 ["Connect listing information, leads and document workflows across the property journey.", "Property discovery platforms", "Lead capture and follow-up", "Document intelligence"],
 ["Build reliable software foundations and accelerate engineering workflows.", "Cloud-ready product development", "Automated testing", "APIs and developer platforms"],
];
export const articles = [
 {slug:"ai-without-replacing-systems",title:"Introducing AI without replacing your existing systems",category:"Artificial intelligence",intro:"A practical way to identify where intelligent features can help, while keeping established business systems dependable.",sections:[["Start with a defined workflow","Choose a task where success is observable: finding a document, routing an enquiry or summarising a collection of records. Establish a baseline before introducing AI."],["Connect knowledge with controls","Use the organisation’s approved sources, minimise access to sensitive information and design integrations around existing permissions. Keep human review for consequential decisions."],["Evaluate before scaling","Test relevance, error cases, latency and cost against real examples. Improve in small increments rather than replacing a proven workflow in one release."]]},
 {slug:"commerce-modernisation",title:"A practical roadmap for commerce modernisation",category:"Digital commerce",intro:"Modernising an established commerce platform is as much about risk management as technology.",sections:[["Map what already works","Document catalogues, pricing, order flows, customisations and integrations. Identify the business-critical capabilities that must survive a migration."],["Prioritise the foundation","Assess infrastructure, supported dependencies, testing coverage and deployment pipelines. Modernise the parts that create the greatest risk or operational overhead first."],["Measure and release incrementally","Validate migrated data and core customer journeys in staging. Use phased rollout, observability and a rollback plan before switching production traffic."]]},
 {slug:"automation-that-lasts",title:"Building business automations that last",category:"Engineering",intro:"A durable automation should be understandable, observable and resilient to normal operational change.",sections:[["Understand the handoff","Identify where information moves between people and systems. Establish ownership and a clear trigger, output and exception pathway."],["Design for failure","Add retries with limits, deduplication, validation and escalation for unexpected inputs. Avoid silently dropping events or creating repeat records."],["Make the workflow maintainable","Document integrations and dependencies, monitor outcomes and keep a manual recovery path. Review the automation when business rules change."]]},
];

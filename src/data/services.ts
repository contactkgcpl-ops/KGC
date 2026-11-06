import consultingImg from "@/assets/consulting.jpg";
import engineeringImg from "@/assets/engineering.jpg";
import aboutImg from "@/assets/about.jpg";
import heroImg from "@/assets/hero-factory.jpg";
import foodImg from "@/assets/ind-food.jpg";
import chemImg from "@/assets/ind-chemical.jpg";
import autoImg from "@/assets/ind-auto.jpg";
import pharmaImg from "@/assets/ind-pharma.jpg";

export type Division = "consulting" | "engineering";

export interface Service {
  slug: string;
  division: Division;
  code: string;
  title: string;
  short: string;
  overview: string;
  why: string;
  offer: string[];
  activities: string[];
  problems: string[];
  deliverables: string[];
  approach: { title: string; text: string }[];
  industries: string[];
  faqs: { q: string; a: string }[];
  image: string;
}

const standardApproach = (focus: string) => [
  { title: "Site Study", text: `On-ground review of ${focus}, current practices and available data.` },
  { title: "Analysis", text: "Structured analysis to separate root causes from symptoms." },
  { title: "Recommendations", text: "Practical, prioritised actions sized to your operation." },
  { title: "Handover & Support", text: "Clear documentation and guidance to support implementation." },
];

export const consultingServices: Service[] = [
  {
    slug: "cost-control-audit",
    division: "consulting",
    code: "IC-01",
    title: "Cost Control Audit",
    short: "Identify cost leakages and build a sharper manufacturing cost structure.",
    overview:
      "Understand where money is being spent, identify operational cost leakages and develop practical opportunities to improve manufacturing cost efficiency.",
    why: "Margins in manufacturing are rarely lost in one place. They erode quietly across materials, utilities, labour and overheads. A structured cost audit makes these leakages visible, so management can act on facts rather than assumptions.",
    offer: [
      "Manufacturing cost structure review",
      "Material cost analysis",
      "Labour and overhead assessment",
      "Utility consumption analysis",
      "Process-wise cost leakage identification",
      "Cost variance analysis",
      "Cost monitoring framework",
    ],
    activities: [
      "Review of cost sheets, BOMs and standard costs",
      "Shop-floor observation of material and utility usage",
      "Process-wise mapping of cost drivers",
      "Variance analysis between standard and actual costs",
      "Workshops with finance and production teams",
    ],
    problems: [
      "Rising production costs without a clear explanation",
      "Product costing that does not reflect actual consumption",
      "High utility bills with limited visibility by process",
      "Overheads growing faster than output",
    ],
    deliverables: [
      "Cost audit observations",
      "Cost improvement opportunities",
      "Cost analysis framework",
      "Recommended action plan",
      "Monitoring indicators",
    ],
    approach: standardApproach("cost structures"),
    industries: ["Food & Beverage", "FMCG", "Chemicals", "Packaging", "Textiles"],
    faqs: [
      { q: "How long does a cost control audit typically take?", a: "Most audits take four to eight weeks depending on plant size, number of product lines and the availability of cost data." },
      { q: "Do you need access to our financial data?", a: "We work with cost sheets, consumption records and production data. All information is handled under strict confidentiality." },
      { q: "Will the audit disrupt production?", a: "No. Our team observes and collects data alongside normal operations, coordinating closely with your plant team." },
    ],
    image: consultingImg,
  },
  {
    slug: "production-planning-control",
    division: "consulting",
    code: "IC-02",
    title: "Production Planning & Control",
    short: "Connect demand, capacity, materials and manpower into one plan.",
    overview:
      "Connect demand, production capacity, materials and manpower through a structured planning and monitoring framework.",
    why: "Without disciplined planning, plants oscillate between idle capacity and overtime. A clear PPC framework improves delivery reliability, machine utilisation and inventory control at the same time.",
    offer: [
      "Production capacity assessment",
      "Demand and production planning",
      "Production scheduling",
      "Machine utilisation analysis",
      "Manpower planning",
      "Inventory coordination",
      "Bottleneck identification",
      "Production performance monitoring",
    ],
    activities: [
      "Capacity mapping by line, machine and shift",
      "Review of planning cycles and sales–production alignment",
      "Bottleneck and changeover analysis",
      "Design of scheduling and review routines",
      "Definition of planning KPIs",
    ],
    problems: [
      "Frequent missed delivery commitments",
      "Excess inventory alongside material shortages",
      "Under-utilised machines and unplanned overtime",
      "Planning that depends on a few individuals",
    ],
    deliverables: [
      "Production planning framework",
      "Capacity utilisation assessment",
      "Production scheduling structure",
      "KPI monitoring recommendations",
      "Improvement roadmap",
    ],
    approach: standardApproach("planning processes and capacity"),
    industries: ["Automotive", "FMCG", "Packaging", "Textiles", "Pharmaceuticals"],
    faqs: [
      { q: "Do we need ERP software for this?", a: "No. The framework works with your existing tools, from spreadsheets to ERP, and we recommend system improvements only where they add value." },
      { q: "Can you work with multi-plant operations?", a: "Yes. We can design planning structures for single plants or coordinated multi-site operations." },
      { q: "How quickly will we see changes?", a: "Planning routines can often be introduced within weeks; deeper capacity changes follow the improvement roadmap." },
    ],
    image: aboutImg,
  },
  {
    slug: "quality-management-audit",
    division: "consulting",
    code: "IC-03",
    title: "Quality Management Audit",
    short: "Strengthen quality systems and reduce recurring defects.",
    overview:
      "Strengthen manufacturing quality processes, identify recurring defects and improve process consistency.",
    why: "Every rejection and rework cycle consumes capacity, materials and customer trust. A focused quality audit identifies where defects originate and how controls can be made more reliable.",
    offer: [
      "Quality system review",
      "Inspection process assessment",
      "Defect and rejection analysis",
      "Rework analysis",
      "Root cause assessment",
      "Corrective action review",
      "Quality monitoring recommendations",
    ],
    activities: [
      "Review of quality documentation and inspection records",
      "Stage-wise defect mapping",
      "Root cause workshops with production and QA teams",
      "Evaluation of CAPA effectiveness",
      "Recommendations for in-process controls",
    ],
    problems: [
      "Recurring customer complaints",
      "High rejection or rework rates",
      "Inspection-heavy rather than prevention-led quality",
      "Corrective actions that do not stick",
    ],
    deliverables: [
      "Quality gap assessment",
      "Quality audit observations",
      "Process control recommendations",
      "Improvement roadmap",
    ],
    approach: standardApproach("quality systems and inspection"),
    industries: ["Pharmaceuticals", "Automotive", "Food & Beverage", "Packaging", "Chemicals"],
    faqs: [
      { q: "Is this a certification audit?", a: "No. This is an operational improvement audit, though it can help you prepare for certification audits." },
      { q: "Which quality standards do you reference?", a: "We align recommendations with recognised practices relevant to your industry and customer requirements." },
      { q: "Do you help implement corrective actions?", a: "We provide clear recommendations and can support implementation through a follow-on engagement." },
    ],
    image: pharmaImg,
  },
  {
    slug: "wastage-yield-optimisation",
    division: "consulting",
    code: "IC-04",
    title: "Wastage & Yield Optimisation",
    short: "Improve material utilisation and recover lost yield.",
    overview:
      "Improve material utilisation, reduce production losses and identify opportunities to improve yield.",
    why: "Material is often the largest single cost in manufacturing. Small losses at each stage compound into significant yield gaps that directly affect profitability.",
    offer: [
      "Material input-output analysis",
      "Process-wise wastage mapping",
      "Yield assessment",
      "Scrap and rework analysis",
      "Production loss identification",
      "Process efficiency review",
    ],
    activities: [
      "Mass balance across key processes",
      "Stage-wise loss measurement",
      "Scrap categorisation and analysis",
      "Review of handling, storage and process parameters",
      "Prioritisation of loss-reduction opportunities",
    ],
    problems: [
      "Yield below expected or standard levels",
      "Unexplained material losses",
      "High scrap or reprocessing volumes",
      "No stage-wise visibility of losses",
    ],
    deliverables: [
      "Yield analysis report",
      "Wastage assessment",
      "Loss-point identification",
      "Improvement recommendations",
      "Monitoring framework",
    ],
    approach: standardApproach("material flows and losses"),
    industries: ["Food & Beverage", "Agro-processing", "Chemicals", "Textiles", "Packaging"],
    faqs: [
      { q: "What data do you need to start?", a: "Basic input, output and consumption records. Where data is limited, we establish measurement during the engagement." },
      { q: "Does this cover process waste as well as material?", a: "Our primary focus is material and yield, while noting time and process inefficiencies we observe." },
      { q: "Can this be combined with a cost audit?", a: "Yes. The two services are frequently combined for a complete view of manufacturing economics." },
    ],
    image: foodImg,
  },
  {
    slug: "food-safety-compliance",
    division: "consulting",
    code: "IC-05",
    title: "Food Safety & Compliance",
    short: "Safer, more controlled food manufacturing operations.",
    overview:
      "Support safer and more controlled food manufacturing operations through improved processes, documentation and monitoring.",
    why: "Food safety failures carry consequences far beyond a single batch. Strong hygiene, process control and traceability protect consumers, brands and market access.",
    offer: [
      "Hygiene and sanitation assessment",
      "Process control review",
      "Documentation assessment",
      "Traceability review",
      "Audit readiness assessment",
      "Food safety process recommendations",
    ],
    activities: [
      "Facility walkthrough and hygiene zoning review",
      "Assessment of critical process controls",
      "Documentation and record-keeping review",
      "Mock traceability exercise",
      "Readiness review ahead of external audits",
    ],
    problems: [
      "Upcoming customer or regulatory audits",
      "Gaps in documentation and records",
      "Weak traceability across batches",
      "Inconsistent hygiene practices across shifts",
    ],
    deliverables: [
      "Gap assessment",
      "Recommended control practices",
      "Documentation checklist",
      "Compliance improvement roadmap",
    ],
    approach: standardApproach("hygiene, controls and documentation"),
    industries: ["Food & Beverage", "Agro-processing", "FMCG", "Packaging"],
    faqs: [
      { q: "Do you issue certifications?", a: "No. We help you prepare and strengthen systems; certification is issued by accredited bodies." },
      { q: "Can you support small food units?", a: "Yes. Recommendations are scaled to the size and complexity of your operation." },
      { q: "How do you handle traceability?", a: "We review existing records and run a mock trace to identify gaps between raw material and finished goods." },
    ],
    image: foodImg,
  },
  {
    slug: "mis-performance-dashboard",
    division: "consulting",
    code: "IC-06",
    title: "MIS & Performance Dashboard",
    short: "Turn operational data into management decisions.",
    overview:
      "Convert operational information into meaningful performance insights that support better management decisions.",
    why: "Most plants generate plenty of data but limited insight. A focused MIS gives leadership the right indicators at the right frequency to steer performance.",
    offer: [
      "KPI identification",
      "Production reporting",
      "Cost performance monitoring",
      "Quality performance indicators",
      "Dashboard planning",
      "Management reporting structure",
      "Performance review framework",
    ],
    activities: [
      "Review of existing reports and data sources",
      "KPI definition workshops with leadership",
      "Design of daily, weekly and monthly reporting",
      "Dashboard concept and layout planning",
      "Review meeting cadence design",
    ],
    problems: [
      "Reports that arrive too late to act on",
      "Too many metrics and too little clarity",
      "Different numbers from different departments",
      "Limited visibility for owners and directors",
    ],
    deliverables: [
      "KPI framework",
      "MIS reporting structure",
      "Dashboard concept",
      "Performance monitoring recommendations",
    ],
    approach: standardApproach("reporting and data flows"),
    industries: ["FMCG", "Automotive", "Pharmaceuticals", "Chemicals", "Textiles"],
    faqs: [
      { q: "Do you build the dashboard software?", a: "We define the KPI framework and dashboard concept; build-out can be delivered with your IT team or through our engineering division." },
      { q: "Which tools do you work with?", a: "We are tool-agnostic and design around what your team can sustain." },
      { q: "How many KPIs should we track?", a: "Typically a small, focused set per management level. We help you choose the ones that drive decisions." },
    ],
    image: consultingImg,
  },
];

const engApproach = [
  { title: "Define", text: "Clarify requirements, constraints and success criteria." },
  { title: "Engineer", text: "Develop layouts, flows and technical concepts." },
  { title: "Coordinate", text: "Align vendors, utilities and project milestones." },
  { title: "Deliver", text: "Support execution, readiness and start-up." },
];

function eng(
  slug: string,
  code: string,
  title: string,
  short: string,
  overview: string,
  why: string,
  offer: string[],
  problems: string[],
  deliverables: string[],
  industries: string[],
  image: string,
  faqs: { q: string; a: string }[],
): Service {
  return {
    slug,
    division: "engineering",
    code,
    title,
    short,
    overview,
    why,
    offer,
    activities: offer.map((o) => `${o} — structured review and engineering input`),
    problems,
    deliverables,
    approach: engApproach,
    industries,
    faqs,
    image,
  };
}

export const engineeringServices: Service[] = [
  eng(
    "turnkey-plant-setup",
    "ES-01",
    "Turnkey Plant Setup",
    "From requirement definition to an operational facility.",
    "Plan and coordinate new manufacturing facilities from initial requirement definition through layout, utilities and project milestones.",
    "New plants lock in operating costs for decades. Getting layout, flow and utilities right at the start avoids expensive rework later.",
    ["Project requirement definition", "Plant layout planning", "Workflow planning", "Equipment coordination", "Utility planning", "Project milestone planning"],
    ["Greenfield projects without in-house engineering teams", "Unclear project scope and budgets", "Multiple vendors without central coordination"],
    ["Project requirement document", "Plant layout concept", "Utility requirement plan", "Equipment list and coordination plan", "Milestone schedule"],
    ["Food & Beverage", "Pharmaceuticals", "Chemicals", "Packaging"],
    aboutImg,
    [
      { q: "Do you handle construction?", a: "We focus on engineering planning and coordination, working alongside your chosen civil and construction partners." },
      { q: "Can you support expansions as well as new plants?", a: "Yes. The same approach applies to brownfield expansions and line additions." },
    ],
  ),
  eng(
    "industrial-engineering-consultancy",
    "ES-02",
    "Industrial Engineering Consultancy",
    "Facility planning and layout optimisation for higher efficiency.",
    "Apply industrial engineering principles to facility planning, process flow and capacity to improve manufacturing efficiency.",
    "Layout and flow decisions shape every movement on the shop floor. Small improvements compound into substantial productivity gains.",
    ["Facility planning", "Process flow analysis", "Capacity assessment", "Layout optimisation", "Manufacturing efficiency improvement"],
    ["Congested shop floors and excess material handling", "Capacity constraints without clarity on causes", "Layouts that no longer match product mix"],
    ["Current-state flow analysis", "Optimised layout options", "Capacity assessment", "Efficiency improvement plan"],
    ["Automotive", "Textiles", "FMCG", "Packaging"],
    engineeringImg,
    [
      { q: "Will layout changes require downtime?", a: "We phase recommendations to minimise disruption and plan changes around production windows." },
      { q: "Do you use simulation?", a: "Where useful, we use flow and capacity modelling to compare layout options." },
    ],
  ),
  eng(
    "process-engineering",
    "ES-03",
    "Process Engineering",
    "Optimise process flows and balance production lines.",
    "Review and optimise manufacturing processes, balance production lines and provide practical technical recommendations.",
    "Process design determines throughput, quality and cost. Optimising it unlocks capacity without always requiring new equipment.",
    ["Process flow review", "Process optimisation", "Production line balancing", "Workflow improvement", "Technical recommendations"],
    ["Unbalanced lines with idle and overloaded stations", "Inconsistent process parameters", "Throughput below design capacity"],
    ["Process flow documentation", "Line balancing study", "Optimisation recommendations", "Technical improvement plan"],
    ["Chemicals", "Food & Beverage", "Pharmaceuticals", "Automotive"],
    chemImg,
    [
      { q: "Is this different from industrial engineering?", a: "Process engineering focuses on the transformation process itself; industrial engineering focuses on facility, flow and people." },
      { q: "Can you work on continuous processes?", a: "Yes, we support both batch and continuous process environments." },
    ],
  ),
  eng(
    "automation-solutions",
    "ES-04",
    "Automation Solutions",
    "Identify and concept practical automation opportunities.",
    "Assess automation opportunities and develop practical concepts for process automation, control and production monitoring.",
    "Automation delivers value only when applied to the right problem. A structured assessment directs investment where it truly pays back.",
    ["Automation opportunity assessment", "Process automation concepts", "Control and monitoring solutions", "Production monitoring", "Smart manufacturing opportunities"],
    ["Labour-intensive repetitive operations", "Inconsistent manual process control", "Unclear return on automation investments"],
    ["Automation opportunity map", "Concept designs", "Investment prioritisation", "Implementation roadmap"],
    ["Automotive", "FMCG", "Packaging", "Pharmaceuticals"],
    autoImg,
    [
      { q: "Are you tied to specific automation vendors?", a: "No. Our recommendations are vendor-neutral." },
      { q: "Can automation be phased?", a: "Yes. We typically recommend a phased roadmap starting with the highest-impact opportunities." },
    ],
  ),
  eng(
    "machinery-installation-commissioning",
    "ES-05",
    "Machinery Installation & Commissioning",
    "Plan installations for a smooth, safe start-up.",
    "Plan and coordinate machinery installation, utility connections and commissioning for a smooth, controlled start-up.",
    "Poorly prepared installations lead to delays, safety risks and long ramp-ups. Structured readiness planning shortens time to stable production.",
    ["Installation readiness planning", "Equipment coordination", "Utility coordination", "Commissioning planning", "Start-up readiness"],
    ["Installation delays from unprepared sites", "Utility mismatches discovered late", "Extended ramp-up after start-up"],
    ["Installation readiness checklist", "Coordination plan", "Commissioning plan", "Start-up readiness review"],
    ["Food & Beverage", "Chemicals", "Packaging", "Textiles"],
    heroImg,
    [
      { q: "Do you physically install equipment?", a: "We plan and coordinate installation with OEMs and contractors, and oversee readiness and commissioning." },
      { q: "Can you help with imported machinery?", a: "Yes. We coordinate with OEM teams and local contractors for installation and commissioning." },
    ],
  ),
  eng(
    "industry-4-0-solutions",
    "ES-06",
    "Industry 4.0 Solutions",
    "A practical roadmap to connected, data-driven manufacturing.",
    "Build a practical digital manufacturing roadmap that improves production data visibility and connected operations.",
    "Industry 4.0 is not one technology but a series of practical steps. A clear roadmap helps manufacturers digitalise at the right pace and scale.",
    ["Digital manufacturing roadmap", "Production data visibility", "Smart factory concepts", "Connected manufacturing", "Operational monitoring solutions"],
    ["Limited real-time visibility of production", "Disconnected machines and systems", "Uncertainty about where to start with digitalisation"],
    ["Digital maturity assessment", "Industry 4.0 roadmap", "Use-case prioritisation", "Monitoring solution concepts"],
    ["Automotive", "Pharmaceuticals", "FMCG", "Chemicals"],
    consultingImg,
    [
      { q: "Is Industry 4.0 relevant for mid-sized plants?", a: "Yes. Many high-value steps, such as production data visibility, are affordable and practical at mid-scale." },
      { q: "Do we need to replace existing machines?", a: "Rarely. Most roadmaps start by connecting and monitoring existing equipment." },
    ],
  ),
];

export const allServices = [...consultingServices, ...engineeringServices];

export const industries = [
  { name: "Food & Beverage", text: "Hygienic, high-throughput operations with tight yield and safety control.", image: foodImg },
  { name: "Pharmaceuticals", text: "Regulated environments demanding process consistency and documentation.", image: pharmaImg },
  { name: "Chemicals", text: "Continuous and batch processes where efficiency and safety go together.", image: chemImg },
  { name: "Automotive", text: "Precision, line balance and supplier-grade quality systems.", image: autoImg },
  { name: "FMCG", text: "High-volume production with fast changeovers and cost pressure.", image: consultingImg },
  { name: "Agro-processing", text: "Seasonal raw materials, yield recovery and storage losses.", image: aboutImg },
  { name: "Packaging", text: "Converting lines where waste, uptime and print quality define margins.", image: engineeringImg },
  { name: "Textiles", text: "Labour-intensive processes with large gains from planning and flow.", image: heroImg },
];

export const methodology = [
  { n: "01", title: "Discover", text: "Understand business goals and operational challenges.", detail: "Leadership conversations, site visit and initial data review to frame the problem and agree objectives." },
  { n: "02", title: "Assess & Analyse", text: "Evaluate existing processes, performance and opportunities.", detail: "Shop-floor studies, data analysis and benchmarking to identify root causes and quantify opportunities." },
  { n: "03", title: "Plan & Engineer", text: "Develop practical recommendations and technical solutions.", detail: "Prioritised action plans, layouts, process designs and frameworks matched to your capability and budget." },
  { n: "04", title: "Implement", text: "Translate approved plans into coordinated action.", detail: "Coordination with your teams and vendors, with clear ownership, milestones and governance." },
  { n: "05", title: "Monitor & Improve", text: "Review performance and identify further improvements.", detail: "KPI reviews and follow-up assessments to sustain results and uncover the next opportunities." },
];

export const insights = [
  { cat: "Manufacturing Excellence", title: "Five signals your plant has outgrown its operating model", read: "6 min", image: heroImg },
  { cat: "Production Planning", title: "Why capacity planning fails — and how to make it stick", read: "8 min", image: aboutImg },
  { cat: "Industrial Cost Optimisation", title: "Finding the hidden cost leakages in utilities and overheads", read: "7 min", image: chemImg },
  { cat: "Quality Management", title: "From inspection to prevention: rethinking quality control", read: "5 min", image: pharmaImg },
  { cat: "Automation", title: "Choosing the right first automation project", read: "6 min", image: autoImg },
  { cat: "Industry 4.0", title: "A pragmatic Industry 4.0 roadmap for mid-sized manufacturers", read: "9 min", image: consultingImg },
];

export const images = { heroImg, consultingImg, engineeringImg, aboutImg };

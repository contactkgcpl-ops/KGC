import portrait from "@/assets/kgc/keval-gandhi-portrait.jpg.asset.json";
import editorialPortrait from "@/assets/kgc/keval-gandhi-hero.webp.asset.json";
import factory from "@/assets/kgc/factory-setup.png.asset.json";
import indSpices from "@/assets/kgc/ind-spices.png.asset.json";
import indPremix from "@/assets/kgc/ind-premixes.png.asset.json";
import indPackaged from "@/assets/kgc/ind-packaged.png.asset.json";
import indProcessing from "@/assets/kgc/ind-processing.png.asset.json";
import svcCost from "@/assets/kgc/svc-cost-control.jpg.asset.json";
import svcTurnkey from "@/assets/kgc/svc-turnkey.png.asset.json";
import svcProcess from "@/assets/kgc/svc-process.jpg.asset.json";
import svcMis from "@/assets/kgc/svc-mis.jpg.asset.json";
import svcStrategy from "@/assets/kgc/svc-strategy.png.asset.json";
import stepUnderstand from "@/assets/kgc/step-understand.jpg.asset.json";
import stepEvaluate from "@/assets/kgc/step-evaluate.jpg.asset.json";
import stepPlan from "@/assets/kgc/step-plan.jpg.asset.json";
import spiceLab from "@/assets/kgc/spice-sigma-lab.jpg.asset.json";

export const img = {
  portrait: portrait.url,
  heroPortrait: editorialPortrait.url,
  factory: factory.url,
  spiceLab: spiceLab.url,
  stepUnderstand: stepUnderstand.url,
  stepEvaluate: stepEvaluate.url,
  stepPlan: stepPlan.url,
  mis: svcMis.url,
};

export const contact = {
  name: "Er. Keval Gandhi",
  title: "Food Industry Consultant",
  subtitle: "Manufacturing & Process Engineering Advisor",
  email: "keval.projectindia@gmail.com",
  phoneDisplay: "+91 90239 79663",
  phoneHref: "tel:+919023979663",
  whatsapp: "https://wa.me/919023979663",
  region: "Gujarat · Serving clients across India",
  spiceSigmaUrl: "https://spicesigma.salvinindia.com/",
};

export const tagline = "Know Your Actual Cost. Control Your Losses. Improve Your Profitability.";

export const essentials = [
  {
    t: "The Right Process",
    d: "Optimised production flow, suitable machinery and elimination of avoidable waste.",
  },
  {
    t: "The Right Cost Structure",
    d: "Actual per-kg cost, controlled losses and protected margins.",
  },
  {
    t: "The Right Management System",
    d: "Planning discipline, plant reporting and structured operational control.",
  },
];

export interface Service {
  slug: string;
  title: string;
  short: string;
  image: string;
  seo: { title: string; description: string };
  meaning: string;
  importance: string;
  challenges: string[];
  perspective: string;
  scope: { t: string; d: string }[];
  technical: string[];
  approach: { t: string; d: string }[];
  deliverables: string[];
  benefits: string[];
  industries: string[];
}

const foodIndustries = [
  "Spices & masala manufacturing",
  "Food premixes & instant mixes",
  "Packaged foods & FMCG",
  "Food processing & packaging units",
  "Private label & contract manufacturing",
];

export const services: Service[] = [
  {
    slug: "cost-control-profitability-audit",
    title: "Food Industry Cost Control & Profitability Audit",
    short:
      "Identify cost leakages and understand the actual economics of manufacturing — from raw material to finished SKU.",
    image: svcCost.url,
    seo: {
      title: "Food Industry Cost Control & Profitability Audit — Er. Keval Gandhi",
      description:
        "A shop-floor audit of raw material, yield, wastage, packaging, labour and utility costs to reveal actual product and SKU profitability for food manufacturers.",
    },
    meaning:
      "A cost control and profitability audit is a structured examination of what it actually costs to make each product in your plant. I trace money through the manufacturing system — from raw material receipt to packed goods — and compare what should be consumed against what is actually consumed.",
    importance:
      "In food manufacturing, margins are thin and costs move every month. Raw material prices, moisture and process losses, packaging waste and utility consumption quietly erode profit. Without an accurate picture of actual cost, pricing and product decisions are made on assumptions.",
    challenges: [
      "Actual raw material consumption differs from recipe standards",
      "Yield and moisture losses are not measured batch-wise",
      "Packaging film, pouch and carton wastage goes unrecorded",
      "Labour and utility costs are not allocated to products",
      "SKU pricing is based on estimated, not actual, cost",
      "Management cannot see which products truly earn money",
    ],
    perspective:
      "I start on the shop floor, not in the spreadsheet. Cost problems are usually process problems in disguise, so I look at how material actually moves, where it is lost and how production is recorded — and then translate that into numbers management can act on.",
    scope: [
      {
        t: "Raw material consumption",
        d: "Recipe standards versus actual floor usage, batch by batch.",
      },
      {
        t: "Material yield",
        d: "Input-to-output recovery, including moisture and process shrinkage.",
      },
      {
        t: "Manufacturing losses & wastage",
        d: "Spillage, rejects, rework and handling losses across each stage.",
      },
      {
        t: "Packaging cost",
        d: "Film, pouch, carton and label consumption and wastage during packing.",
      },
      { t: "Labour cost", d: "Manpower deployment, idle time and overtime per shift and product." },
      {
        t: "Utility expenses",
        d: "Power, fuel and water consumption linked to production output.",
      },
      {
        t: "Conversion cost",
        d: "All costs of turning raw material into finished goods, per kg or per unit.",
      },
      {
        t: "Product & SKU profitability",
        d: "Actual cost and contribution for each product and pack size.",
      },
      {
        t: "Cost monitoring system",
        d: "Simple controls and reports to keep costs visible after the audit.",
      },
    ],
    technical: [
      "Material balance",
      "Yield analysis",
      "Standard vs actual costing",
      "Conversion cost allocation",
      "Utility per-kg analysis",
      "SKU contribution analysis",
    ],
    approach: [
      {
        t: "Understand",
        d: "Review products, process flow, existing cost records and business objectives.",
      },
      {
        t: "Measure",
        d: "Observe production and collect consumption, yield and loss data on the shop floor.",
      },
      {
        t: "Analyse",
        d: "Build actual cost per kg / per SKU and compare with standards and selling prices.",
      },
      { t: "Recommend", d: "Prioritise cost leakages and define practical corrective actions." },
      { t: "Monitor", d: "Set up indicators and reports so management can track progress." },
    ],
    deliverables: [
      "Cost leakage findings report",
      "Actual cost per kg / per unit for key products",
      "SKU-wise profitability summary",
      "Prioritised corrective action plan",
      "Recommended cost monitoring indicators",
    ],
    benefits: [
      "Clear visibility of actual manufacturing cost",
      "Identification of avoidable losses and wastage",
      "Better-informed pricing and product mix decisions",
      "A basis for ongoing cost discipline",
    ],
    industries: foodIndustries,
  },
  {
    slug: "turnkey-food-processing-projects",
    title: "Turnkey Food Processing Projects",
    short:
      "Project guidance from concept to commissioning — process selection, plant layout, machinery and utilities planning.",
    image: svcTurnkey.url,
    seo: {
      title: "Turnkey Food Processing Project Consulting — Er. Keval Gandhi",
      description:
        "Guidance for new food processing plants: feasibility, capacity planning, process flow, plant layout, machinery selection, vendor coordination and commissioning support.",
    },
    meaning:
      "Turnkey project support means guiding a new food manufacturing facility through its key decisions — what process to adopt, how much capacity to build, which machinery to select and how the plant should be laid out — so the project moves from idea to running production in a structured way.",
    importance:
      "Decisions made at the planning stage fix most of a plant's future cost. A poorly sized line, an inefficient layout or unsuitable machinery can lock a business into high operating costs for years. Early engineering input reduces these risks.",
    challenges: [
      "Uncertainty about the right process and capacity",
      "Machinery selected on price rather than suitability",
      "Layouts that create unnecessary material movement",
      "Utilities planned after machinery, causing rework",
      "Multiple vendors with no single point of coordination",
      "Delays and issues during installation and start-up",
    ],
    perspective:
      "I look at a new plant as a long-term cost structure, not just a construction project. Every choice — process route, machine size, layout — is evaluated for how it will affect operating cost, product quality and future expansion.",
    scope: [
      {
        t: "Initial project assessment",
        d: "Understanding product range, target market and owner objectives.",
      },
      {
        t: "Project feasibility",
        d: "Technical and operational viability of the proposed facility.",
      },
      { t: "Capacity planning", d: "Sizing production capacity to realistic demand and growth." },
      {
        t: "Process flow planning",
        d: "Defining each process stage from raw material to dispatch.",
      },
      {
        t: "Machinery selection guidance",
        d: "Specifying suitable equipment and evaluating vendor offers.",
      },
      {
        t: "Facility planning",
        d: "Plant layout, material flow, storage and utility requirements.",
      },
      { t: "Project coordination", d: "Coordinating vendors and timelines during execution." },
      {
        t: "Installation & commissioning support",
        d: "Supervision and start-up support, where included in the engagement.",
      },
    ],
    technical: [
      "Process flow diagrams",
      "Plant layout logic",
      "Capacity balancing",
      "Utility load planning",
      "Equipment specification",
      "Commissioning checklists",
    ],
    approach: [
      { t: "Brief", d: "Clarify products, volumes, budget and site constraints." },
      { t: "Plan", d: "Define process route, capacity and preliminary layout." },
      { t: "Specify", d: "Prepare machinery and utility requirements and assess vendor options." },
      { t: "Coordinate", d: "Support vendor alignment and execution sequencing." },
      { t: "Commission", d: "Support installation, trials and stable start-up where applicable." },
    ],
    deliverables: [
      "Process flow and capacity plan",
      "Plant layout recommendations",
      "Machinery and utilities requirement list",
      "Vendor evaluation inputs",
      "Commissioning support notes (where included)",
    ],
    benefits: [
      "Structured decision-making for a new facility",
      "Layouts designed around efficient material flow",
      "Machinery matched to process and capacity",
      "Reduced risk of costly rework after start-up",
    ],
    industries: [...foodIndustries.slice(0, 4), "New food manufacturing projects"],
  },
  {
    slug: "manufacturing-process-engineering",
    title: "Manufacturing Process Engineering",
    short:
      "Evaluate workflows, capacity utilisation and bottlenecks to find practical efficiency improvements.",
    image: svcProcess.url,
    seo: {
      title: "Manufacturing Process Engineering for Food Plants — Er. Keval Gandhi",
      description:
        "Evaluation of food manufacturing workflows, capacity utilisation, material movement, process losses and bottlenecks to identify practical efficiency improvements.",
    },
    meaning:
      "Process engineering looks at how production actually flows through your plant — how material moves, how machines are utilised, where queues form and where losses occur — and redesigns that flow to work more efficiently.",
    importance:
      "Many plants have capacity they cannot use because one stage limits the rest. Unbalanced lines, excessive handling and unplanned stoppages raise conversion cost and delay dispatches, even when the machinery itself is adequate.",
    challenges: [
      "One machine or stage limits the whole line",
      "Excessive material handling and movement",
      "Process losses that are accepted as normal",
      "Low capacity utilisation despite high demand",
      "Inconsistent methods between shifts and operators",
      "Frequent changeover and waiting time",
    ],
    perspective:
      "I combine an engineer's view of machines and flow with a business view of cost. The aim is not theoretical optimisation, but practical changes your team can sustain.",
    scope: [
      { t: "Existing process evaluation", d: "Mapping each stage, method and control point." },
      {
        t: "Manufacturing workflow",
        d: "Sequence, handovers and information flow between stages.",
      },
      {
        t: "Process optimisation",
        d: "Changes to method, sequence or settings to improve output.",
      },
      { t: "Production capacity", d: "Rated versus actual capacity of each stage." },
      { t: "Material movement", d: "Distance, handling and storage between operations." },
      { t: "Process losses", d: "Where material, time and energy are lost." },
      { t: "Operational bottlenecks", d: "Identifying and relieving the constraining stage." },
      { t: "Manufacturing efficiency", d: "Indicators to track output, utilisation and losses." },
    ],
    technical: [
      "Process mapping",
      "Capacity & line balancing",
      "Bottleneck analysis",
      "Material flow study",
      "Loss analysis",
      "Standard operating methods",
    ],
    approach: [
      { t: "Observe", d: "Study the process on the shop floor across shifts." },
      { t: "Map", d: "Document flow, capacities, losses and waiting points." },
      { t: "Diagnose", d: "Identify the constraints and root causes of loss." },
      { t: "Improve", d: "Recommend practical changes to flow, methods and balancing." },
      { t: "Sustain", d: "Define simple indicators and methods to hold improvements." },
    ],
    deliverables: [
      "Current process map with capacity and loss points",
      "Bottleneck and utilisation analysis",
      "Recommended process and layout improvements",
      "Efficiency indicators for ongoing review",
    ],
    benefits: [
      "Better use of existing machinery and space",
      "Smoother production flow",
      "Lower process losses and handling",
      "Clearer basis for capacity decisions",
    ],
    industries: foodIndustries,
  },
  {
    slug: "product-costing-mis",
    title: "Product Costing & Management Information Systems",
    short:
      "Structured standard costing, SKU-wise cost sheets and management reports that make performance visible.",
    image: svcMis.url,
    seo: {
      title: "Product Costing & MIS for Food Manufacturers — Er. Keval Gandhi",
      description:
        "Standard costing models, SKU-wise cost sheets, production reporting and management information systems that give food manufacturers clear cost and profitability visibility.",
    },
    meaning:
      "Product costing and MIS means building the system that tells management, on a regular basis, what each product costs and how the plant is performing — instead of discovering problems at year end.",
    importance:
      "When raw material and packaging prices change frequently, static cost sheets quickly become outdated. A structured costing model and simple, reliable reports allow faster decisions on pricing, purchasing and production.",
    challenges: [
      "Cost sheets that are outdated or incomplete",
      "No standard costs to compare actual performance against",
      "Production data scattered across registers",
      "Reports that arrive too late to act on",
      "Limited visibility of product-level profitability",
    ],
    perspective:
      "A good MIS is one that management actually reads. I design costing models and reports around the decisions owners and plant heads need to make, using data the plant can realistically capture.",
    scope: [
      { t: "Product cost structures", d: "Defining cost elements for each product and pack." },
      { t: "Raw material costing", d: "Recipe-based material cost with yield and loss factors." },
      { t: "Packaging costing", d: "Primary, secondary and tertiary packaging cost per unit." },
      { t: "Conversion costs", d: "Labour, utilities and overheads allocated to products." },
      { t: "Production reporting", d: "Daily and monthly production, yield and loss reports." },
      {
        t: "Management information systems",
        d: "A structured set of reports and review routines.",
      },
      { t: "Cost monitoring", d: "Standard versus actual tracking with variance review." },
      { t: "Product profitability visibility", d: "Contribution and margin by product and SKU." },
    ],
    technical: [
      "Standard costing",
      "SKU-wise cost sheets",
      "Variance analysis",
      "Production & yield reports",
      "KPI design",
      "Spreadsheet-based MIS models",
    ],
    approach: [
      { t: "Review", d: "Assess current costing methods, data sources and reports." },
      { t: "Design", d: "Build the costing structure and report formats." },
      { t: "Populate", d: "Establish standards and test the model with real data." },
      { t: "Embed", d: "Guide the team on data capture and review routines." },
    ],
    deliverables: [
      "Product costing model with standard costs",
      "SKU-wise cost sheets",
      "Production and cost report formats",
      "Recommended management review routine",
    ],
    benefits: [
      "Up-to-date understanding of product cost",
      "Earlier visibility of cost variances",
      "Better-informed pricing and purchasing",
      "Structured, regular management review",
    ],
    industries: foodIndustries,
  },
  {
    slug: "food-business-strategy-feasibility",
    title: "Food Business Strategy & Project Feasibility",
    short:
      "Manufacturing feasibility, capacity planning and project evaluation for owners and entrepreneurs.",
    image: svcStrategy.url,
    seo: {
      title: "Food Business Strategy & Project Feasibility — Er. Keval Gandhi",
      description:
        "Feasibility and strategy support for food manufacturing ventures: concept assessment, capacity planning, investment considerations, production economics and project roadmaps.",
    },
    meaning:
      "This service helps business owners and entrepreneurs evaluate a food manufacturing idea or expansion before committing capital — testing whether the concept is technically, operationally and economically workable.",
    importance:
      "Investment decisions in food manufacturing are difficult to reverse. Understanding production economics, capacity needs and operational requirements early helps avoid over-investment, under-capacity or an unviable cost structure.",
    challenges: [
      "Unclear whether a product idea can be manufactured profitably",
      "Uncertainty about capacity and investment size",
      "Limited understanding of production economics",
      "Difficulty sequencing project and business decisions",
      "Expansion plans without a clear operational roadmap",
    ],
    perspective:
      "I bring a manufacturing lens to business decisions. Before discussing machinery or buildings, I want to understand the product, the market logic and the cost structure the business will have to live with.",
    scope: [
      {
        t: "Business concept assessment",
        d: "Reviewing the product idea and business objectives.",
      },
      { t: "Market & project considerations", d: "Key factors affecting the project's direction." },
      {
        t: "Manufacturing capacity planning",
        d: "Sizing production to realistic volumes and growth.",
      },
      { t: "Investment considerations", d: "Major capital and operating cost heads to plan for." },
      { t: "Production economics", d: "Indicative cost per kg and contribution logic." },
      {
        t: "Operational feasibility",
        d: "Process, manpower, utility and compliance requirements.",
      },
      { t: "Project planning recommendations", d: "A phased roadmap for next steps." },
    ],
    technical: [
      "Feasibility framework",
      "Capacity & capex planning",
      "Indicative costing",
      "Operational requirement mapping",
      "Project roadmap",
    ],
    approach: [
      { t: "Discover", d: "Understand the concept, owner goals and constraints." },
      { t: "Evaluate", d: "Assess technical, operational and economic factors." },
      { t: "Model", d: "Prepare indicative capacity and production economics." },
      { t: "Advise", d: "Recommend a go-forward path and phased roadmap." },
    ],
    deliverables: [
      "Feasibility assessment summary",
      "Capacity and investment considerations",
      "Indicative production economics",
      "Operational roadmap and next steps",
    ],
    benefits: [
      "Clearer basis for investment decisions",
      "Capacity matched to realistic demand",
      "Early understanding of operating economics",
      "A structured, phased project plan",
    ],
    industries: [...foodIndustries, "New food manufacturing projects"],
  },
];

export const getService = (slug: string) => services.find((s) => s.slug === slug);

export const industries = [
  {
    name: "Spices & Masala Manufacturing",
    text: "Cleaning, grinding, blending and packing of whole spices, powders and masala blends — where moisture, shrinkage and grinding losses directly affect cost.",
    image: indSpices.url,
  },
  {
    name: "Food Premixes & Instant Mixes",
    text: "Batch blending of multiple ingredients where recipe accuracy, ingredient cost and packing efficiency determine margin.",
    image: indPremix.url,
  },
  {
    name: "Packaged Foods & FMCG",
    text: "High-volume production of branded food products with many SKUs, frequent price changes and tight margins.",
    image: indPackaged.url,
  },
  {
    name: "Food Processing & Packaging",
    text: "Processing and packing facilities where line balancing, packaging material use and utilities shape conversion cost.",
    image: indProcessing.url,
  },
  {
    name: "Private Label & Contract Manufacturing",
    text: "Manufacturing for other brands, where accurate costing is essential to quote correctly and protect margin.",
    image: svcMis.url,
  },
  {
    name: "New Food Manufacturing Projects",
    text: "Entrepreneurs and existing businesses planning a new plant or expansion, from feasibility through commissioning.",
    image: factory.url,
  },
];

export const approach = [
  {
    t: "Understand the Business",
    d: "I begin by reviewing the product portfolio, manufacturing process, production capacity and the objectives of the owners or management.",
    image: stepUnderstand.url,
  },
  {
    t: "Evaluate the Existing System",
    d: "I study costs, process flows, resource utilisation, wastage and operational controls — on the shop floor, not only from records.",
    image: stepEvaluate.url,
  },
  {
    t: "Identify Improvement Opportunities",
    d: "Findings are separated into root causes and symptoms, and improvement opportunities are prioritised by impact and practicality.",
    image: svcProcess.url,
  },
  {
    t: "Develop Practical Recommendations",
    d: "I recommend specific, measurable corrective actions sized to the plant, its people and its budget.",
    image: stepPlan.url,
  },
  {
    t: "Support Implementation & Monitoring",
    d: "Where included in the engagement, I help define cost indicators, reports and review routines so management can track progress.",
    image: svcMis.url,
  },
];

export const challenges = [
  "Rising raw material costs",
  "Production inefficiencies",
  "Material wastage",
  "Inconsistent manufacturing processes",
  "Packaging costs",
  "Inaccurate product costing",
  "Limited operational visibility",
  "New facility planning & feasibility",
];

export const spiceSigmaSteps = [
  { n: "01", t: "Material & Process", d: "Moisture balance and yield recovery." },
  { n: "02", t: "Machine & Energy", d: "Grinder capacity and kWh/kg audit." },
  { n: "03", t: "Precision Costing", d: "True batch cost and food safety audit." },
  { n: "04", t: "Profit Roadmap", d: "Savings plan and monthly shop-floor KPIs." },
];

export type BusinessVertical = {
  n: string;
  title: string;
  brand: string;
  description: string;
  highlights: string[];
  image: string;
  cta: string;
  url?: string;
};

export const verticals: BusinessVertical[] = [
  {
    n: "01",
    title: "Turnkey Projects",
    brand: "Salvin Industries",
    description:
      "End-to-end industrial project development, from initial planning and plant design to machinery integration, installation and commissioning. Focused on engineering-led turnkey solutions for industrial and manufacturing requirements.",
    highlights: [
      "Plant Design & Engineering",
      "Machinery & Equipment",
      "Processing & Packaging Solutions",
      "Turnkey Project Execution",
    ],
    image: factory.url,
    cta: "Explore Salvin Industries",
    url: "https://www.salvinindia.com/",
  },
  {
    n: "02",
    title: "Food Industry Supply Chain",
    brand: "Hike F&B",
    description:
      "A specialised food and beverage supply chain ecosystem focused on connecting sourcing, procurement, warehousing, logistics, distribution and product placement to help businesses strengthen their journey from production to market.",
    highlights: [
      "Supply Chain Optimisation",
      "Sourcing & Procurement",
      "Logistics & Distribution",
      "Warehouse Management",
    ],
    image: stepPlan.url,
    cta: "Explore Hike F&B",
    url: "https://www.hikefnb.com/",
  },
  {
    n: "03",
    title: "Audit & Framework",
    brand: "Audit & Framework",
    description:
      "Focused on structured industrial assessment, operational audits, performance evaluation and systematic frameworks designed to identify improvement opportunities and strengthen manufacturing performance.",
    highlights: [
      "Industrial Audits",
      "Operational Assessment",
      "Performance Evaluation",
      "Cost & Process Frameworks",
    ],
    image: stepEvaluate.url,
    cta: "Website Coming Soon",
  },
  {
    n: "04",
    title: "Institute & Academic",
    brand: "KGCPL",
    description:
      "An academic and knowledge-oriented vertical focused on professional learning, knowledge development and the sharing of industry-related expertise.",
    highlights: [
      "Industry Knowledge",
      "Academic Initiatives",
      "Professional Learning",
      "Knowledge Development",
    ],
    image: stepUnderstand.url,
    cta: "Explore KGCPL",
    url: "https://kgcpl.com/index",
  },
];

// Content for /projects/research-leadership.
//
// Source of truth: "Research & Thought Leadership Description" PDF.
// Every `image` value is an image-slot id: drop a file with that name
// (any of .jpg / .jpeg / .png / .webp) into src/assets/research/ and the
// matching frame on the page fills automatically. See that folder's README.

export type Fit = 'contain' | 'cover';

export interface ImageRef {
  /** Slot id == file name (without extension) in src/assets/research/. */
  id: string;
  alt: string;
  /** 'contain' for document covers (whole page visible), 'cover' for photos. */
  fit: Fit;
  /** CSS object-position, e.g. '50% 30%' to move the crop's focal point. */
  focus?: string;
}

export interface Entry {
  title: string;
  /** Paragraphs of the overview. */
  overview: string[];
  /** Optional bullets: [bold lead-in, rest of sentence]. */
  bullets?: [string, string][];
  /** Italic label shown above the bullets, e.g. "Contribution:". */
  contributionLabel?: string;
  contribution?: string;
  /** Bold metadata line, e.g. "ASHRAE | Summer Conference 2026". */
  org: string;
  /** Grey line under the metadata, e.g. "Research Paper". */
  type: string;
  /** Exact URL from the PDF. Leave undefined rather than guessing. */
  link?: string;
  /** Button text for `link`; defaults to "Read Publication". */
  linkLabel?: string;
  image: ImageRef;
}

export interface Presentation {
  description: string;
  org: string;
  location: string;
  image: ImageRef;
  caption?: string;
}

export const hero = {
  title: ['Research &', 'Thought', 'Leadership'],
  image: {
    id: 'hero-conference',
    alt: 'Sayali Lamne presenting research at the ASHRAE conference',
    fit: 'cover',
    focus: '40% 70%',
  } satisfies ImageRef,
  metrics: [
    { value: '2', label: 'Conference Presentations', detail: 'Research presented at ASHRAE and BECC.' },
    { value: '5', label: 'Research & Technical Contributions', detail: 'Papers, frameworks, and national research studies.' },
    { value: '13+', label: 'Technical Resources', detail: 'Factsheets and guides delivered for utilities and jurisdictions.' },
    { value: '1', label: 'Lead-Authored Research Paper', detail: 'Research on V2B integration and supportive policy frameworks.' },
  ],
};

export const publications: Entry[] = [
  {
    title: 'Advancing Energy Resilience & Cost Optimization through V2B Integration & Supportive Policy Frameworks',
    overview: [
      'This paper explores the potential of electric vehicle batteries to extend beyond transportation and serve as distributed energy resources for buildings and the electric grid. It examines the energy resilience and cost analysis of vehicle-to-building (V2B) integration compared to a one-directional EV charging system. The research also evaluates how building codes and supportive policies can accelerate V2X adoption, optimize TOU rates, maximize battery utilization, and strengthen energy resilience for multiple stakeholders.',
    ],
    contribution: 'Lead Author',
    org: 'ASHRAE | Summer Conference | 2026',
    type: 'Research Paper',
    link: 'https://filesnewbuilding.s3.amazonaws.com/wp-content/uploads/2026/10/ID-41611-Revised-Submitted.pdf',
    image: { id: 'pub-v2b-ashrae-2026', alt: 'First page of the V2B integration research paper', fit: 'cover', focus: '50% 0%' },
  },
  {
    title: 'Data Center Energy Performance Evaluation Framework (DC-EPEF)',
    overview: [
      'This framework provides governments and communities with a practical approach to evaluating data center projects and supporting informed decision-making. It brings together existing industry standards, performance metrics, reporting frameworks, and emerging policy objectives to assess data center performance more holistically. The framework considers multiple dimensions, including energy efficiency, emissions, water use, grid reliability, and resource stewardship, helping stakeholders identify facilities that deliver broader benefits beyond efficiency gains in a single area.',
    ],
    contribution: 'Co-author',
    org: 'New Buildings Institute (NBI) | 2026',
    type: 'Guideline / Technical Framework',
    link: 'https://newbuildings.org/resource/data-center-energy-performance-evaluation-framework-dc-epef/',
    image: { id: 'pub-dc-epef-nbi-2026', alt: 'Cover of the DC-EPEF framework', fit: 'cover', focus: '50% 0%' },
  },
  {
    title: 'Emerging Resilience Frameworks: Leveraging the Benefits of Resilience Measures for Codes and Utility Programs',
    overview: [
      "This paper explores approaches to integrating building resilience into energy codes, standards, policies, and utility programs. It examines metrics for evaluating resilience against extreme heat, extreme cold, and grid reliability, and how multiple benefit streams can help technically and economically justify resilient building design. The research also presents two case studies: the Energy Trust of Oregon utility program and Connecticut's Draft Climate Resilient Energy Code.",
    ],
    contribution: 'Co-author',
    org: 'ASHRAE | Winter Conference 2026',
    type: 'Research Paper',
    link: 'https://filesnewbuilding.s3.amazonaws.com/wp-content/uploads/2026/04/Resilience-Frameworks-FINAL-REVISED-2025-12-26.pdf',
    image: { id: 'pub-resilience-frameworks-ashrae-2026', alt: 'First page of the Emerging Resilience Frameworks paper', fit: 'cover', focus: '50% 0%' },
  },
  {
    title: 'Optimized Load-Management Controls for Building Demand & Emissions Reductions',
    overview: [
      'This paper examines how building load-management and demand-shifting strategies can reduce operational energy costs and carbon emissions. Through a study across three grid regions, it evaluates how different emissions-factor data sources and control signals influence building energy use and emissions outcomes. The research identifies limitations in existing demand and emissions signals and recommends improved utility-provided emissions data and policy frameworks to better align building demand with grid emissions patterns.',
    ],
    contribution: 'Co-author',
    org: 'ACEEE | Summer Study 2026',
    type: 'Research Paper',
    link: 'https://www.aceee.org/proceedings/optimizing-building-load-management-for-operational-emissions-reductions/',
    image: { id: 'pub-load-management-aceee-2026', alt: 'First page of the load-management controls paper', fit: 'cover', focus: '50% 0%' },
  },
  {
    title: 'Accelerating Decarbonization in the United States: Technology, Policy, and Societal Dimensions',
    overview: [
      'This National Academies consensus study examines the technological, policy, social, and behavioral dimensions of accelerating decarbonization across the U.S. economy. It takes a cross-sector approach to evaluating pathways for reducing and removing carbon dioxide emissions, exploring technology development and deployment, sectoral interactions, economic and workforce implications, equity considerations, and coordination of policies across local, state, and federal levels. The study identifies research priorities and near- to mid-term policy opportunities to support the transition toward long-term net-zero emissions.',
    ],
    contribution: 'Research support to co-author Prof. Vivian E. Loftness, Carnegie Mellon University',
    org: 'National Academies of Sciences, Engineering, and Medicine | 2024',
    type: 'Consensus Study Report',
    link: 'https://www.nationalacademies.org/projects/DEPS-BEES-19-01/about',
    image: { id: 'pub-decarbonization-nasem-2024', alt: 'Cover of the National Academies consensus study report', fit: 'cover', focus: '50% 0%' },
  },
];

// Metadata the PDF gives explicitly: EVSE (CALGreen Resources | 2023-2026,
// Factsheets & Guides) and NBI training (NBI | 2025, Technical Resources).
// The other rows' metadata comes from the page reference screenshot.
export const resources: Entry[] = [
  {
    title: 'ZNE Factsheets: Practical resources supporting energy efficiency, code compliance, and California’s Zero Net Energy (ZNE), building decarbonization, and climate goals',
    overview: [],
    contributionLabel: 'Contribution:',
    bullets: [
      ['Owned end-to-end delivery of a multi-stakeholder technical program', ' of developing electrification & decarbonization resources, translating complex building codes, standards, technologies, and incentive structures into 13+ high-impact deliverables, including factsheets & guides to support market adoption and code readiness.'],
      ['Drove program planning and execution across', ' multiple release cycles, managing scope, dependencies, and technical accuracy while adapting content to evolving regional, utility, and policy requirements serving statewide stakeholders.'],
      ['Led cross-functional alignment across internal teams and external partners', ' (SMEs, clients – utility & jurisdictions, designers, MarCom, graphic designers), ensuring clear ownership, prioritization, and on-time delivery against milestones.'],
      ['Built and operationalized program infrastructure', ', including roadmaps, timelines, milestone trackers, and status reporting, improving transparency, risk management, and delivery predictability.'],
      ['Enabled adoption at scale', ' by coordinating outreach and launch materials, ensuring consistent messaging and effective handoff to statewide utility and market partners.'],
    ],
    org: 'CALGreen Resources | 2023–2026',
    type: 'Factsheets & Technical Guides',
    link: 'https://calgreeninfo.com/',
    linkLabel: 'Checkout Utility-led Program',
    image: { id: 'res-zne-factsheets', alt: 'California Energy Codes & Standards logo', fit: 'contain' },
  },
  {
    title: 'Heat Pump Water Heaters for Residential Customers - Advanced Water Heating Initiative (AWHI)',
    overview: ['Introduces residential heat pump water heater technology, highlighting energy savings, environmental benefits, available financial incentives, installation considerations, and California Energy Code requirements.'],
    org: 'CALGreen Resources | 2024',
    type: 'Factsheets',
    link: 'https://static1.squarespace.com/static/605d0aa46f4b6f47e0ab88af/t/68d47b52641db81235c56e9f/1758755666440/HeatPumpWaterHeater_FS_2025.pdf',
    image: { id: 'res-hpwh-awhi', alt: 'Heat pump water heater factsheet cover', fit: 'cover', focus: '50% 0%' },
  },
  {
    title: 'Fundamentals of Managed Charging',
    overview: ['Explains Automatic Load Management Systems (ALMS), their operation, minimum code compliance requirements, and considerations for safe installation and maintenance.'],
    org: 'CALGreen Resources | 2024–2026',
    type: 'Factsheets',
    link: 'http://calgreeninfo.com/content/resources/?item_id=49#resourceDisplay',
    image: { id: 'res-managed-charging-fundamentals', alt: 'Fundamentals of Managed Charging factsheet cover', fit: 'cover', focus: '50% 0%' },
  },
  {
    title: 'Benefits of Managed Charging',
    overview: ['Explores how ALMS optimizes EV charging loads by sharing available electrical capacity among multiple vehicles, reducing peak demand and potentially avoiding costly electrical infrastructure upgrades.'],
    org: 'CALGreen Resources | 2024–2026',
    type: 'Factsheets',
    link: 'https://calgreeninfo.com/download/48/resource_file/fieldList/ALMS+Benefits.pdf',
    image: { id: 'res-managed-charging-benefits', alt: 'Benefits of Managed Charging factsheet cover', fit: 'cover', focus: '50% 0%' },
  },
  {
    title: 'Light-Duty Electric Vehicle Charging Infrastructure Requirements',
    overview: ['Summarizes California CALGreen requirements for EV charging infrastructure in new residential, multifamily, hospitality, and nonresidential buildings.'],
    org: 'CALGreen Resources | 2024–2026',
    type: 'Factsheets',
    link: 'https://calgreeninfo.com/download/47/resource_file/fieldList/2022+CALGreen+EV+Light+Duty.pdf',
    image: { id: 'res-ld-ev-charging', alt: 'Light-duty EV charging infrastructure factsheet cover', fit: 'cover', focus: '50% 0%' },
  },
  {
    title: 'Medium- and Heavy-Duty Electric Vehicle Charging Infrastructure Requirements',
    overview: ['Outlines California CALGreen requirements for medium- and heavy-duty EV charging infrastructure, supporting vehicle electrification and future-ready building infrastructure.'],
    org: 'CALGreen Resources | 2024–2026',
    type: 'Factsheets',
    link: 'https://calgreeninfo.com/download/46/resource_file/fieldList/2022+CALGreen-Intervening+EV+Med-Heavy+Duty.pdf',
    image: { id: 'res-mhd-ev-charging', alt: 'Medium- and heavy-duty EV charging infrastructure factsheet cover', fit: 'cover', focus: '50% 0%' },
  },
  {
    title: 'EVSE, Energy Storage & Solar PV Permitting and Inspection Guidelines',
    overview: ['Provides practical code requirements and permitting and inspection guidance for safe, compliant installation of EV charging equipment, energy storage systems, and solar PV in residential and commercial buildings.'],
    contribution: 'Support in review & development',
    org: 'CALGreen Resources | 2023–2026',
    type: 'Factsheets & Guides',
    link: 'https://newbuildings.org/resource/electric-vehicle-supply-equipment-energy-storage-and-solar-permitting-and-inspection-guidelines/',
    image: { id: 'res-evse-storage-pv-permitting', alt: 'EVSE, energy storage and solar PV permitting guide cover', fit: 'cover', focus: '50% 0%' },
  },
  {
    title: 'High-Efficiency Electrification Technology Training From New Buildings Institute (NBI) - Sustainable Energy Action Committee',
    overview: ['A collection of technical resources, including checklists, fact sheets, and guides, was developed through the U.S. Department of Energy’s BENEFIT program to help designers, energy auditors, and building professionals electrify buildings while improving energy efficiency and demand flexibility cost-effectively and equitably.'],
    contribution: 'Review & support the development',
    org: 'New Buildings Institute | 2025',
    type: 'Technical Resources',
    link: 'https://sustainableenergyaction.org/resources/high-efficiency-electrification-technology-training-from-new-buildings-institute-nbi/',
    image: { id: 'res-nbi-electrification-training', alt: 'High-efficiency electrification training cover', fit: 'cover', focus: '50% 0%' },
  },
];

export const presentations: Presentation[] = [
  {
    description: 'Presented lead-authored research on V2B integration and supportive policy frameworks at the ASHRAE Summer Conference, Austin, Texas, 2026.',
    org: 'ASHRAE Summer Conference 2026',
    location: 'Austin, TX',
    image: { id: 'conf-ashrae-summer-2026', alt: 'Presenting at the ASHRAE Summer Conference 2026 in Austin, Texas', fit: 'cover', focus: '8% 50%' },
  },
  {
    description: 'Presented an overview of the Connecticut Climate Resilient Energy Code (CT-CRE Code) framework at the Behavior, Energy & Climate Change Conference, Sacramento, California, 2025.',
    org: 'BECC Conference 2025',
    location: 'Sacramento, CA',
    image: { id: 'conf-becc-2025', alt: 'Presenting at the BECC Conference 2025 in Sacramento, California', fit: 'cover', focus: '96% 50%' },
  },
];

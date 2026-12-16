// Content for the Professional Experience page (/projects/resilient-energy-systems).
// Edit the copy here; the page only handles layout.
import type { ImageMetadata } from 'astro';
import iconNbi from '../assets/experience/icon-nbi.png';
import iconGatik from '../assets/experience/icon-gatik.png';
import iconCbpd from '../assets/experience/icon-cbpd.png';
import iconCrumble from '../assets/experience/icon-crumble.png';
import iconSca from '../assets/experience/icon-sca.png';
import iconIba from '../assets/experience/icon-iba.png';

export interface Job {
  id: string;
  icon: ImageMetadata;
  role: string;
  org: string;
  place: string;
  dates: string;
  /** Shorter wording for the left-hand timeline menu. */
  nav: { role: string; org: string };
  summary?: string;
  /** Bullets, optionally grouped under a heading. */
  groups: { heading?: string; bullets: string[] }[];
  tags: string[];
  /** "Find More" buttons. Without an href the label shows as plain text. */
  links?: { label: string; href?: string }[];
}

export const header = {
  index: '01',
  title: ['Energy Programs,', 'Infrastructure, &', 'Decarbonization'],
  tagline:
    'Integrating energy, sustainability, and decarbonization systems across buildings, grids, fleets, data centers, and renewable energy infrastructure.',
};

export const jobs: Job[] = [
  {
    id: 'exp-nbi',
    icon: iconNbi,
    role: 'Project Manager, Codes & Policy',
    org: 'New Buildings Institute',
    place: 'Portland, OR',
    dates: 'Nov 2023 – Dec 2026',
    nav: { role: 'Project Manager', org: 'New Buildings Institute' },
    summary:
      'Lead & contributed utility, municipal and research programs on building electrification, grid-interactive buildings, load management and data center energy performance.',
    groups: [
      {
        heading: 'Utility-led electrification program',
        bullets: [
          'Owned end-to-end delivery of a utility-led zero net energy (ZNE) program with 15+ stakeholders, translating codes, standards, electrification technologies and incentive structures into 13+ factsheets and guides that advance market adoption and code readiness.',
          'Drove planning across multiple release cycles spanning grid interactivity, demand response, V2X, energy storage, solar PV, EV charging and resilience, managing scope, dependencies and technical accuracy as regional, utility and policy requirements changed.',
          'Established and operationalized program management infrastructure including roadmaps, workplans, milestone trackers, and status reporting to improve accuracy, risk management, and execution predictability, ensuring on-time completion of program deliverables.',
          'Led cross-functional coordination across internal teams and external partners and developed outreach and launch materials supporting broader adoption of technical resources statewide utility and market partners.',
          "Built the City of San Diego's municipal design guidelines for standalone and grid-interactive solar PV, EV charging and storage, with bidder-ready procurement frameworks; delivered 4+ technical guides 100% on schedule.",
        ],
      },
      {
        heading: 'Data center energy performance',
        bullets: [
          "Played a key role in developing NBI's publicly released Data Center Energy Performance Evaluation Framework (DC-EPEF) for evaluating data center projects and built the analytical tools and workshop materials behind NBI's data center initiative.",
          'Developed policy frameworks for Pacific Northwest data center infrastructure, aligning regulatory and market dynamics with grid interconnection and infrastructure performance for hyperscale operators.',
        ],
      },
      {
        heading: 'Grid-interactive buildings field study (Hawaiʻi)',
        bullets: [
          'Co-led project management for a 15+ member multidisciplinary team, partners and subcontractors, meeting 100% of milestones on schedule.',
          'Delivered the research plan for a DOE-funded GEB field study across 5+ Hawaiʻi sites, including site-specific monitoring plans, GEB event schedules and KPIs.',
        ],
      },
      {
        heading: 'Building performance analysis & tools',
        bullets: [
          'Led building stock assessment and mapping, and co-led development of a GHG emissions estimation tool, for the 9 member counties of the Denver Regional Council of Governments (DRCOG), incorporating Building Performance Standards targets and benchmarking policies.',
          'Evaluated energy use and carbon emissions across large-scale buildings in 7+ U.S. cities, integrating ENERGY STAR Portfolio Manager benchmarking data with modeled and operational energy datasets to evaluate portfolio-level performance and inform data-driven policy and program development.',
          'Developed models in Ekotrope for HERS compliance across gas and electric compliance pathways to set Stretch Code ERI targets aligned with CEJA emissions and energy goals.',
          'Formulated an EV charging (EVCS) calculator to support EVCS adoption under ASHRAE 90.1, informing infrastructure readiness and code provisions.',
        ],
      },
      {
        heading: 'Research Contribution',
        bullets: [
          'Led the co-authored study "Advancing Energy Resilience through V2B Charging" for evaluating TOU savings from V2B technology and presented it at the ASHRAE 2026 Annual Conference.',
          'Contributed to co-authored research studies on grid-interactivity, energy resilience, load management, and electrification for ACEEE & ASHRAE along with resources for U.S. Department of Energy’s Buildings Energy Efficiency Frontiers & Innovation Technologies (BENEFIT) program.',
        ],
      },
    ],
    tags: ['Program Management', 'Data Center Energy', 'Grid-Interactive Buildings', 'Load Management', 'V2X', 'Utility Programs', 'EVCS', 'Codes & Standards'],
    links: [
      { label: 'DC-EPEF', href: 'https://newbuildings.org/resource/data-center-energy-performance-evaluation-framework-dc-epef/' },
      { label: 'V2B Resilience (ASHRAE Summer 2026)', href: 'https://filesnewbuilding.s3.amazonaws.com/wp-content/uploads/2026/10/ID-41611-Revised-Submitted.pdf' },
      { label: 'Emerging Resilience Frameworks (ASHRAE Winter 2026)', href: 'https://filesnewbuilding.s3.amazonaws.com/wp-content/uploads/2026/04/Resilience-Frameworks-FINAL-REVISED-2025-12-26.pdf' },
      { label: 'Load Optimization Study (ACEEE 2026)', href: 'https://www.aceee.org/proceedings/optimizing-building-load-management-for-operational-emissions-reductions/' },
      { label: 'Utility-led Program', href: 'https://calgreeninfo.com/' },
    ],
  },
  {
    id: 'exp-gatik',
    icon: iconGatik,
    role: 'Fleet Sustainability Associate',
    org: 'Gatik',
    place: 'Mountain View, CA',
    dates: 'Sep – Oct 2023',
    nav: { role: 'Fleet Sustainability Associate', org: 'Gatik' },
    groups: [
      {
        bullets: [
          'Built the baseline GHG inventory for a Series C autonomous vehicle company with 50+ vehicles, setting operational boundaries under the GHG Protocol Corporate Standard and CDP, and selected carbon accounting tools for its GHG Inventory Management Plan.',
          'Benchmarked heavy-duty truck lifecycle emissions and reviewed transportation-sector programs and regulations to define KPIs and SMART goals, identifying about 25% in emissions reduction opportunities.',
          'Delivered an enterprise decarbonization roadmap and a strategy proposal covering transportation and energy, setting up a scalable carbon accounting framework.',
        ],
      },
    ],
    tags: ['GHG Protocol', 'CDP Reporting', 'Fleet Decarbonization', 'Lifecycle Assessment'],
    links: [{ label: 'Fleet Decarbonization' }],
  },
  {
    id: 'exp-cbpd',
    icon: iconCbpd,
    role: 'Research Assistant',
    org: 'Center for Building Performance & Diagnostics, Carnegie Mellon University',
    place: 'Pittsburgh, PA',
    dates: '2021 – 2023',
    nav: { role: 'Research Assistant', org: 'CBPD, Carnegie Mellon' },
    groups: [
      {
        bullets: [
          'Synthesized data-driven recommendations for the National Academies (NASEM) report on reaching net-zero carbon in the built environment by 2050, under Prof. Vivian Loftness.',
          'Analyzed federal clean energy funding under the Infrastructure Investment and Jobs Act (IIJA) and Inflation Reduction Act (IRA) to shape equitable renewable energy policy and scalable deployment strategies.',
        ],
      },
    ],
    tags: ['Net-Zero Policy', 'NASEM', 'IIJA', 'IRA', 'Federal Funding'],
    links: [
      { label: 'National Academies of Sciences, Engineering, and Medicine | 2024', href: 'https://www.nationalacademies.org/projects/DEPS-BEES-19-01/about' },
    ],
  },
  {
    id: 'exp-crumble',
    icon: iconCrumble,
    role: 'Research Assistant',
    org: 'CRuMBLE Material Research, Carnegie Mellon University',
    place: 'Pittsburgh, PA',
    dates: 'May – Aug 2022',
    nav: { role: 'Research Assistant', org: 'CRuMBLE, Carnegie Mellon' },
    groups: [
      {
        bullets: [
          'Conducted experiments on recycled asphalt shingles with varying binder compositions under Prof. Dana Cupkova, measuring compressive strength and carbon reduction to test material reuse in a circular economy.',
        ],
      },
    ],
    tags: ['Circular Economy', 'Embodied Carbon', 'Material Research'],
    links: [
      { label: 'CRuMBLE Material Research', href: 'https://engineering.cmu.edu/mfi/research/projects/crumble-concrete-rubble-manu.html' },
    ],
  },
  {
    id: 'exp-samir',
    icon: iconSca,
    role: 'Assistant Architect',
    org: 'Samir Chinai Associates',
    place: 'Mumbai, India',
    dates: '2019 – 2021',
    nav: { role: 'Assistant Architect', org: 'Samir Chinai Associates' },
    groups: [
      {
        bullets: [
          'Delivered good-for-construction (GFC) drawings, technical details and construction documentation for Salsette 27, an IGBC Platinum pre-certified high-rise residential project built entirely in BIM at LOD 300; owned the integrated models and BIM 360 collaboration.',
          'Directed clash detection in Navisworks, cutting design conflicts by about 30% and tightening coordination with site teams and consultants before construction.',
          'Shaped massing strategies and building-block options for Palm Beach, Mumbai, a high-rise residential project in Mumbai, and revised BOQs and flooring layouts for turnkey projects.',
        ],
      },
    ],
    tags: ['BIM', 'LOD 300', 'Navisworks', 'IGBC Green Building', 'Clash Detection', 'Construction Delivery'],
    links: [
      { label: 'Salsette 27', href: 'https://www.peninsulaland.in/projects/residential/mumbai/peninsula-salsette-27' },
    ],
  },
  {
    id: 'exp-iba',
    icon: iconIba,
    role: 'Design Intern',
    org: 'Ideas Beyond Architecture (IBA)',
    place: 'Mumbai, India',
    dates: 'Nov 2016 – Feb 2017',
    nav: { role: 'Design Intern', org: 'Ideas Beyond Architecture' },
    groups: [
      {
        bullets: [
          'Supported residential and commercial building projects from concept through documentation, producing technical drawings, drawing sets and client presentations under senior architects.',
          'Coordinated with client and consultant teams during design reviews, tracking feedback and design changes so each discipline stayed aligned with project intent.',
        ],
      },
    ],
    tags: ['Building Design Fundamentals', 'Technical Documentation', 'Cross-Disciplinary Coordination'],
  },
];

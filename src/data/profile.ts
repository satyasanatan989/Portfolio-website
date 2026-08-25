import {
  PersonalProfile,
  ExperienceItem,
  EducationItem,
  CertificationItem,
  SkillItem,
  QCTool,
  ProjectItem,
  InspirationItem,
  CareerTarget
} from '../types';

export const personalProfile: PersonalProfile = {
  name: 'PRABHASH KUMAR',
  headline: 'Food Technology Graduate | Food Safety & QA | HACCP | GMP/GHP | FSSAI | QA Documentation | Data Analytics & Visualization | Audit',
  tagline: 'Decoding Food. Ensuring Safety. Building with AI.',
  subTagline: 'Traditional food science meets modern technology.',
  location: 'Supaul, Bihar, India',
  email: 'prabhashk7671@gmail.com',
  linkedIn: 'https://linkedin.com/in/prabhash7',
  resumePath: '/Prabhash-Kumar-Resume.pdf',
  profileImageUrl: '/images/profile-portrait.png',
  positioningStatement: 'A modern Food Technology professional combining Food Safety + Quality Assurance + Auditing + Food Science + Data Analytics + AI + Web Development.',
  summary: [
    'B.Tech Food Technology graduate with hands-on industrial internship experience in QA/QC & Food Safety Compliance at Bikanervala Foods Pvt. Ltd., Hyderabad.',
    'Specialized in CCP monitoring, HACCP-compliant log sheets, GMP/GHP floor audits, FSSAI regulatory compliance, and 7 QC Tools for root cause analysis and CAPA implementation.',
    'Proficient in milk quality analysis, FSMS documentation, SOP development, and ISO 22000 / FSSC 22000 V7 internal audit preparation.',
    'Leveraging Data Analytics, Visualization, and AI-assisted QA documentation workflows to build safer, more reliable, and data-driven food processing systems.'
  ]
};

export const experiences: ExperienceItem[] = [
  {
    title: 'QA/QC Executive (Intern)',
    role: 'Food Safety & Compliance',
    company: 'Bikanervala Foods Pvt. Ltd.',
    location: 'Hyderabad, India',
    period: 'January 2026 – May 2026',
    type: 'Industrial Internship',
    imageUrl: '/images/bikanervala-plant.png',
    highlights: [
      'Monitored Critical Control Points (CCPs) across processing lines and maintained HACCP-compliant log sheets.',
      'Conducted daily GMP/GHP floor audits, identifying non-conformities and driving CAPA execution.',
      'Ensured strict FSSAI compliance across raw material reception, processing, packaging, and finished product storage.',
      'Applied 7 QC Tools (Pareto Analysis, Fishbone Diagram, 5-Whys, Control Charts) to perform Root Cause Analysis (RCA).',
      'Developed SOPs, SSOPs, GMP checklists, and sanitation schedules for food processing equipment.',
      'Executed milk quality testing utilizing Optek-17 Analyzer, Gerber Method, and NDDB LK1000 Kit.',
      'Prepared internal audit documentation aligning with ISO 22000 and FSSC 22000 V7 food safety management standards.',
      'Designed and deployed AI-assisted QA documentation workflows to accelerate compliance reporting.'
    ],
    responsibilities: [
      {
        category: 'Food Safety & Compliance',
        details: [
          'Critical Control Point (CCP) monitoring & verification',
          'HACCP-compliant log sheet maintenance',
          'GMP & GHP floor audits',
          'FSSAI regulatory compliance verification'
        ]
      },
      {
        category: 'Quality Control & Diagnostics',
        details: [
          '7 QC Tools implementation (Pareto, Fishbone, 5-Whys, Control Charts)',
          'Root Cause Analysis (RCA) & Corrective and Preventive Action (CAPA)',
          'Milk Quality Analysis via Optek-17, Gerber Method & NDDB LK1000 Kit'
        ]
      },
      {
        category: 'FSMS & Auditing Prep',
        details: [
          'SOP & SSOP development',
          'GMP checklists & equipment cleaning schedules',
          'ISO 22000 & FSSC 22000 V7 internal audit documentation preparation',
          'AI-assisted QA documentation workflows'
        ]
      }
    ],
    toolsAndTech: [
      'HACCP', 'FSSAI Standards', 'ISO 22000', 'FSSC 22000 V7', 'Optek-17 Analyzer',
      'Gerber Method', 'NDDB LK1000 Kit', '7 QC Tools', 'RCA / CAPA', 'MS Excel', 'AI Tools'
    ]
  }
];

export const education: EducationItem[] = [
  {
    degree: 'B.Tech in Food Technology',
    institution: 'Dr. NTR College of Food Science and Technology',
    university: 'Acharya N.G. Ranga Agricultural University (ANGRAU)',
    period: '2022 – 2026',
    location: 'Andhra Pradesh, India',
    details: [
      'Comprehensive curriculum covering Food Microbiology, Food Chemistry, Unit Operations in Food Engineering, Food Packaging, and Quality Assurance.',
      'Academic project work focused on sustainable food processing techniques, thermal processing optimization, and shelf-life evaluation of perishable commodities.',
      'Hands-on laboratory training in food composition analysis, sensory evaluation, microbiological testing, and food plant management.'
    ],
    projects: [
      'Sustainable Food Processing & Waste Valorization Study',
      'Shelf-life Testing & Quality Parameters Assessment of Processed Food Products'
    ]
  }
];

export const certifications: CertificationItem[] = [
  {
    title: 'HACCP (Hazard Analysis Critical Control Point)',
    issuer: 'Alison',
    category: 'Food Safety & Quality',
    verificationStatus: 'Verified Certificate',
    badgeUrl: '/images/certification-badge-haccp.png'
  },
  {
    title: 'ISO 22000 FSMS Implementation & Internal Auditor',
    issuer: 'Udemy',
    category: 'Food Safety & Quality',
    verificationStatus: 'Verified Certificate',
    badgeUrl: '/images/certification-badge-iso.png'
  },
  {
    title: '7 QC Tools',
    issuer: 'MSME PPDC Agra',
    category: 'Food Safety & Quality',
    verificationStatus: 'Government Training Certificate',
    badgeUrl: '/images/certification-badge-haccp.png'
  },
  {
    title: 'Understanding Antimicrobial Resistance (AMR) in Food & Agriculture',
    issuer: 'FAO (Food and Agriculture Organization)',
    category: 'Food Safety & Quality',
    verificationStatus: 'Official FAO Certificate',
    badgeUrl: '/images/certification-badge-fssai.png'
  },
  {
    title: 'FSSAI Regulations for Food Labelling & Display',
    issuer: 'FSSAI',
    category: 'FSSAI & Packaging',
    verificationStatus: 'Verified Certificate',
    badgeUrl: '/images/certification-badge-fssai.png'
  },
  {
    title: 'FSSAI Guidelines for FBO Responsibilities',
    issuer: 'FSSAI',
    category: 'FSSAI & Packaging',
    verificationStatus: 'Verified Certificate',
    badgeUrl: '/images/certification-badge-fssai.png'
  },
  {
    title: 'Food Packaging and Techniques',
    issuer: 'Foodyaari',
    category: 'FSSAI & Packaging',
    verificationStatus: 'Verified Certificate',
    badgeUrl: '/images/certification-badge-fssai.png'
  },
  {
    title: 'Nestlé YEP FoodTech Program',
    issuer: 'Nestlé',
    category: 'Professional & Industry',
    verificationStatus: 'Verified Industry Program',
    badgeUrl: '/images/certification-badge-iso.png'
  },
  {
    title: 'Food Product Development',
    issuer: 'Academic / Industry Training',
    category: 'Professional & Industry',
    verificationStatus: 'Completed Training',
    badgeUrl: '/images/certification-badge-haccp.png'
  },
  {
    title: 'Design of Experiments (DoE)',
    issuer: 'Academic / Industry Training',
    category: 'Professional & Industry',
    verificationStatus: 'Completed Training',
    badgeUrl: '/images/certification-badge-iso.png'
  },
  {
    title: 'Project Management',
    issuer: 'Industry Training',
    category: 'Professional & Industry',
    verificationStatus: 'Completed Training',
    badgeUrl: '/images/certification-badge-haccp.png'
  },
  {
    title: 'Consumer Understanding in Food Products',
    issuer: 'Industry Training',
    category: 'Professional & Industry',
    verificationStatus: 'Completed Training',
    badgeUrl: '/images/certification-badge-iso.png'
  },
  {
    title: 'Audit Foundations',
    issuer: 'EY (Ernst & Young)',
    category: 'Professional & Industry',
    verificationStatus: 'Verified Certificate',
    badgeUrl: '/images/certification-badge-iso.png'
  },
  {
    title: 'Data Analytics & Visualization Job Simulation',
    issuer: 'Accenture',
    category: 'Data Analytics',
    verificationStatus: 'Verified Certificate',
    badgeUrl: '/images/certification-badge-fssai.png'
  },
  {
    title: 'Data Visualisation: Empowering Business with Insights',
    issuer: 'Tata',
    category: 'Data Analytics',
    verificationStatus: 'Verified Certificate',
    badgeUrl: '/images/certification-badge-fssai.png'
  },
  {
    title: 'AI Fluency & Claude 101',
    issuer: 'Anthropic',
    category: 'AI & Productivity',
    verificationStatus: 'Verified Certification',
    badgeUrl: '/images/certification-badge-iso.png'
  },
  {
    title: 'Introduction to AI & Productivity with AI Tools',
    issuer: 'Google',
    category: 'AI & Productivity',
    verificationStatus: 'Verified Certificate',
    badgeUrl: '/images/certification-badge-fssai.png'
  },
  {
    title: 'AI Agents Fundamentals',
    issuer: 'Hugging Face',
    category: 'AI & Productivity',
    verificationStatus: 'Verified Course',
    badgeUrl: '/images/certification-badge-haccp.png'
  },
  {
    title: 'AI Workplace Proficiency',
    issuer: 'Superhuman AI',
    category: 'AI & Productivity',
    verificationStatus: 'Verified Certificate',
    badgeUrl: '/images/certification-badge-iso.png'
  },
  {
    title: 'Def-Space Summer Internship',
    issuer: 'BSERC',
    category: 'Professional & Industry',
    verificationStatus: 'Internship Certification',
    badgeUrl: '/images/certification-badge-haccp.png'
  },
  {
    title: 'AI Accelerate Boot Camp',
    issuer: 'BSERC',
    category: 'AI & Productivity',
    verificationStatus: 'Bootcamp Certificate',
    badgeUrl: '/images/certification-badge-fssai.png'
  }
];

export const skills: SkillItem[] = [
  {
    name: 'HACCP & CCP Monitoring',
    category: 'Food Safety & QA',
    description: 'Hazard Analysis Critical Control Point identification, critical limits establishment, CCP log sheet design, and verification procedures.',
    tags: ['Food Safety', 'Compliance', 'Risk Assessment']
  },
  {
    name: 'FSSAI Regulations & Labeling',
    category: 'Food Safety & QA',
    description: 'FBO compliance, regulatory standards, food labeling display norms, and food safety officer inspection standards.',
    tags: ['Regulations', 'FSSAI', 'Compliance']
  },
  {
    name: 'ISO 22000 & FSSC 22000 V7',
    category: 'Food Safety & QA',
    description: 'FSMS implementation, gap analysis, internal audit preparation, PRP verification, and certification readiness.',
    tags: ['FSMS', 'ISO 22000', 'FSSC 22000']
  },
  {
    name: 'GMP / GHP Floor Auditing',
    category: 'Food Safety & QA',
    description: 'Good Manufacturing Practices & Good Hygiene Practices checklists, sanitation verification, and non-conformity tracking.',
    tags: ['GMP', 'GHP', 'Auditing']
  },
  {
    name: '7 QC Tools & Root Cause Analysis',
    category: 'Food Safety & QA',
    description: 'Pareto Charts, Fishbone (Ishikawa), 5-Whys, Control Charts, Histograms, Scatter Diagrams, and CAPA implementation.',
    tags: ['7 QC Tools', 'RCA', 'CAPA', 'Quality']
  },
  {
    name: 'Milk Quality Analysis',
    category: 'Food Science',
    description: 'Physicochemical & microbiological testing of dairy using Optek-17 Analyzer, Gerber Fat Estimation, and NDDB LK1000 Kit.',
    tags: ['Dairy Science', 'Testing', 'Laboratory']
  },
  {
    name: 'Food Product Development & Packaging',
    category: 'Food Science',
    description: 'Recipe formulation, sensory evaluation, shelf-life testing, modified atmosphere packaging (MAP), and barrier materials.',
    tags: ['Product Dev', 'Packaging', 'Shelf Life']
  },
  {
    name: 'SOP & FSMS Documentation',
    category: 'Documentation & Auditing',
    description: 'Authoring Standard Operating Procedures (SOPs), SSOPs, equipment cleaning schedules, and auditing logs.',
    tags: ['SOP', 'SSOP', 'Documentation']
  },
  {
    name: 'Data Analytics & Visualization',
    category: 'Data Analytics',
    description: 'Data cleaning, trend visualization, statistical quality control, Excel pivot tables, and interactive data storytelling.',
    tags: ['Excel', 'Data Viz', 'Analytics']
  },
  {
    name: 'AI-Assisted QA Workflows',
    category: 'AI & Technology',
    description: 'Integrating LLMs, prompt engineering, and automated documentation engines for instant audit synthesis and report drafting.',
    tags: ['AI Tools', 'Prompt Engineering', 'Automation']
  },
  {
    name: 'Web Development',
    category: 'AI & Technology',
    description: 'Building modern responsive web interfaces, interactive data dashboards, and clean digital documentation portals.',
    tags: ['Web Dev', 'UI/UX', 'Frontend']
  }
];

export const qcTools: QCTool[] = [
  {
    id: 'checksheet',
    name: 'Check Sheet',
    purpose: 'Structured data collection for defect frequency and floor observation tracking.',
    applicationInQA: 'Used during GMP/GHP audits to log daily non-conformities across processing lines.',
    demoType: 'checksheet',
    description: 'Standardized tally sheet to systematically capture defect occurrences, packaging errors, or temperature deviations in real time.'
  },
  {
    id: 'pareto',
    name: 'Pareto Chart (80/20 Rule)',
    purpose: 'Prioritize top quality problems to focus corrective actions where impact is highest.',
    applicationInQA: 'Identified that 80% of packaging line rejections stemmed from 20% of seal temperature fluctuations.',
    demoType: 'pareto',
    description: 'Bar graph sorted by defect frequency combined with a cumulative percentage line to identify the vital few root causes.'
  },
  {
    id: 'fishbone',
    name: 'Cause & Effect (Fishbone / Ishikawa)',
    purpose: 'Systematically map potential causes across 6Ms (Man, Machine, Material, Method, Measurement, Milieu).',
    applicationInQA: 'Constructed during RCA for milk acidity variation prior to pasteurization.',
    demoType: 'fishbone',
    description: 'Visual diagram linking quality defects to underlying operational factors to prevent premature conclusions.'
  },
  {
    id: 'controlchart',
    name: 'Control Chart (SPC)',
    purpose: 'Distinguish between common cause variation and special cause process shifts.',
    applicationInQA: 'Monitored pasteurization hold temperatures and net fill weight variation against Upper and Lower Control Limits.',
    demoType: 'controlchart',
    description: 'Time-series chart featuring Upper Control Limit (UCL), Mean, and Lower Control Limit (LCL) to enforce process stability.'
  },
  {
    id: 'histogram',
    name: 'Histogram',
    purpose: 'Visualize frequency distribution and process capability relative to specification limits.',
    applicationInQA: 'Analyzed moisture percentage distribution in finished product batches.',
    demoType: 'histogram',
    description: 'Bar visual demonstrating central tendency, spread, and symmetry of continuous quality measurement data.'
  },
  {
    id: 'scatter',
    name: 'Scatter Diagram',
    purpose: 'Evaluate relationship and correlation between two continuous variables.',
    applicationInQA: 'Correlated storage temperature variations with rate of peroxide value increase during shelf-life studies.',
    demoType: 'scatter',
    description: 'X-Y coordinate plot displaying positive, negative, or zero correlation between quality variables.'
  },
  {
    id: 'stratification',
    name: 'Stratification',
    purpose: 'Separate data from different sources to detect hidden patterns.',
    applicationInQA: 'Grouped microbial swab test results by shift, supplier batch, and cleaning crew.',
    demoType: 'stratification',
    description: 'Data sorting method that isolates specific variables (shift, machine, raw material lot) to uncover root variables.'
  }
];

export const projects: ProjectItem[] = [
  {
    id: 'haccp-command-dashboard',
    title: 'Food Safety Command Center & CCP Monitor',
    category: 'Food Safety',
    description: 'Interactive digital command platform concept designed for real-time CCP tracking, GMP checklist verification, and automated CAPA generation.',
    technologies: ['React', 'TypeScript', 'HACCP Framework', 'Data Visualization'],
    status: 'Completed',
    imagePlaceholderText: 'CCP Monitoring Dashboard UI',
    imageUrl: '/images/project-haccp.png'
  },
  {
    id: 'qc-tools-analytics-engine',
    title: '7 QC Tools Data Analytics Workspace',
    category: 'Data Analytics',
    description: 'Interactive quality control analytics portal for industrial QA teams to generate instant Pareto charts, Control charts, and Fishbone diagrams from shop floor logs.',
    technologies: ['MS Excel', 'Data Storytelling', '7 QC Tools', 'Vite'],
    status: 'Completed',
    imagePlaceholderText: '7 QC Tools Analytics Engine',
    imageUrl: '/images/project-qc-tools.png'
  },
  {
    id: 'ai-qa-docs-workflow',
    title: 'AI-Assisted FSMS Documentation Engine',
    category: 'AI',
    description: 'Workflow prototype exploring how LLM prompt architectures can streamline ISO 22000 & FSSC 22000 SOP drafting, audit checklists, and non-conformity report generation.',
    technologies: ['AI Tools', 'Claude 101', 'Prompt Architecture', 'FSMS'],
    status: 'Completed',
    imagePlaceholderText: 'AI FSMS Documentation Engine',
    imageUrl: '/images/project-ai-fsms.png'
  },
  {
    id: 'milk-quality-analyzer-model',
    title: 'Milk Quality Testing & Analytics Suite',
    category: 'Food Technology',
    description: 'Comparative study and digital data interface capturing fat, SNF, and adulteration parameters using Optek-17, Gerber, and NDDB test kits.',
    technologies: ['Milk Analysis', 'Optek-17', 'NDDB LK1000', 'Data Cleaning'],
    status: 'Completed',
    imagePlaceholderText: 'Milk Quality Testing Interface',
    imageUrl: '/images/project-milk-lab.png'
  },
  {
    id: 'future-microbial-predictive-ai',
    title: 'Predictive Shelf-Life & Microbial Spoilage Model',
    category: 'Food Technology',
    description: 'Upcoming research project investigating kinetic modeling and machine learning algorithms for shelf-life prediction under dynamic temperature stress.',
    technologies: ['Predictive AI', 'Shelf-Life Testing', 'Food Microbiology'],
    status: 'In Development',
    imagePlaceholderText: 'Project In Development',
    imageUrl: '/images/project-predictive-ai.png'
  }
];

export const inspirations: InspirationItem[] = [
  {
    id: 'krishna',
    name: 'KRISHNA',
    subtitle: 'THE STRATEGIST',
    title: 'Wisdom, Clarity & Strategic Balance',
    message: 'Think clearly. Act wisely. Stay balanced.',
    principle: 'Strategic Decision-Making in Quality Systems',
    connectionToQA: [
      'Food Safety Risk Assessment under pressure',
      'Unbiased evaluation during Root Cause Analysis',
      'Balanced judgment balancing production output with compliance',
      'Strategic system design for zero-defect food operations'
    ],
    visualMotif: 'Deep Blue Atmosphere, Subtle Golden Radiance & Peacock Feather Geometry',
    artUrl: '/images/krishna-art.png',
    colors: {
      primary: '#00F0FF',
      secondary: '#FFD700',
      glow: 'rgba(0, 240, 255, 0.4)'
    }
  },
  {
    id: 'shiva',
    name: 'SHIVA',
    subtitle: 'THE TRANSFORMER',
    title: 'Discipline, Renewal & Destruction of Flaws',
    message: 'Remove what doesn\'t work. Build what should.',
    principle: 'Continuous Improvement & CAPA Excellence',
    connectionToQA: [
      'Relentless elimination of non-conformities and process waste',
      'CAPA (Corrective and Preventive Action) execution',
      'Transformation of raw audit findings into robust safety protocols',
      'Unwavering discipline in food hygiene and equipment sanitation'
    ],
    visualMotif: 'Dark Cosmic Atmosphere, Electric Blue Energy & Trident Geometry',
    artUrl: '/images/shiva-art.png',
    colors: {
      primary: '#3B82F6',
      secondary: '#00F0FF',
      glow: 'rgba(59, 130, 246, 0.4)'
    }
  },
  {
    id: 'hanuman',
    name: 'HANUMAN',
    subtitle: 'THE EXECUTOR',
    title: 'Strength, Devotion & Flawless Execution',
    message: 'Knowledge matters. Execution makes the difference.',
    principle: 'Relentless Shop-Floor Execution & Auditing',
    connectionToQA: [
      'Rigorous daily floor auditing and CCP monitoring',
      'Uncompromising commitment to FSSAI & ISO standards',
      'Disciplined SOP execution without shortcuts',
      'Devotion to protecting consumer health and food safety'
    ],
    visualMotif: 'Warm Golden Atmosphere, Sunrise Light & Gada Geometry',
    artUrl: '/images/hanuman-art.png',
    colors: {
      primary: '#F59E0B',
      secondary: '#FFD700',
      glow: 'rgba(245, 158, 11, 0.4)'
    }
  }
];

export const careerTargets: CareerTarget[] = [
  {
    role: 'QA / QC Executive',
    focus: 'Factory-floor quality management, CCP monitoring, product testing, 7 QC tools application, and daily compliance management.',
    skillsApplied: ['HACCP', 'GMP/GHP', 'CCP Log Sheets', 'RCA / CAPA', '7 QC Tools', 'Milk Analysis'],
    workModes: ['On-site'],
    whyItFits: 'Directly builds on my internship experience at Bikanervala Foods Hyderabad and core Food Technology degree.'
  },
  {
    role: 'Food Safety Officer / Compliance Specialist',
    focus: 'Regulatory auditing, FSSAI compliance verification, FSMS documentation, gap analysis, and supplier quality audits.',
    skillsApplied: ['FSSAI Regulations', 'ISO 22000', 'FSSC 22000 V7', 'FSMS Documentation', 'Internal Audits'],
    workModes: ['On-site', 'Hybrid'],
    whyItFits: 'Combines verified certifications in ISO 22000, FSSAI, and EY Audit with strong regulatory documentation capabilities.'
  },
  {
    role: 'Food Auditor / Technical Quality Analyst',
    focus: 'Systemic audits, quality data analytics, AI-assisted QA documentation, and process capability optimization.',
    skillsApplied: ['Auditing', 'Data Analytics', 'Data Visualization', 'AI QA Workflows', 'SOP Development'],
    workModes: ['On-site', 'Hybrid', 'Remote'],
    whyItFits: 'Unites food science fundamentals with Accenture/Tata data analytics credentials and Anthropic/Google AI fluency.'
  }
];

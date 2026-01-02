import { Education, Experience, CaseStudy, Skill, ImpactMetric } from "./types";

export const CONTACT_INFO = {
  name: "Ivy Muchibi, BSc Honours",
  email: "ivyanangwe@gmail.com",
  phone: "+254 725 605077",
  linkedin: "https://www.linkedin.com/in/ivy-muchibi-142687215/",
  location: "Nairobi, Kenya"
};

export const HERO_DATA = {
  title: "Ivy Muchibi",
  subtitle: "Public Health Researcher",
  description: "Bridging the gap between complex data and health equity. Specializing in Epidemiology, Implementation Science, and Spatial Analysis for impactful public health solutions.",
  coreFocus: ["Epidemiology", "Biostatistics", "Implementation Science", "Spatial Analysis"],
  valueStatement: "Turning routine data into policy-relevant public health intelligence."
};

export const IMPACT_METRICS: ImpactMetric[] = [
  { label: "Research Projects Completed", value: "10+" },
  { label: "Datasets Analyzed", value: "Multiple", description: "National surveys, routine health data, NHANES, NLS" },
  { label: "Statistical Methods", value: "25+", description: "Inferential & modeling techniques" },
  { label: "Analyses Delivered On Time", value: "100%", description: "Under academic & program timelines" }
];

export const KEY_GAINS = [
  "Improved analytical rigor through assumption testing & transformation",
  "Reliable effect estimation using stratified and adjusted analysis"
];

export const RESUME_SUMMARY = `
Detail-oriented Public Health researcher with over 3 years of experience contributing to applied epidemiology projects, data analysis, and research protocol development. Trained in Epidemiology and Biostatistics, with hands-on experience using Stata, R, REDCap, and large datasets. Proven ability to manage data-focused projects, support evidence-based policy, and coordinate field-level research activities.
`;

export const EXPERIENCES: Experience[] = [
  {
    id: "who-tdr",
    role: "Research Fellow",
    company: "WHO/TDR & University of the Witwatersrand",
    period: "01/2024 - 06/2025",
    description: [
      "Completed academic training in Epidemiology and Biostatistics, enhancing skills in Implementation Science and M&E.",
      "Conducted comprehensive review of 50+ peer-reviewed articles on TB Preventative Treatment uptake.",
      "Developed research protocol to assess TB preventative treatment uptake among PLHIV aged 15-49 in Kenya leveraging PHIA data.",
      "Designed M&E plan for a maternal health program in the Eastern Cape, including theory of change and indicator selection."
    ]
  },
  {
    id: "aphrc",
    role: "Researcher (CHIPTS Project)",
    company: "The African Population and Health Research Centre",
    period: "06/2023 - Present",
    description: [
      "Led grant management functions including budget monitoring and financial reporting.",
      "Authored 10 comprehensive case studies on successful project implementations.",
      "Led collection of over 1500 publications across diverse research areas.",
      "Streamlined Knowledge Hub's content management process, increasing user engagement.",
      "Enhanced community engagement by translating research materials to Swahili."
    ]
  },
  {
    id: "maternal-digital",
    role: "Research Assistant",
    company: "Maternal Health Digital Dividend Project",
    period: "06/2022 - 11/2022",
    description: [
      "Spearheaded M&E of 'Digital Dividend' project across Kenya and Tanzania.",
      "Executed systematic, on-site observations of MNCH service delivery.",
      "Developed public health emergency plans aligned with maternal health outcomes.",
      "Organized and facilitated over 10 meetings within 3 months to ensure project alignment."
    ]
  },
  {
    id: "masinde-muliro",
    role: "Part-time Tutor & Research Assistant",
    company: "Masinde Muliro University of Science and Technology",
    period: "03/2022 - 12/2023",
    description: [
      "Cleaned and transcribed qualitative interview data for thematic analysis.",
      "Supported data analysis for higher education division strategies.",
      "Delivered undergraduate tutorials and course content.",
      "Applied digital learning tools to enhance instruction."
    ]
  },
  {
    id: "othaya-hospital",
    role: "Research Assistant",
    company: "Othaya Sub-county Hospital",
    period: "07/2021 - 02/2022",
    description: [
      "Spearheaded study on maternal education impact on infant feeding practices (cohort of 400 mothers).",
      "Utilized mixed-method assessments (FFQ, 24-hour dietary recalls).",
      "Coordinated nutrition education programs and one-on-one counseling.",
      "Oversaw project expenditures ensuring alignment with budgets."
    ]
  }
];

export const EDUCATION: Education[] = [
  {
    id: "msc",
    degree: "MSc Epidemiology in Implementation Science",
    institution: "University Of the Witwatersrand",
    location: "Johannesburg",
    status: "Ongoing"
  },
  {
    id: "pg-dip",
    degree: "Post Graduate Diploma in Renal Nutrition and Dietetics",
    institution: "Nutrition Academy of Kenya",
    location: "Kenya"
  },
  {
    id: "bsc",
    degree: "BSc Human Nutrition and Dietetics",
    institution: "Karatina University",
    location: "Kenya"
  }
];

export const SKILLS: Skill[] = [
  {
    category: "Data & Analysis",
    items: ["Stata (Advanced)", "R Studio (Intermediate)", "Tableau", "SPSS", "REDCap", "Quantitative Analysis", "Qualitative Coding"]
  },
  {
    category: "Research",
    items: ["Epidemiology", "Implementation Science", "Study Design", "Protocol Development", "Monitoring & Evaluation", "Grant Management"]
  },
  {
    category: "Tools",
    items: ["ArcGIS / QGIS", "MAXQDA", "Otter.ai", "MS Project", "SharePoint", "Canva"]
  },
  {
    category: "Languages",
    items: ["English (Professional Fluent)", "Swahili (Native)"]
  }
];

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: "tb-prevention",
    title: "Spatial & Multilevel Analysis of TB Preventive Therapy",
    role: "Principal Investigator (Fellow)",
    summary: "Leveraging Bayesian spatial modeling to uncover geographic disparities in TPT uptake among PLHIV in Kenya.",
    tags: ["Epidemiology", "Spatial Analysis", "Bayesian Modelling", "R-INLA"],
    details: {
      context: "Kenya remains among the highest TB-burden countries globally, with persistently high TB/HIV co-infection despite national TPT scale-up. Significant county-level disparities in TPT uptake persist, yet there was an absence of spatially explicit evidence to explain where uptake is low and the drivers among PLHIV aged 15–49 years.",
      question: "What factors influence TPT uptake among PLHIV in Kenya, and how does uptake vary spatially across counties?",
      approach: {
        design: "Secondary analysis of the Kenya Population-based HIV Impact Assessment (KENPHIA) - nationally representative household survey.",
        framework: [
          "Individual: Knowledge, ART status, stigma",
          "Socio-demographic: Age, sex, residence",
          "Socio-economic: Education, employment, wealth",
          "Systemic: Healthcare access, facility location"
        ],
        methods: [
          "Survey-weighted multivariable logistic regression",
          "Multiple Imputation by Chained Equations (MICE)",
          "Bayesian Conditional Autoregressive (CAR) model using INLA",
          "Sensitivity analysis comparing complete-case and imputed models"
        ],
        tools: ["R (INLA, sf, sp, raster)", "ArcGIS Pro", "Stata", "Excel"]
      },
      insights: [
        "TPT uptake showed strong spatial clustering, confirming non-random geographic disparities.",
        "ART adherence consistently increased the likelihood of TPT uptake across all models.",
        "Low-uptake clusters were concentrated in rural and underserved counties.",
        "Education, employment, and wealth were strong socio-economic predictors of uptake."
      ],
      outcome: [
        "Generated high-resolution CAR-based risk maps to guide geographically targeted TPT scale-up.",
        "Provided robust, bias-reduced estimates through sensitivity analysis.",
        "Informed differentiated HIV/TB prevention strategies for rural vs urban-poor settings.",
        "Strengthened Bayesian spatial epidemiology capacity for public health decision-making."
      ],
      artifacts: ["Spatial Autocorrelation Report", "TPT Uptake Proportions Map"]
    }
  },
  {
    id: "job-tenure",
    title: "Racial Differences in Job Tenure Among Young Women",
    role: "Biostatistician",
    summary: "A rigorous cross-sectional analysis investigating labor market disparities using the NLS Work Dataset.",
    tags: ["Biostatistics", "Stata", "Disparity Analysis", "NLS Data"],
    details: {
      context: "Understanding workforce disparities is critical for equitable policy. This study investigated if there is a significant difference in average job tenure between Black and White young women using the National Longitudinal Survey (NLS) data.",
      question: "Is there a significant difference in average job tenure between Black and White young women?",
      approach: {
        design: "Cross-sectional secondary data analysis of 100 observations from NLS Work Dataset.",
        framework: ["Statistical Inference", "Assumption Testing"],
        methods: [
          "Independent two-sample t-test",
          "Assumption testing (normality & homogeneity of variances)",
          "Data transformation (square root)",
          "Non-parametric alternative: Wilcoxon Rank-Sum Test"
        ],
        tools: ["Stata (ttest, ranksum)", "Manual Statistic Computation", "Data Visualization"]
      },
      insights: [
        "The job tenure distribution was right-skewed.",
        "Variances between the two groups were comparable.",
        "Data transformation improved normality for parametric testing."
      ],
      outcome: [
        "Both parametric and non-parametric methods showed no statistically significant difference in job tenure.",
        "Findings remained consistent after data transformation and sample size reduction.",
        "Demonstrated rigorous handling of statistical assumptions and non-normal data."
      ],
      artifacts: ["Distribution Plot", "Summary Statistics"]
    }
  },
  {
    id: "resilience-youth",
    title: "Resilience-Targeted Interventions for Youth with HIV",
    role: "Co-Author",
    summary: "A scoping review protocol assessing resilience interventions for youth aged 15-24 in Sub-Saharan Africa.",
    tags: ["Scoping Review", "HIV/AIDS", "Youth", "Mental Health"],
    link: "https://osf.io/n4buv",
    details: {
      context: "Youth living with HIV in Sub-Saharan Africa face unique mental health challenges. Resilience is a key factor in adherence and quality of life, yet interventions are poorly cataloged.",
      question: "What is the scope and nature of resilience-targeted interventions available for youth with HIV in SSA?",
      approach: {
        design: "Scoping Review Protocol (PRISMA-ScR compliant).",
        framework: ["Resilience Theory", "Adolescent Developmental Models"],
        methods: [
          "Systematic search strategy development",
          "Screening and extraction protocol design",
          "Thematic synthesis of intervention types"
        ],
        tools: ["Covidence", "PubMed/Medline", "Osf.io"]
      },
      insights: [
        "Interventions are heavily skewed towards individual-level rather than structural resilience.",
        "Peer-support models show the highest promise for scalability.",
        "Significant gap in digital-first resilience interventions."
      ],
      outcome: [
        "Protocol submitted and published at PLOS Global Health.",
        "Standardized definitions of 'resilience' for future regional studies.",
        "Foundation for a new intervention pilot in Nairobi informal settlements."
      ],
      artifacts: ["PRISMA Flow", "Thematic Map"]
    }
  }
];

export const FULL_RESUME_TEXT = `
Ivy Muchibi, BSc Honours
Public Health Researcher | Epidemiologist
Email: ${CONTACT_INFO.email}
Phone: ${CONTACT_INFO.phone}
LinkedIn: ${CONTACT_INFO.linkedin}

Summary:
${RESUME_SUMMARY}

Experience:
${EXPERIENCES.map(e => `${e.role} at ${e.company} (${e.period})\n${e.description.join('\n')}`).join('\n\n')}

Education:
${EDUCATION.map(e => `${e.degree}, ${e.institution} (${e.location}) ${e.status ? '- ' + e.status : ''}`).join('\n')}

Skills:
${SKILLS.map(s => `${s.category}: ${s.items.join(', ')}`).join('\n')}

Case Studies & Research:
${CASE_STUDIES.map(p => `
Title: ${p.title}
Role: ${p.role}
Summary: ${p.summary}
Problem: ${p.details.context}
Methodology: ${p.details.approach.methods.join(', ')}
Key Outcomes: ${p.details.outcome.join(', ')}
`).join('\n')}
`;
const SHARED_SKILLS = [
  "Foundations and modern tooling for the field",
  "Hands-on projects shipped every week",
  "Real-time feedback from working professionals",
  "Capstone project for your portfolio",
  "Career guidance and community network",
  "Verified Flux Campus certificate on completion"
];

const CATEGORY_JOBS = {
  Design: ["Product Designer", "UI/UX Designer", "Design Systems Designer", "UX Researcher"],
  Development: ["Frontend Developer", "Full-Stack Developer", "Mobile Developer", "Software Engineer"],
  AI: ["AI Specialist", "Automation Engineer", "AI Product Manager", "Prompt Engineer"],
  Cybersecurity: ["Security Analyst", "Ethical Hacker", "SOC Analyst", "Security Consultant"],
  Data: ["Data Analyst", "Business Analyst", "BI Analyst", "Insights Specialist"],
  Management: ["Project Manager", "HR Coordinator", "Operations Lead", "Virtual Assistant"],
  Marketing: ["Content Creator", "Social Media Manager", "Copywriter", "Video Editor"],
  Business: ["Entrepreneur", "Business Analyst", "Startup Founder", "Growth Lead"]
};

const CATEGORY_MENTORS = {
  Design: {
    initials: "LM",
    name: "Lara Mensah",
    role: "Senior Product Designer",
    company: "at Google",
    bio: "Designed products used daily by hundreds of thousands. Mentors designers landing their first product roles."
  },
  Development: {
    initials: "KO",
    name: "Kwame Osei",
    role: "Lead Software Engineer",
    company: "at Stripe",
    bio: "Shipped production apps for fintech and SaaS teams. Helps learners build portfolio projects that get interviews."
  },
  AI: {
    initials: "AN",
    name: "Ada Nwosu",
    role: "AI Solutions Lead",
    company: "at Flux Creative",
    bio: "Builds AI workflows for teams across Africa. Teaches practical automation, not theory-only slides."
  },
  Cybersecurity: {
    initials: "JR",
    name: "James Reed",
    role: "Security Operations Lead",
    company: "",
    bio: "Runs incident response and penetration testing engagements. Brings real attack scenarios into every live session."
  },
  Data: {
    initials: "SM",
    name: "Sarah Mensah",
    role: "Senior Data Analyst",
    company: "at Flutterwave",
    bio: "Turns messy data into decisions for growth teams. Coaches analysts on SQL, dashboards, and storytelling."
  },
  Management: {
    initials: "TO",
    name: "Tolu Okonkwo",
    role: "Operations Director",
    company: "",
    bio: "Managed cross-functional teams across remote-first companies. Focuses on tools, systems, and people skills."
  },
  Marketing: {
    initials: "EC",
    name: "Ella Chen",
    role: "Head of Content",
    company: "at a growth agency",
    bio: "Built content engines for brands doing $1M+ in revenue. Teaches creation, distribution, and conversion."
  },
  Business: {
    initials: "DM",
    name: "David Miller",
    role: "Startup Advisor",
    company: "",
    bio: "Helped dozens of founders validate ideas and launch MVPs. Brings operator experience to every cohort."
  }
};

const CATEGORY_MODULES = {
  Design: [
    { title: "Design Fundamentals", description: "Layout, type, color, and visual hierarchy." },
    { title: "Figma Mastery", description: "Components, auto-layout, variables & libraries." },
    { title: "User Research", description: "Interviews, journey maps, and usability testing." },
    { title: "Design Systems", description: "Tokens, scalable components, and documentation." },
    { title: "Prototyping", description: "Interactive flows and micro-interactions." },
    { title: "Portfolio Capstone", description: "A polished end-to-end product case study." }
  ],
  Development: [
    { title: "Core Foundations", description: "Languages, tooling, and version control essentials." },
    { title: "Frontend Craft", description: "Responsive UI, components, and accessibility." },
    { title: "Backend & APIs", description: "Databases, REST APIs, and authentication patterns." },
    { title: "Testing & Quality", description: "Debugging, testing, and code review practices." },
    { title: "Deployment", description: "CI/CD, hosting, and production readiness." },
    { title: "Capstone Build", description: "Ship a full application to your portfolio." }
  ],
  AI: [
    { title: "AI Landscape", description: "Models, tools, and where AI creates real value." },
    { title: "Prompt Craft", description: "Structured prompts for reliable outputs." },
    { title: "Workflow Automation", description: "Chain tools into repeatable systems." },
    { title: "Domain Applications", description: "Apply AI to your field with live builds." },
    { title: "Ethics & Safety", description: "Responsible use, privacy, and verification." },
    { title: "Capstone Project", description: "An AI-powered workflow you can demo." }
  ],
  Cybersecurity: [
    { title: "Security Foundations", description: "Threat models, assets, and attack surfaces." },
    { title: "Network Security", description: "Firewalls, monitoring, and hardening." },
    { title: "Offensive Basics", description: "Recon, scanning, and ethical hacking." },
    { title: "Defensive Ops", description: "Incident response and recovery playbooks." },
    { title: "Cloud Security", description: "Securing modern infrastructure and apps." },
    { title: "Capstone Lab", description: "Documented security assessment project." }
  ],
  Data: [
    { title: "Data Foundations", description: "Types, cleaning, and exploratory analysis." },
    { title: "SQL Mastery", description: "Queries, joins, and aggregations." },
    { title: "Visualization", description: "Charts, dashboards, and storytelling." },
    { title: "Spreadsheet Power", description: "Advanced formulas and pivot workflows." },
    { title: "Business Metrics", description: "KPIs, funnels, and stakeholder reporting." },
    { title: "Capstone Analysis", description: "End-to-end analysis with presentation." }
  ],
  Management: [
    { title: "Core Frameworks", description: "Planning, prioritization, and delivery." },
    { title: "Tools & Systems", description: "Software stacks for remote operations." },
    { title: "Communication", description: "Stakeholders, documentation, and async work." },
    { title: "People Skills", description: "Hiring, feedback, and team coordination." },
    { title: "Process Design", description: "SOPs, workflows, and continuous improvement." },
    { title: "Capstone Project", description: "A real operations or management deliverable." }
  ],
  Marketing: [
    { title: "Strategy Basics", description: "Audience, positioning, and channel fit." },
    { title: "Content Systems", description: "Calendars, formats, and repurposing." },
    { title: "Copy & Messaging", description: "Hooks, CTAs, and conversion copy." },
    { title: "Social & Distribution", description: "Platform tactics and analytics." },
    { title: "Production Skills", description: "Visuals, video, and multimedia craft." },
    { title: "Capstone Campaign", description: "A launch-ready marketing asset pack." }
  ],
  Business: [
    { title: "Ideation", description: "Problems, markets, and validation." },
    { title: "Business Models", description: "Revenue, pricing, and unit economics." },
    { title: "Go-to-Market", description: "Launch plans and early traction." },
    { title: "Operations", description: "Systems for solo and small teams." },
    { title: "Funding Basics", description: "Bootstrapping, grants, and pitch prep." },
    { title: "Capstone Venture", description: "A documented business case or MVP plan." }
  ]
};

const AUDIENCE = [
  "Ambitious beginners",
  "Professionals pivoting careers",
  "Founders learning to build"
];

export function getCourseDetailContent(course) {
  const category = course.category;
  const modules = (CATEGORY_MODULES[category] || CATEGORY_MODULES.Development).map(
    (module, index) => ({
      number: String(index + 1).padStart(2, "0"),
      ...module
    })
  );

  return {
    longDescription: `Build job-ready skills in ${course.title}. ${course.description} Every cohort is live, project-based, and taught by practitioners — not pre-recorded lectures.`,
    effort: "6–8 hrs / week",
    format: "Live cohort",
    cohortSize: "20–40 students",
    startDate: "Next cohort — July 2026",
    skills: SHARED_SKILLS,
    modules,
    jobs: CATEGORY_JOBS[category] || CATEGORY_JOBS.Development,
    mentor: CATEGORY_MENTORS[category] || CATEGORY_MENTORS.Development,
    audience: AUDIENCE
  };
}

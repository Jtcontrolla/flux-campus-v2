/** Per-slug course detail content — source of truth for detail pages */

function mod(title, topics) {
  return { title, topics };
}

function withNumbers(modules) {
  return modules.map((module, index) => ({
    number: String(index + 1).padStart(2, "0"),
    ...module,
    description: module.topics.join(" · ")
  }));
}

function course(data) {
  return {
    effort: "6–8 hrs / week",
    format: "Live Cohort",
    cohortSize: "20–40 Students",
    ...data,
    modules: withNumbers(data.modules)
  };
}

export const COURSE_CONTENT_BY_SLUG = {
  "ui-ux-design": course({
    longDescription:
      "Learn how to design intuitive digital experiences that users love. Master user research, wireframing, prototyping, visual design, and usability testing while building real-world projects for your portfolio.",
    price: "₦5,000 / Week",
    skills: [
      "User Research & Personas",
      "Wireframing & User Flows",
      "High-Fidelity UI Design in Figma",
      "Interactive Prototyping",
      "Design Systems & Components",
      "Portfolio Case Study Creation"
    ],
    modules: [
      mod("Introduction to UI/UX Design", ["Design thinking", "UX process", "Digital product fundamentals"]),
      mod("User Research", ["Interviews", "Surveys", "Personas", "Customer Journey Maps"]),
      mod("Wireframing & Information Architecture", ["User flows", "Low-fidelity wireframes", "Navigation systems"]),
      mod("UI Design", ["Typography", "Color", "Layout", "Auto Layout", "Components"]),
      mod("Prototyping & Usability Testing", ["Interactive prototypes", "User testing", "Design improvements"]),
      mod("Design Systems & Portfolio", ["Components", "Documentation", "Case study creation", "Portfolio presentation"])
    ],
    jobs: ["UI Designer", "UX Designer", "Product Designer", "Design Systems Designer"],
    mentorBio:
      "Experienced UI/UX professionals with real-world product design experience working on startups and business products.",
    audience: ["Complete Beginners", "Career Switchers", "Aspiring Product Designers"],
    cta: {
      headline: "Ready to Become a UI/UX Designer?",
      body: "Learn from experienced mentors, build real projects, and graduate with a portfolio that helps you land opportunities."
    }
  }),

  "product-design": course({
    longDescription:
      "Master the complete product design process—from identifying user problems to designing scalable digital products. Learn UX strategy, UI design, product thinking, collaboration, and portfolio development.",
    price: "₦6,000 / Week",
    skills: [
      "Product Thinking",
      "UX Strategy & Research",
      "UI Design Systems",
      "Product Roadmapping",
      "Cross-functional Collaboration",
      "Complete Product Case Studies"
    ],
    modules: [
      mod("Product Thinking", ["Understanding products", "Product lifecycle", "Problem solving"]),
      mod("Research & Product Discovery", ["Market research", "Competitive analysis", "User interviews"]),
      mod("UX & Interaction Design", ["User journeys", "Wireframes", "Information architecture"]),
      mod("Visual Design & Design Systems", ["Components", "Design tokens", "Responsive design"]),
      mod("Working with Developers", ["Design handoff", "Product documentation", "Agile workflow"]),
      mod("Portfolio & Capstone", ["Product redesign", "Startup project", "Case study presentation"])
    ],
    jobs: ["Product Designer", "UX Designer", "Product Design Intern", "Design Systems Designer"],
    mentorBio:
      "Senior Product Designers with experience designing products used by startups and growing businesses.",
    audience: ["UI/UX Designers", "Startup Founders", "Professionals Transitioning into Product Design"],
    cta: {
      headline: "Design Products That Solve Real Problems",
      body: "Build practical product design skills through hands-on projects, mentorship, and real-world collaboration."
    }
  }),

  "graphic-design": course({
    longDescription:
      "Learn the principles of modern graphic design and create compelling visual identities for brands across digital and print media. Build a professional portfolio while mastering industry-standard design tools.",
    price: "₦4,000 / Week",
    skills: [
      "Branding & Visual Identity",
      "Typography & Layout Design",
      "Social Media Design",
      "Print Design",
      "Adobe Photoshop & Illustrator",
      "Portfolio Development"
    ],
    modules: [
      mod("Graphic Design Fundamentals", ["Design principles", "Color theory", "Typography"]),
      mod("Adobe Photoshop", ["Image editing", "Compositing", "Mockups"]),
      mod("Adobe Illustrator", ["Vector illustration", "Logo creation", "Icon design"]),
      mod("Brand Identity Design", ["Logo systems", "Brand guidelines", "Marketing assets"]),
      mod("Social Media & Marketing Design", ["Instagram", "LinkedIn", "Facebook", "Campaign creatives"]),
      mod("Portfolio Project", ["Brand identity project", "Client presentation", "Portfolio review"])
    ],
    jobs: ["Graphic Designer", "Brand Designer", "Social Media Designer", "Visual Designer"],
    mentorBio:
      "Professional graphic designers with experience building brands, marketing campaigns, and digital assets for businesses.",
    audience: ["Beginners", "Business Owners", "Aspiring Brand Designers"],
    cta: {
      headline: "Turn Your Creativity Into a Professional Design Career",
      body: "Learn industry-standard tools, work on real design projects, and graduate with a portfolio that showcases your skills."
    }
  }),

  "frontend-development": course({
    longDescription:
      "Learn how to build fast, responsive, and modern websites and web applications using HTML, CSS, JavaScript, React, and Next.js. Gain practical experience by developing real-world projects that showcase your frontend engineering skills.",
    price: "₦6,000 / Week",
    skills: [
      "HTML5 & Semantic Markup",
      "CSS3, Flexbox & Grid",
      "JavaScript (ES6+)",
      "React & Next.js",
      "API Integration",
      "Responsive Web Development"
    ],
    modules: [
      mod("HTML & CSS Fundamentals", ["Semantic HTML", "Responsive layouts", "CSS Flexbox & Grid"]),
      mod("JavaScript Essentials", ["Variables", "Functions", "DOM Manipulation", "ES6+"]),
      mod("React Fundamentals", ["Components", "Props", "State", "Hooks"]),
      mod("Next.js & APIs", ["Routing", "API Integration", "Authentication", "Deployment"]),
      mod("Advanced Frontend", ["Performance Optimization", "Animations", "Git & GitHub"]),
      mod("Capstone Project", ["Build and deploy a complete responsive web application"])
    ],
    jobs: ["Frontend Developer", "React Developer", "Web Developer", "JavaScript Developer"],
    mentorBio: "Experienced software engineers actively building production-ready web applications.",
    audience: ["Complete Beginners", "Aspiring Frontend Developers", "Career Switchers"],
    cta: {
      headline: "Become a Frontend Developer",
      body: "Learn by building real-world applications with modern frontend technologies and industry best practices."
    }
  }),

  "web-development": course({
    longDescription:
      "Master both frontend and backend development to build complete web applications from scratch. Learn modern frameworks, databases, authentication, APIs, deployment, and collaborative development workflows.",
    price: "₦7,000 / Week",
    skills: [
      "Frontend Development",
      "Backend Development",
      "Database Design",
      "REST APIs",
      "Authentication & Security",
      "Deployment & DevOps Basics"
    ],
    modules: [
      mod("Frontend Fundamentals", ["HTML", "CSS", "JavaScript", "React"]),
      mod("Backend Development", ["Node.js", "Express.js", "Server Architecture"]),
      mod("Databases", ["MongoDB", "SQL Basics", "Data Modeling"]),
      mod("Authentication & APIs", ["JWT", "REST APIs", "File Uploads"]),
      mod("Deployment & Collaboration", ["Git", "GitHub", "Vercel", "Render"]),
      mod("Full Stack Capstone", ["Build and deploy a production-ready web application"])
    ],
    jobs: ["Full Stack Developer", "Backend Developer", "Web Developer", "Software Engineer"],
    mentorBio:
      "Industry professionals with experience building scalable web applications for startups and businesses.",
    audience: ["Beginners", "Frontend Developers looking to go Full Stack", "Entrepreneurs building web products"],
    cta: {
      headline: "Build Complete Web Applications From Scratch",
      body: "Master the skills needed to design, develop, and deploy modern web applications."
    }
  }),

  "mobile-app-development": course({
    longDescription:
      "Learn to design, build, and publish modern Android and iOS applications using industry-standard tools and frameworks. Develop real mobile apps while understanding mobile UI, APIs, authentication, and app deployment.",
    price: "₦7,000 / Week",
    skills: [
      "Mobile UI Development",
      "Flutter or React Native",
      "API Integration",
      "Authentication",
      "State Management",
      "App Deployment"
    ],
    modules: [
      mod("Mobile Development Fundamentals", ["Mobile architecture", "UI principles", "Development environment"]),
      mod("Building Interfaces", ["Widgets", "Navigation", "Responsive layouts"]),
      mod("State Management", ["App state", "Local storage", "Data flow"]),
      mod("Backend Integration", ["APIs", "Authentication", "Firebase"]),
      mod("Testing & Optimization", ["Debugging", "Performance", "App security"]),
      mod("Publish Your App", ["Play Store", "App Store", "Final Capstone Project"])
    ],
    jobs: ["Mobile App Developer", "Flutter Developer", "React Native Developer", "Software Engineer"],
    mentorBio:
      "Experienced mobile engineers building high-performance applications for Android and iOS platforms.",
    audience: ["Beginners", "Web Developers expanding into mobile", "Entrepreneurs building mobile products"],
    cta: {
      headline: "Build Mobile Apps Used by Real People",
      body: "Learn to create modern mobile applications from idea to deployment with hands-on projects and expert mentorship."
    }
  }),

  "ai-and-automation": course({
    longDescription:
      "Discover how to leverage Artificial Intelligence and automation tools to streamline workflows, eliminate repetitive tasks, and improve productivity. Learn to build AI-powered systems for businesses and personal use without requiring advanced programming experience.",
    price: "₦6,000 / Week",
    skills: [
      "AI Fundamentals",
      "Workflow Automation",
      "No-Code & Low-Code Automation",
      "AI Productivity Tools",
      "Business Process Automation",
      "AI-Powered Workflows"
    ],
    modules: [
      mod("Introduction to AI", ["Understanding AI", "Machine Learning Basics", "AI Applications"]),
      mod("AI Productivity Tools", ["ChatGPT", "Claude", "Gemini", "Microsoft Copilot"]),
      mod("Automation Platforms", ["Zapier", "Make (Integromat)", "n8n", "AI Agents"]),
      mod("Business Automation", ["Lead generation", "CRM automation", "Email automation", "Customer support"]),
      mod("Building AI Workflows", ["Multi-step automation", "AI assistants", "Business integrations"]),
      mod("Capstone Project", ["Build an automated AI workflow for a real business use case"])
    ],
    jobs: ["AI Automation Specialist", "Automation Consultant", "AI Operations Assistant", "Workflow Automation Specialist"],
    mentorBio:
      "Industry professionals experienced in implementing AI solutions and workflow automation for startups and businesses.",
    audience: ["Entrepreneurs", "Professionals", "Business Owners"],
    cta: {
      headline: "Work Smarter with AI",
      body: "Master AI tools and automation systems to increase productivity and solve real business challenges."
    }
  }),

  "ai-prompt-engineering": course({
    longDescription:
      "Master the art of communicating with AI. Learn advanced prompting techniques to generate high-quality content, automate workflows, solve complex problems, and maximize productivity using today's leading AI models.",
    price: "₦5,000 / Week",
    skills: [
      "Prompt Engineering Fundamentals",
      "Advanced Prompt Frameworks",
      "AI Content Generation",
      "AI Research Techniques",
      "AI Workflow Design",
      "Prompt Optimization"
    ],
    modules: [
      mod("Introduction to Prompt Engineering", ["AI Models", "Prompt Anatomy", "Best Practices"]),
      mod("Writing Effective Prompts", ["Role prompting", "Context engineering", "Chain-of-thought techniques"]),
      mod("Business Applications", ["Marketing", "Coding", "Research", "Education"]),
      mod("Advanced Prompting", ["Multi-step prompting", "AI agents", "Memory", "Automation"]),
      mod("Building Prompt Libraries", ["Documentation", "Templates", "Team workflows"]),
      mod("Final Project", ["Develop an AI-powered prompt system for a real-world business scenario"])
    ],
    jobs: ["AI Prompt Engineer", "AI Consultant", "AI Content Strategist", "AI Productivity Specialist"],
    mentorBio:
      "Experienced AI practitioners helping individuals and businesses integrate AI into their daily workflows.",
    audience: ["Students", "Content Creators", "Professionals"],
    cta: {
      headline: "Learn the Language of AI",
      body: "Unlock the full potential of AI by mastering the skills behind effective prompting and intelligent automation."
    }
  }),

  "ai-in-development": course({
    longDescription:
      "Learn how to use AI to accelerate software development. From code generation and debugging to documentation, testing, and deployment, discover how modern developers build faster and more efficiently with AI-powered tools.",
    price: "₦6,000 / Week",
    skills: [
      "AI-Assisted Coding",
      "AI Debugging",
      "Code Optimization",
      "AI Testing Tools",
      "Documentation Automation",
      "Developer Productivity"
    ],
    modules: [
      mod("AI for Developers", ["Modern AI coding assistants", "Development workflows"]),
      mod("Code Generation", ["GitHub Copilot", "Cursor", "ChatGPT", "Claude"]),
      mod("Debugging with AI", ["Error analysis", "Performance optimization", "Refactoring"]),
      mod("Testing & Documentation", ["Test generation", "Technical documentation", "API documentation"]),
      mod("Building AI-Powered Applications", ["AI APIs", "LLM integrations", "AI features"]),
      mod("Capstone Project", ["Build a software application enhanced with AI-powered functionality"])
    ],
    jobs: ["AI Software Developer", "Full Stack Developer", "Software Engineer", "AI Application Developer"],
    mentorBio:
      "Experienced software engineers using AI to build faster, smarter, and more scalable applications.",
    audience: ["Software Developers", "Computer Science Students", "Frontend & Backend Developers"],
    cta: {
      headline: "Build Software Faster with AI",
      body: "Learn how modern developers use AI to write better code, automate repetitive tasks, and build intelligent applications."
    }
  }),

  "ai-in-design": course({
    longDescription:
      "Learn how to use AI to enhance your creative workflow. Discover how professional designers leverage AI for ideation, UI design, branding, image generation, content creation, and productivity while maintaining originality and creativity.",
    price: "₦5,000 / Week",
    skills: [
      "AI-Assisted UI/UX Design",
      "AI Image Generation",
      "Branding with AI",
      "AI Design Workflows",
      "Creative Prompt Engineering",
      "Design Productivity"
    ],
    modules: [
      mod("Introduction to AI for Designers", ["Understanding Generative AI", "AI Ethics", "Design Opportunities"]),
      mod("AI Design Tools", ["ChatGPT", "Midjourney", "Adobe Firefly", "Figma AI"]),
      mod("Branding & Visual Design", ["Logo concepts", "Moodboards", "Style exploration", "Marketing assets"]),
      mod("UI/UX with AI", ["Wireframes", "User flows", "Components", "Prototyping"]),
      mod("Building AI Design Workflows", ["Automation", "Asset generation", "Collaboration"]),
      mod("Capstone Project", ["Design a complete AI-assisted digital product and present a professional case study"])
    ],
    jobs: ["AI Design Specialist", "Product Designer", "Brand Designer", "Creative Designer"],
    mentorBio:
      "Experienced designers using AI to build modern brands, digital products, and creative assets.",
    audience: ["Designers", "Creative Professionals", "Content Creators"],
    cta: {
      headline: "Design Faster. Create Smarter.",
      body: "Master AI-powered design workflows and become a more efficient, creative, and future-ready designer."
    }
  }),

  "ai-influencer-social-media-management": course({
    longDescription:
      "Learn how to build AI-powered personal brands, manage social media accounts, create engaging content, and automate content production using today's leading AI tools.",
    price: "₦5,000 / Week",
    skills: [
      "AI Content Creation",
      "Social Media Strategy",
      "Personal Branding",
      "Content Automation",
      "Audience Growth",
      "Analytics & Performance Tracking"
    ],
    modules: [
      mod("Social Media Fundamentals", ["Platforms", "Algorithms", "Content Strategy"]),
      mod("AI Content Creation", ["AI Writing", "AI Images", "AI Video", "Caption Generation"]),
      mod("Building Your Personal Brand", ["Positioning", "Storytelling", "Audience Building"]),
      mod("Automation & Scheduling", ["Buffer", "Metricool", "AI Scheduling Tools"]),
      mod("Growth & Monetization", ["Engagement", "Partnerships", "Digital Products"]),
      mod("Capstone Project", ["Launch and manage an AI-powered social media campaign"])
    ],
    jobs: ["Social Media Manager", "AI Content Strategist", "Personal Brand Manager", "Digital Marketing Specialist"],
    mentorBio:
      "Industry professionals helping brands and creators leverage AI for content creation and audience growth.",
    audience: ["Creators", "Entrepreneurs", "Marketing Professionals"],
    cta: {
      headline: "Grow Faster with AI",
      body: "Build, automate, and scale your online presence using AI-powered social media strategies."
    }
  }),

  cybersecurity: course({
    longDescription:
      "Build a strong foundation in cybersecurity by learning how to identify vulnerabilities, protect digital systems, secure networks, and respond to cyber threats using industry-standard tools and best practices.",
    price: "₦7,000 / Week",
    skills: [
      "Cybersecurity Fundamentals",
      "Network Security",
      "Ethical Hacking Basics",
      "Threat Detection",
      "Security Operations",
      "Risk Assessment"
    ],
    modules: [
      mod("Cybersecurity Foundations", ["Threat landscape", "Security principles", "Cyber hygiene"]),
      mod("Networking & System Security", ["TCP/IP", "Firewalls", "Operating Systems"]),
      mod("Ethical Hacking", ["Reconnaissance", "Vulnerability Assessment", "Penetration Testing Basics"]),
      mod("Security Monitoring", ["Incident Response", "SIEM", "Log Analysis"]),
      mod("Cloud & Application Security", ["Secure Development", "Identity Management", "Cloud Security"]),
      mod("Capstone Project", ["Conduct a security assessment and present mitigation strategies for a real-world environment"])
    ],
    jobs: ["Cybersecurity Analyst", "SOC Analyst", "Information Security Analyst", "Junior Penetration Tester"],
    mentorBio:
      "Cybersecurity professionals with hands-on experience in securing systems, responding to threats, and implementing enterprise security solutions.",
    audience: ["Beginners", "IT Professionals", "Aspiring Cybersecurity Analysts"],
    cta: {
      headline: "Protect the Digital World",
      body: "Develop practical cybersecurity skills through hands-on labs, real-world scenarios, and expert mentorship."
    }
  }),

  "data-analysis": course({
    longDescription:
      "Learn how to collect, clean, analyze, and visualize data to uncover insights that drive better business decisions. Master industry-standard tools and work on real datasets to build a professional portfolio.",
    price: "₦6,000 / Week",
    skills: [
      "Microsoft Excel",
      "SQL for Data Analysis",
      "Power BI & Tableau",
      "Python for Data Analysis",
      "Data Cleaning & Visualization",
      "Business Intelligence & Reporting"
    ],
    modules: [
      mod("Data Analysis Fundamentals", ["Understanding data", "Types of data", "Data lifecycle"]),
      mod("Excel for Data Analysis", ["Formulas", "Pivot Tables", "Dashboards", "Charts"]),
      mod("SQL & Databases", ["Database fundamentals", "Queries", "Joins", "Data extraction"]),
      mod("Python for Analytics", ["Pandas", "NumPy", "Data cleaning", "Exploratory analysis"]),
      mod("Data Visualization", ["Power BI", "Tableau", "Interactive dashboards", "Storytelling with data"]),
      mod("Capstone Project", ["Analyze a real business dataset and present actionable insights"])
    ],
    jobs: ["Data Analyst", "Business Intelligence Analyst", "Reporting Analyst", "Junior Data Scientist"],
    mentorBio:
      "Experienced data professionals helping organizations make informed decisions through analytics and visualization.",
    audience: ["Beginners", "Business Professionals", "Aspiring Data Analysts"],
    cta: {
      headline: "Turn Data Into Decisions",
      body: "Learn the analytical skills employers value and build dashboards that tell compelling business stories."
    }
  }),

  "project-management": course({
    longDescription:
      "Master the principles, tools, and methodologies needed to successfully plan, execute, and deliver projects. Learn Agile, Scrum, risk management, stakeholder communication, and leadership through practical projects.",
    price: "₦5,000 / Week",
    skills: [
      "Agile & Scrum",
      "Project Planning",
      "Risk Management",
      "Team Leadership",
      "Stakeholder Communication",
      "Project Documentation"
    ],
    modules: [
      mod("Project Management Fundamentals", ["Project lifecycle", "Roles & responsibilities", "Project initiation"]),
      mod("Planning & Scheduling", ["Work Breakdown Structure", "Gantt Charts", "Resource planning"]),
      mod("Agile & Scrum", ["Scrum framework", "Sprint planning", "Daily standups", "Retrospectives"]),
      mod("Managing Teams", ["Leadership", "Communication", "Conflict resolution", "Stakeholder management"]),
      mod("Risk & Quality Management", ["Risk identification", "Mitigation strategies", "Quality assurance"]),
      mod("Capstone Project", ["Plan and manage a complete project from initiation to delivery using Agile methodologies"])
    ],
    jobs: ["Project Manager", "Scrum Master", "Project Coordinator", "Operations Manager"],
    mentorBio:
      "Experienced project managers who have successfully led cross-functional teams and delivered technology projects.",
    audience: ["Aspiring Project Managers", "Team Leads", "Professionals Transitioning into Management"],
    cta: {
      headline: "Lead Teams. Deliver Results.",
      body: "Develop the leadership, planning, and execution skills needed to manage successful projects."
    }
  }),

  "human-resource": course({
    longDescription:
      "Learn modern Human Resource practices, from recruitment and onboarding to employee engagement, performance management, and workplace culture. Gain practical skills needed to support and grow successful organizations.",
    price: "₦4,500 / Week",
    skills: [
      "Recruitment & Talent Acquisition",
      "Employee Onboarding",
      "Performance Management",
      "HR Policies & Compliance",
      "Workplace Communication",
      "People Management"
    ],
    modules: [
      mod("Introduction to Human Resources", ["HR roles", "Organizational structure", "Workplace ethics"]),
      mod("Recruitment & Hiring", ["Job descriptions", "Candidate sourcing", "Interview techniques"]),
      mod("Employee Management", ["Onboarding", "Performance reviews", "Employee engagement"]),
      mod("HR Operations", ["Documentation", "Policies", "Compliance", "Payroll basics"]),
      mod("Leadership & Workplace Culture", ["Communication", "Conflict resolution", "Team development"]),
      mod("Capstone Project", ["Design and implement a complete HR process for a growing organization"])
    ],
    jobs: ["HR Officer", "Talent Acquisition Specialist", "HR Coordinator", "People Operations Associate"],
    mentorBio:
      "Experienced HR professionals with expertise in talent management, organizational development, and people operations.",
    audience: ["Beginners", "Aspiring HR Professionals", "Business Owners & Team Leads"],
    cta: {
      headline: "Build High-Performing Teams",
      body: "Learn the skills to recruit, develop, and support people while creating thriving workplace cultures."
    }
  }),

  "virtual-assistance": course({
    longDescription:
      "Learn the skills needed to become a highly efficient Virtual Assistant. Master administrative support, communication, scheduling, client management, productivity tools, and business operations while working remotely with clients worldwide.",
    price: "₦4,500 / Week",
    skills: [
      "Administrative Support",
      "Calendar & Email Management",
      "Client Communication",
      "Google Workspace & Microsoft Office",
      "Project & Task Management",
      "Remote Work Best Practices"
    ],
    modules: [
      mod("Introduction to Virtual Assistance", ["Roles & responsibilities", "Remote work fundamentals", "Professional communication"]),
      mod("Administrative Skills", ["Email management", "Scheduling", "Documentation", "File organization"]),
      mod("Productivity Tools", ["Google Workspace", "Microsoft Office", "Notion", "Slack", "Trello"]),
      mod("Client Management", ["Customer support", "CRM basics", "Meeting coordination"]),
      mod("Business Operations", ["SOPs", "Time management", "Confidentiality", "Workflow optimization"]),
      mod("Capstone Project", ["Simulate working as a Virtual Assistant for a real business"])
    ],
    jobs: ["Virtual Assistant", "Executive Assistant", "Administrative Assistant", "Operations Assistant"],
    mentorBio:
      "Experienced Virtual Assistants and operations professionals working with startups and global clients.",
    audience: ["Beginners", "Freelancers", "Remote Job Seekers"],
    cta: {
      headline: "Launch Your Remote Career",
      body: "Develop practical administrative and communication skills to work confidently with clients anywhere in the world."
    }
  }),

  "marketing-content": course({
    longDescription:
      "Learn how to attract, engage, and convert audiences through strategic marketing and compelling content. Master digital marketing, content strategy, branding, SEO, email marketing, and campaign execution.",
    price: "₦5,500 / Week",
    skills: [
      "Digital Marketing Strategy",
      "Content Marketing",
      "SEO Fundamentals",
      "Email Marketing",
      "Marketing Analytics",
      "Brand Positioning"
    ],
    modules: [
      mod("Marketing Fundamentals", ["Consumer behavior", "Branding", "Marketing strategy"]),
      mod("Content Marketing", ["Content planning", "Storytelling", "Editorial calendars"]),
      mod("Digital Marketing", ["Social media", "Email marketing", "Search marketing"]),
      mod("SEO & Analytics", ["Keyword research", "Google Analytics", "Performance tracking"]),
      mod("Campaign Execution", ["Marketing funnels", "Lead generation", "Conversion optimization"]),
      mod("Capstone Project", ["Develop and execute a complete marketing campaign for a real business"])
    ],
    jobs: ["Digital Marketer", "Content Marketer", "Marketing Executive", "Growth Marketer"],
    mentorBio:
      "Marketing professionals with experience helping startups and businesses grow through digital marketing and content strategy.",
    audience: ["Entrepreneurs", "Marketing Beginners", "Business Owners"],
    cta: {
      headline: "Market Smarter. Grow Faster.",
      body: "Learn how to build marketing campaigns that drive awareness, engagement, and business growth."
    }
  }),

  "social-media-management": course({
    longDescription:
      "Master the skills to plan, create, manage, and grow social media accounts for brands and businesses. Learn content strategy, audience engagement, analytics, advertising, and platform management using today's leading social platforms.",
    price: "₦5,000 / Week",
    skills: [
      "Social Media Strategy",
      "Content Planning",
      "Community Management",
      "Social Media Analytics",
      "Paid Advertising Basics",
      "Brand Growth"
    ],
    modules: [
      mod("Social Media Foundations", ["Platform overview", "Audience behavior", "Content strategy"]),
      mod("Content Planning", ["Content calendars", "Creative planning", "Scheduling tools"]),
      mod("Community Management", ["Audience engagement", "Customer support", "Brand communication"]),
      mod("Analytics & Advertising", ["Insights", "KPIs", "Meta Ads basics", "Campaign optimization"]),
      mod("Building a Personal Brand", ["Growth strategies", "Influencer marketing", "Portfolio development"]),
      mod("Capstone Project", ["Manage and grow a real or simulated social media account with measurable results"])
    ],
    jobs: ["Social Media Manager", "Community Manager", "Digital Marketing Executive", "Brand Manager"],
    mentorBio:
      "Experienced social media strategists and digital marketers managing brands across multiple platforms.",
    audience: ["Creators", "Entrepreneurs", "Aspiring Social Media Managers"],
    cta: {
      headline: "Build Brands That People Follow",
      body: "Learn how to create engaging content, grow online communities, and manage successful social media accounts."
    }
  }),

  "content-creation": course({
    longDescription:
      "Learn how to create engaging digital content that captures attention, builds communities, and drives results. Master storytelling, visual content, short-form videos, and content strategies for today's leading social media platforms.",
    price: "₦5,000 / Week",
    skills: [
      "Content Strategy",
      "Storytelling",
      "Short-form Video Creation",
      "Visual Content Production",
      "Personal Branding",
      "Content Planning"
    ],
    modules: [
      mod("Content Creation Fundamentals", ["Understanding content", "Audience research", "Content pillars"]),
      mod("Storytelling & Creative Writing", ["Hooks", "Scripts", "Story structures", "Audience engagement"]),
      mod("Visual Content Production", ["Photography", "Video basics", "Canva", "AI tools"]),
      mod("Platform-Specific Content", ["Instagram", "TikTok", "LinkedIn", "YouTube", "Facebook"]),
      mod("Content Planning & Analytics", ["Content calendars", "Scheduling", "Performance analysis"]),
      mod("Capstone Project", ["Plan, create, and publish a complete content campaign for a personal brand or business"])
    ],
    jobs: ["Content Creator", "Digital Creator", "Brand Content Specialist", "Creative Strategist"],
    mentorBio:
      "Professional content creators and digital marketers with experience growing brands across multiple platforms.",
    audience: ["Beginners", "Entrepreneurs", "Aspiring Content Creators"],
    cta: {
      headline: "Create Content That Captivates",
      body: "Turn your creativity into a valuable digital skill by producing content that informs, entertains, and inspires."
    }
  }),

  "content-writing": course({
    longDescription:
      "Master the art of writing compelling digital content for blogs, websites, newsletters, and businesses. Learn research, SEO writing, storytelling, and content strategy while building a portfolio of publishable work.",
    price: "₦4,500 / Week",
    skills: [
      "Blog Writing",
      "SEO Writing",
      "Research Techniques",
      "Content Strategy",
      "Editing & Proofreading",
      "AI-Assisted Writing"
    ],
    modules: [
      mod("Introduction to Content Writing", ["Types of content", "Writing principles", "Audience research"]),
      mod("Research & SEO", ["Keyword research", "Search intent", "SEO fundamentals"]),
      mod("Writing High-Quality Content", ["Blog posts", "Website content", "Long-form articles"]),
      mod("Editing & Optimization", ["Proofreading", "Readability", "Formatting", "AI writing tools"]),
      mod("Content Strategy", ["Editorial planning", "Content calendars", "Performance measurement"]),
      mod("Capstone Project", ["Write and publish a portfolio of professional articles optimized for digital platforms"])
    ],
    jobs: ["Content Writer", "SEO Content Writer", "Blog Writer", "Digital Content Specialist"],
    mentorBio:
      "Experienced writers and content strategists helping businesses grow through high-quality digital content.",
    audience: ["Beginners", "Freelancers", "Marketing Professionals"],
    cta: {
      headline: "Write Content That Delivers Results",
      body: "Learn to create engaging, SEO-friendly content that attracts audiences and supports business growth."
    }
  }),

  copywriting: course({
    longDescription:
      "Learn how to write persuasive copy that sells products, generates leads, and drives action. Master the psychology of marketing, persuasive writing, sales funnels, email campaigns, and high-converting advertisements.",
    price: "₦5,000 / Week",
    skills: [
      "Sales Copywriting",
      "Email Marketing",
      "Landing Page Copy",
      "Ad Copy Creation",
      "Persuasive Writing",
      "Conversion Optimization"
    ],
    modules: [
      mod("Copywriting Fundamentals", ["Consumer psychology", "Writing frameworks", "Understanding audiences"]),
      mod("Sales Copy", ["Landing pages", "Product descriptions", "Sales letters"]),
      mod("Digital Marketing Copy", ["Email campaigns", "Social media ads", "Google Ads", "Meta Ads"]),
      mod("Storytelling & Brand Voice", ["Emotional triggers", "Brand messaging", "Calls-to-action"]),
      mod("Optimization & Testing", ["A/B testing", "Conversion analysis", "Performance improvement"]),
      mod("Capstone Project", ["Develop a complete marketing campaign with high-converting copy for a real business"])
    ],
    jobs: ["Copywriter", "Sales Copywriter", "Email Marketing Specialist", "Conversion Copywriter"],
    mentorBio:
      "Professional copywriters and marketing experts with experience creating campaigns that generate measurable business results.",
    audience: ["Entrepreneurs", "Marketing Professionals", "Freelance Writers"],
    cta: {
      headline: "Write Words That Sell",
      body: "Learn persuasive writing techniques that help businesses attract customers, increase conversions, and grow revenue."
    }
  }),

  "video-editing": course({
    longDescription:
      "Learn how to transform raw footage into engaging, professional-quality videos for YouTube, social media, businesses, and brands. Master storytelling, editing techniques, motion graphics, sound design, and color grading using industry-standard software.",
    price: "₦5,500 / Week",
    skills: [
      "Professional Video Editing",
      "Storytelling Through Video",
      "Motion Graphics",
      "Audio Editing & Sound Design",
      "Color Correction & Grading",
      "Content Optimization for Social Media"
    ],
    modules: [
      mod("Video Editing Fundamentals", ["Editing principles", "File management", "Storytelling through video"]),
      mod("Editing Software", ["Adobe Premiere Pro", "DaVinci Resolve", "CapCut", "Workflow setup"]),
      mod("Motion Graphics & Effects", ["Transitions", "Text animation", "Basic visual effects"]),
      mod("Audio & Color", ["Audio cleanup", "Sound effects", "Color correction", "Color grading"]),
      mod("Editing for Different Platforms", ["YouTube", "Instagram", "TikTok", "Facebook", "LinkedIn"]),
      mod("Capstone Project", ["Produce a complete promotional or storytelling video from planning to final export"])
    ],
    jobs: ["Video Editor", "Content Editor", "Multimedia Editor", "Social Media Video Editor"],
    mentorBio:
      "Professional video editors with experience producing content for businesses, brands, and digital creators.",
    audience: ["Beginners", "Content Creators", "Aspiring Video Editors"],
    cta: {
      headline: "Bring Stories to Life Through Video",
      body: "Learn professional editing techniques and build a portfolio that showcases your creativity and technical skills."
    }
  }),

  "faceless-youtube-automation": course({
    longDescription:
      "Build and scale profitable YouTube channels without appearing on camera. Learn niche research, AI-assisted scripting, voice generation, video production, YouTube SEO, monetization, and automation systems that help you create consistent content efficiently.",
    price: "₦6,000 / Week",
    skills: [
      "YouTube Channel Strategy",
      "AI Script Writing",
      "AI Voiceover Production",
      "Faceless Video Creation",
      "YouTube SEO",
      "Channel Monetization & Automation"
    ],
    modules: [
      mod("Introduction to YouTube Automation", ["How YouTube works", "Choosing profitable niches", "Understanding the algorithm"]),
      mod("Content Planning", ["Topic research", "AI-assisted scripting", "Content calendars"]),
      mod("Video Production", ["AI voiceovers", "Stock footage", "Video editing", "Thumbnail design"]),
      mod("Channel Growth", ["YouTube SEO", "Titles", "Descriptions", "Audience retention", "Analytics"]),
      mod("Automation & Monetization", ["Outsourcing", "AI workflows", "Revenue streams", "Scaling multiple channels"]),
      mod("Capstone Project", ["Launch and optimize a complete faceless YouTube channel with an automated content workflow"])
    ],
    jobs: ["YouTube Content Creator", "YouTube Channel Manager", "Content Automation Specialist", "Digital Content Entrepreneur"],
    mentorBio:
      "Experienced YouTube strategists and digital entrepreneurs who have built and managed successful content channels using AI and automation.",
    audience: ["Content Creators", "Entrepreneurs", "Anyone looking to build an online income through YouTube"],
    cta: {
      headline: "Build a YouTube Business Without Showing Your Face",
      body: "Learn how to create, automate, and grow profitable YouTube channels using AI-powered tools and proven content strategies."
    }
  })
};

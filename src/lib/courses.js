export const CATEGORIES = [
  "All",
  "AI",
  "Design",
  "Development",
  "Marketing",
  "Business",
  "Management",
  "Cybersecurity",
  "Data"
];

export const MOBILE_CATEGORY_ROWS = [
  ["All", "AI", "Design", "Development"],
  ["Marketing", "Business", "Management"],
  ["Cybersecurity", "Data"]
];

export const LEVELS = ["All", "Beginner", "Intermediate", "Advanced"];

export const CATEGORY_STYLES = {
  AI: "bg-[#EDE9FE] text-[#7C3AED]",
  Design: "bg-[#FCE7F3] text-[#DB2777]",
  Development: "bg-[#DBEAFE] text-[#2563EB]",
  Marketing: "bg-[#FFEDD5] text-[#EA580C]",
  Business: "bg-[#D1FAE5] text-[#059669]",
  Management: "bg-[#E0E7FF] text-[#4338CA]",
  Cybersecurity: "bg-[#FEE2E2] text-[#DC2626]",
  Data: "bg-[#CFFAFE] text-[#0891B2]"
};

export const COURSES = [
  {
    slug: "ui-ux-design",
    title: "UI/UX Design",
    category: "Design",
    level: "Beginner",
    duration: "12 weeks",
    description:
      "Learn how to design intuitive digital experiences that users love. Master user research, wireframing, prototyping, visual design, and usability testing while building real-world projects for your portfolio."
  },
  {
    slug: "product-design",
    title: "Product Design",
    category: "Design",
    level: "Intermediate",
    duration: "16 weeks",
    description:
      "Master the complete product design process—from identifying user problems to designing scalable digital products. Learn UX strategy, UI design, product thinking, collaboration, and portfolio development."
  },
  {
    slug: "graphic-design",
    title: "Graphic Design",
    category: "Design",
    level: "Beginner",
    duration: "10 weeks",
    description:
      "Learn the principles of modern graphic design and create compelling visual identities for brands across digital and print media. Build a professional portfolio while mastering industry-standard design tools."
  },
  {
    slug: "frontend-development",
    title: "Frontend Development",
    category: "Development",
    level: "Beginner",
    duration: "16 weeks",
    description:
      "Learn how to build fast, responsive, and modern websites and web applications using HTML, CSS, JavaScript, React, and Next.js. Gain practical experience by developing real-world projects that showcase your frontend engineering skills."
  },
  {
    slug: "web-development",
    title: "Full Stack Web Development",
    category: "Development",
    level: "Intermediate",
    duration: "20 weeks",
    description:
      "Master both frontend and backend development to build complete web applications from scratch. Learn modern frameworks, databases, authentication, APIs, deployment, and collaborative development workflows."
  },
  {
    slug: "mobile-app-development",
    title: "Mobile App Development",
    category: "Development",
    level: "Intermediate",
    duration: "18 weeks",
    description:
      "Learn to design, build, and publish modern Android and iOS applications using industry-standard tools and frameworks. Develop real mobile apps while understanding mobile UI, APIs, authentication, and app deployment."
  },
  {
    slug: "ai-and-automation",
    title: "AI & Automation",
    category: "AI",
    level: "Beginner",
    duration: "10 weeks",
    description:
      "Discover how to leverage Artificial Intelligence and automation tools to streamline workflows, eliminate repetitive tasks, and improve productivity. Learn to build AI-powered systems for businesses and personal use."
  },
  {
    slug: "ai-prompt-engineering",
    title: "AI Prompt Engineering",
    category: "AI",
    level: "Beginner",
    duration: "8 weeks",
    description:
      "Master the art of communicating with AI. Learn advanced prompting techniques to generate high-quality content, automate workflows, solve complex problems, and maximize productivity using today's leading AI models."
  },
  {
    slug: "ai-in-development",
    title: "AI for Software Development",
    category: "AI",
    level: "Intermediate",
    duration: "10 weeks",
    description:
      "Learn how to use AI to accelerate software development. From code generation and debugging to documentation, testing, and deployment, discover how modern developers build faster with AI-powered tools."
  },
  {
    slug: "ai-in-design",
    title: "AI in Design",
    category: "AI",
    level: "Intermediate",
    duration: "8 weeks",
    description:
      "Learn how to use AI to enhance your creative workflow. Discover how professional designers leverage AI for ideation, UI design, branding, image generation, and content creation."
  },
  {
    slug: "ai-influencer-social-media-management",
    title: "AI Influencer & Social Media Management",
    category: "AI",
    level: "Beginner",
    duration: "10 weeks",
    description:
      "Learn how to build AI-powered personal brands, manage social media accounts, create engaging content, and automate content production using today's leading AI tools."
  },
  {
    slug: "cybersecurity",
    title: "Cybersecurity",
    category: "Cybersecurity",
    level: "Intermediate",
    duration: "20 weeks",
    description:
      "Build a strong foundation in cybersecurity by learning how to identify vulnerabilities, protect digital systems, secure networks, and respond to cyber threats using industry-standard tools and best practices."
  },
  {
    slug: "data-analysis",
    title: "Data Analysis",
    category: "Data",
    level: "Beginner",
    duration: "14 weeks",
    description:
      "Learn how to collect, clean, analyze, and visualize data to uncover insights that drive better business decisions. Master industry-standard tools and work on real datasets to build a professional portfolio."
  },
  {
    slug: "project-management",
    title: "Project Management",
    category: "Management",
    level: "Intermediate",
    duration: "10 weeks",
    description:
      "Master the principles, tools, and methodologies needed to successfully plan, execute, and deliver projects. Learn Agile, Scrum, risk management, stakeholder communication, and leadership through practical projects."
  },
  {
    slug: "human-resource",
    title: "Human Resource Management",
    category: "Management",
    level: "Beginner",
    duration: "8 weeks",
    description:
      "Learn modern Human Resource practices, from recruitment and onboarding to employee engagement, performance management, and workplace culture. Gain practical skills needed to support and grow successful organizations."
  },
  {
    slug: "virtual-assistance",
    title: "Virtual Assistance",
    category: "Management",
    level: "Beginner",
    duration: "8 weeks",
    description:
      "Learn the skills needed to become a highly efficient Virtual Assistant. Master administrative support, communication, scheduling, client management, productivity tools, and business operations."
  },
  {
    slug: "marketing-content",
    title: "Marketing & Content",
    category: "Marketing",
    level: "Beginner",
    duration: "12 weeks",
    description:
      "Learn how to attract, engage, and convert audiences through strategic marketing and compelling content. Master digital marketing, content strategy, branding, SEO, email marketing, and campaign execution."
  },
  {
    slug: "social-media-management",
    title: "Social Media Management",
    category: "Marketing",
    level: "Beginner",
    duration: "10 weeks",
    description:
      "Master the skills to plan, create, manage, and grow social media accounts for brands and businesses. Learn content strategy, audience engagement, analytics, advertising, and platform management."
  },
  {
    slug: "content-creation",
    title: "Content Creation",
    category: "Marketing",
    level: "Beginner",
    duration: "10 weeks",
    description:
      "Learn how to create engaging digital content that captures attention, builds communities, and drives results. Master storytelling, visual content, short-form videos, and content strategies for leading social platforms."
  },
  {
    slug: "content-writing",
    title: "Content Writing",
    category: "Marketing",
    level: "Beginner",
    duration: "8 weeks",
    description:
      "Master the art of writing compelling digital content for blogs, websites, newsletters, and businesses. Learn research, SEO writing, storytelling, and content strategy while building a portfolio of publishable work."
  },
  {
    slug: "copywriting",
    title: "Copywriting",
    category: "Marketing",
    level: "Intermediate",
    duration: "8 weeks",
    description:
      "Learn how to write persuasive copy that sells products, generates leads, and drives action. Master the psychology of marketing, persuasive writing, sales funnels, email campaigns, and high-converting advertisements."
  },
  {
    slug: "video-editing",
    title: "Video Editing",
    category: "Marketing",
    level: "Intermediate",
    duration: "10 weeks",
    description:
      "Learn how to transform raw footage into engaging, professional-quality videos for YouTube, social media, businesses, and brands. Master storytelling, editing techniques, motion graphics, sound design, and color grading."
  },
  {
    slug: "faceless-youtube-automation",
    title: "Faceless YouTube & Automation",
    category: "Marketing",
    level: "Beginner",
    duration: "10 weeks",
    description:
      "Build and scale profitable YouTube channels without appearing on camera. Learn niche research, AI-assisted scripting, voice generation, video production, YouTube SEO, monetization, and automation systems."
  }
];

export function getCourseBySlug(slug) {
  return COURSES.find((course) => course.slug === slug) ?? null;
}

export function filterCourses(courses, search, category, level) {
  const query = search.trim().toLowerCase();

  return courses.filter((course) => {
    const matchesSearch =
      !query ||
      course.title.toLowerCase().includes(query) ||
      course.description.toLowerCase().includes(query) ||
      course.category.toLowerCase().includes(query);

    const matchesCategory = category === "All" || course.category === category;
    const matchesLevel = level === "All" || course.level === level;

    return matchesSearch && matchesCategory && matchesLevel;
  });
}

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
    duration: "10 weeks",
    description:
      "Learn to design beautiful, user-centred digital experiences — from wireframes to high-fidelity prototypes."
  },
  {
    slug: "product-design",
    title: "Product Design",
    category: "Design",
    level: "Intermediate",
    duration: "12 weeks",
    description:
      "Master design thinking, user research, and prototyping workflows used by top product teams."
  },
  {
    slug: "graphic-design",
    title: "Graphic Design",
    category: "Design",
    level: "Beginner",
    duration: "8 weeks",
    description:
      "Create stunning visual assets for brands, social media, and print with professional design principles."
  },
  {
    slug: "frontend-development",
    title: "Frontend Development",
    category: "Development",
    level: "Beginner",
    duration: "12 weeks",
    description:
      "Build responsive, interactive interfaces with HTML, CSS, JavaScript, and modern frontend frameworks."
  },
  {
    slug: "web-development",
    title: "Web Development",
    category: "Development",
    level: "Intermediate",
    duration: "12 weeks",
    description:
      "Go full-stack — build and deploy real web applications with live code reviews from expert tutors."
  },
  {
    slug: "mobile-app-development",
    title: "Mobile App Development",
    category: "Development",
    level: "Intermediate",
    duration: "10 weeks",
    description:
      "Design and build mobile apps for iOS and Android — from concept to App Store deployment."
  },
  {
    slug: "ai-and-automation",
    title: "AI and Automation",
    category: "AI",
    level: "Beginner",
    duration: "8 weeks",
    description:
      "Automate workflows and boost productivity with cutting-edge AI tools used across every industry."
  },
  {
    slug: "ai-prompt-engineering",
    title: "AI Prompt Engineering",
    category: "AI",
    level: "Beginner",
    duration: "6 weeks",
    description:
      "Craft precise prompts that unlock the full power of large language models for any task."
  },
  {
    slug: "ai-in-development",
    title: "AI in Development",
    category: "AI",
    level: "Intermediate",
    duration: "10 weeks",
    description:
      "Integrate AI into your development workflow — code generation, debugging, and intelligent tooling."
  },
  {
    slug: "ai-in-design",
    title: "AI in Design",
    category: "AI",
    level: "Intermediate",
    duration: "8 weeks",
    description:
      "Use AI to accelerate your design process — from ideation and mood boards to production assets."
  },
  {
    slug: "ai-influencer-social-media-management",
    title: "AI Influencer and Social Media Management",
    category: "AI",
    level: "Beginner",
    duration: "8 weeks",
    description:
      "Leverage AI to grow your personal brand, create content at scale, and manage social channels."
  },
  {
    slug: "cybersecurity",
    title: "Cybersecurity",
    category: "Cybersecurity",
    level: "Intermediate",
    duration: "10 weeks",
    description:
      "Protect systems and data with ethical hacking, network security, and incident response skills."
  },
  {
    slug: "data-analysis",
    title: "Data Analysis",
    category: "Data",
    level: "Beginner",
    duration: "10 weeks",
    description:
      "Turn raw data into actionable insights using spreadsheets, SQL, and visualisation tools."
  },
  {
    slug: "project-management",
    title: "Project Management",
    category: "Management",
    level: "Intermediate",
    duration: "8 weeks",
    description:
      "Lead projects from kickoff to delivery — agile methods, stakeholder management, and team coordination."
  },
  {
    slug: "human-resource",
    title: "Human Resource",
    category: "Management",
    level: "Beginner",
    duration: "8 weeks",
    description:
      "Build HR fundamentals — recruitment, onboarding, employee relations, and people operations."
  },
  {
    slug: "virtual-assistance",
    title: "Virtual Assistance",
    category: "Management",
    level: "Beginner",
    duration: "6 weeks",
    description:
      "Become a skilled virtual assistant — client management, scheduling, tools, and remote workflows."
  },
  {
    slug: "social-media-management",
    title: "Social Media Management",
    category: "Marketing",
    level: "Beginner",
    duration: "8 weeks",
    description:
      "Grow and manage brand presence across platforms with strategy, content calendars, and analytics."
  },
  {
    slug: "content-creation",
    title: "Content Creation",
    category: "Marketing",
    level: "Beginner",
    duration: "8 weeks",
    description:
      "Create engaging multimedia content for social media, blogs, and digital campaigns that convert."
  },
  {
    slug: "content-writing",
    title: "Content Writing",
    category: "Marketing",
    level: "Beginner",
    duration: "6 weeks",
    description:
      "Write compelling articles, blog posts, and web copy that ranks, engages, and drives action."
  },
  {
    slug: "copywriting",
    title: "Copywriting",
    category: "Marketing",
    level: "Intermediate",
    duration: "8 weeks",
    description:
      "Craft persuasive copy for ads, landing pages, emails, and sales funnels that drive conversions."
  },
  {
    slug: "video-editing",
    title: "Video Editing",
    category: "Marketing",
    level: "Intermediate",
    duration: "10 weeks",
    description:
      "Edit professional videos for YouTube, social media, and marketing with industry-standard tools."
  },
  {
    slug: "faceless-youtube-automation",
    title: "Faceless YouTube and Automation",
    category: "Marketing",
    level: "Beginner",
    duration: "8 weeks",
    description:
      "Build and automate faceless YouTube channels — scripting, editing pipelines, and growth strategies."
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

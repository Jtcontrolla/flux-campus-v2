/** Unique live photo per course slug — used on /courses and course detail pages */

const LIVE_BASE = "/images/courses/live";

export const SLUG_IMAGES = {
  "ui-ux-design": `${LIVE_BASE}/ui-ux-design.jpg`,
  "product-design": `${LIVE_BASE}/product-design.jpg`,
  "graphic-design": `${LIVE_BASE}/graphic-design.jpg`,
  "frontend-development": `${LIVE_BASE}/frontend-development.jpg`,
  "web-development": `${LIVE_BASE}/web-development.jpg`,
  "mobile-app-development": `${LIVE_BASE}/mobile-app-development.jpg`,
  "ai-and-automation": `${LIVE_BASE}/ai-and-automation.jpg`,
  "ai-prompt-engineering": `${LIVE_BASE}/ai-prompt-engineering.jpg`,
  "ai-in-development": `${LIVE_BASE}/ai-in-development.jpg`,
  "ai-in-design": `${LIVE_BASE}/ai-in-design.jpg`,
  "ai-influencer-social-media-management": `${LIVE_BASE}/ai-influencer-social-media-management.jpg`,
  cybersecurity: `${LIVE_BASE}/cybersecurity.jpg`,
  "data-analysis": `${LIVE_BASE}/data-analysis.jpg`,
  "project-management": `${LIVE_BASE}/project-management.jpg`,
  "human-resource": `${LIVE_BASE}/human-resource.jpg`,
  "virtual-assistance": `${LIVE_BASE}/virtual-assistance.jpg`,
  "social-media-management": `${LIVE_BASE}/social-media-management.jpg`,
  "content-creation": `${LIVE_BASE}/content-creation.jpg`,
  "content-writing": `${LIVE_BASE}/content-writing.jpg`,
  copywriting: `${LIVE_BASE}/copywriting.jpg`,
  "video-editing": `${LIVE_BASE}/video-editing.jpg`,
  "faceless-youtube-automation": `${LIVE_BASE}/faceless-youtube-automation.jpg`,
  "marketing-content": `${LIVE_BASE}/content-creation.jpg`
};

export function getLiveCourseImage(_category, slug) {
  return SLUG_IMAGES[slug] || `${LIVE_BASE}/ui-ux-design.jpg`;
}

export const STUDENT_WORK_ITEMS = [
  { label: "UI/UX", count: "12+ projects", image: "/communityimages/designer.png" },
  { label: "Development", count: "12+ projects", image: "/communityimages/developers.png" },
  { label: "AI", count: "12+ projects", image: "/communityimages/ai_learner.jpg" },
  { label: "Marketing", count: "12+ projects", image: "/communityimages/marketers.png" },
  { label: "Product", count: "12+ projects", image: "/communityimages/product.png" }
];

export const BLOG_POST_IMAGES = {
  "ai-era-skills": "/images/ai-tools.jpg",
  "design-systems-guide": "/images/ai-design.jpg",
  "career-switch-tech": "/images/founder-os.jpg"
};

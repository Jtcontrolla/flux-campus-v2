import { PROJECTS_DATA } from "@/app/student-projects/projectdata";
import { COURSES } from "@/lib/courses";
import { SITE_URL } from "@/lib/site";

const STATIC_ROUTES = [
  ["", 1, "weekly"],
  ["/courses", 0.9, "weekly"],
  ["/about", 0.7, "monthly"],
  ["/contact", 0.8, "monthly"],
  ["/whatsapp-enrollment", 0.8, "monthly"],
  ["/live-sessions", 0.7, "weekly"],
  ["/certification", 0.6, "monthly"],
  ["/community", 0.6, "monthly"],
  ["/blog", 0.6, "weekly"],
  ["/student-projects", 0.6, "monthly"],
  ["/job-opportunity", 0.5, "weekly"],
  ["/flux-jobs", 0.5, "weekly"],
  ["/become-instructor", 0.5, "monthly"]
];

export default function sitemap() {
  const now = new Date();
  return [
    ...STATIC_ROUTES.map(([path, priority, changeFrequency]) => ({
      url: `${SITE_URL}${path}`,
      lastModified: now,
      changeFrequency,
      priority
    })),
    ...COURSES.map((c) => ({ url: `${SITE_URL}/courses/${c.slug}`, lastModified: now, changeFrequency: "monthly", priority: 0.8 })),
    ...PROJECTS_DATA.map((p) => ({ url: `${SITE_URL}/student-projects/${p.id}`, lastModified: now, changeFrequency: "yearly", priority: 0.4 }))
  ];
}

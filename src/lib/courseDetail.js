import { COURSE_CONTENT_BY_SLUG } from "./courseContent";

const FALLBACK_SKILLS = [
  "Foundations and modern tooling for the field",
  "Hands-on projects shipped every week",
  "Real-time feedback from working professionals",
  "Capstone project for your portfolio",
  "Career guidance and community network",
  "Verified Flux Campus certificate on completion"
];

const FALLBACK_AUDIENCE = [
  "Ambitious beginners",
  "Professionals pivoting careers",
  "Founders learning to build"
];

export function getCourseDetailContent(course) {
  const content = COURSE_CONTENT_BY_SLUG[course.slug];

  if (!content) {
    return {
      longDescription: course.description,
      price: "Contact for pricing",
      effort: "6–8 hrs / week",
      format: "Live Cohort",
      cohortSize: "20–40 Students",
      skills: FALLBACK_SKILLS,
      modules: [],
      jobs: [],
      mentor: {
        initials: "FC",
        name: "Flux Campus Instructor",
        role: "Industry Mentor",
        bio: "Experienced practitioners teaching live cohorts with real-world project experience."
      },
      audience: FALLBACK_AUDIENCE,
      cta: {
        headline: `Ready to join ${course.title}?`,
        body: "Seats are limited per cohort. Enrollment happens personally via WhatsApp so we can place you in the right class."
      }
    };
  }

  return {
    longDescription: content.longDescription,
    price: content.price,
    effort: content.effort,
    format: content.format,
    cohortSize: content.cohortSize,
    skills: content.skills,
    modules: content.modules,
    jobs: content.jobs,
    mentor: {
      initials: "FC",
      name: "Flux Campus Instructor",
      role: "Industry Mentor",
      bio: content.mentorBio
    },
    audience: content.audience,
    cta: content.cta
  };
}

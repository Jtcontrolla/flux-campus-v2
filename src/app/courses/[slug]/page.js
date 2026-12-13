import { notFound } from "next/navigation";
import CourseDetailAudience from "@/components/course-detail/CourseDetailAudience";
import CourseDetailCTA from "@/components/course-detail/CourseDetailCTA";
import CourseDetailHero from "@/components/course-detail/CourseDetailHero";
import CourseDetailJobs from "@/components/course-detail/CourseDetailJobs";
import CourseDetailMentor from "@/components/course-detail/CourseDetailMentor";
import CourseDetailModules from "@/components/course-detail/CourseDetailModules";
import CourseDetailNav from "@/components/course-detail/CourseDetailNav";
import CourseDetailSkills from "@/components/course-detail/CourseDetailSkills";
import { COURSES, getCourseBySlug } from "@/lib/courses";
import { getLiveCourseImage } from "@/lib/liveImages";
import { SITE_NAME, SITE_URL } from "@/lib/site";

export function generateStaticParams() {
  return COURSES.map((course) => ({ slug: course.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const course = getCourseBySlug(slug);

  if (!course) {
    return { title: "Course not found" };
  }

  return {
    title: course.title,
    description: course.description,
    alternates: { canonical: `/courses/${course.slug}` },
    openGraph: {
      title: `${course.title} | Flux Campus`,
      description: course.description,
      url: `/courses/${course.slug}`,
      images: [{ url: getLiveCourseImage(course.category, course.slug) }]
    }
  };
}

function courseJsonLd(course) {
  const weeks = parseInt(course.duration, 10);
  return {
    "@context": "https://schema.org",
    "@type": "Course",
    name: course.title,
    description: course.description,
    url: `${SITE_URL}/courses/${course.slug}`,
    educationalLevel: course.level,
    ...(Number.isFinite(weeks) ? { timeRequired: `P${weeks}W` } : {}),
    provider: { "@type": "EducationalOrganization", name: SITE_NAME, url: SITE_URL },
    hasCourseInstance: { "@type": "CourseInstance", courseMode: "Online" }
  };
}

export default async function CourseDetailPage({ params }) {
  const { slug } = await params;
  const course = getCourseBySlug(slug);

  if (!course) {
    notFound();
  }

  return (
    <main className="overflow-x-clip">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(courseJsonLd(course)).replace(/</g, "\\u003c") }}
      />
      <CourseDetailHero course={course} />
      <CourseDetailNav />
      <CourseDetailSkills course={course} />
      <CourseDetailModules course={course} />
      <CourseDetailJobs course={course} />
      <CourseDetailMentor course={course} />
      <CourseDetailAudience course={course} />
      <CourseDetailCTA course={course} />
    </main>
  );
}

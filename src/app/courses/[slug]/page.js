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

export function generateStaticParams() {
  return COURSES.map((course) => ({ slug: course.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const course = getCourseBySlug(slug);

  if (!course) {
    return { title: "Course not found | Flux Campus" };
  }

  return {
    title: `${course.title} | Flux Campus`,
    description: course.description
  };
}

export default async function CourseDetailPage({ params }) {
  const { slug } = await params;
  const course = getCourseBySlug(slug);

  if (!course) {
    notFound();
  }

  return (
    <main className="bg-white">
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

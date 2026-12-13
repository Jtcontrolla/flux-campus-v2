import { COURSES } from "@/lib/courses";

// Course titles grouped by category for <optgroup> dropdowns.
export const COURSE_OPTIONS = Object.entries(
  COURSES.reduce((acc, course) => {
    (acc[course.category] ||= []).push(course.title);
    return acc;
  }, {})
).map(([label, options]) => ({ label, options }));

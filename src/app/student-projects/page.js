import StudentProjects from "@/components/projects/StudentProjects";

export const metadata = {
  title: "Student Projects",
  description: "Case studies, products and portfolios shipped by Flux Campus students from recent cohorts.",
  alternates: { canonical: "/student-projects" }
};

export default function Page() {
  return <StudentProjects />;
}

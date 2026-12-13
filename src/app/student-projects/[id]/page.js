import { notFound } from "next/navigation";
import ProjectDetails from "@/components/projects/ProjectDetails";
import { PROJECTS_DATA } from "../projectdata";

const getProject = (id) => PROJECTS_DATA.find((p) => p.id === id);

export function generateStaticParams() {
  return PROJECTS_DATA.map((p) => ({ id: p.id }));
}

export async function generateMetadata({ params }) {
  const { id } = await params;
  const project = getProject(id);
  if (!project) return { title: "Project not found" };
  return {
    title: project.title,
    description: project.description,
    alternates: { canonical: `/student-projects/${project.id}` }
  };
}

export default async function ProjectDetailsPage({ params }) {
  const { id } = await params;
  const project = getProject(id);
  if (!project) notFound();
  return <ProjectDetails project={project} />;
}

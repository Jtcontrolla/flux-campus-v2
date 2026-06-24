import ProjectDetails from '../ProjectDetails';

export default function ProjectDetailsPage({ params }) {
  return <ProjectDetails projectId={params.id} />;
}

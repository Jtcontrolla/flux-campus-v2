import OpportunitesPage from "@/components/job-oppurtunity/OpportunitiesPage";

export const metadata = {
  title: "Job Opportunities",
  description: "Curated global, remote and internship roles for ambitious Flux Campus learners.",
  alternates: { canonical: "/job-opportunity" }
};

export default function Page() {
  return <OpportunitesPage />;
}

import FluxOpportunitesPage from "@/components/flux-job-opportunity/FluxOpportunityPage";

export const metadata = {
  title: "Flux Jobs",
  description: "Roles inside the Flux Creative Technologies ecosystem — for talented people who want to build, teach and ship.",
  alternates: { canonical: "/flux-jobs" }
};

export default function Page() {
  return <FluxOpportunitesPage />;
}

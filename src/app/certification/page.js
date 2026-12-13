import CertificationPage from "@/components/certification/CertificationPage";

export const metadata = {
  title: "Certification",
  description: "Earn a verifiable Flux Campus certificate by completing a live cohort, projects and a capstone.",
  alternates: { canonical: "/certification" }
};

export default function Page() {
  return <CertificationPage />;
}

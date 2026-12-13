import { AboutPage } from "@/components/about/AboutPage";

export const metadata = {
  title: "About",
  description:
    "Flux Campus is the online-first skills academy under Flux Creative Technologies, built for the AI era of work — live tutors, real cohorts, real outcomes.",
  alternates: { canonical: "/about" }
};

export default function Page() {
  return <AboutPage />;
}

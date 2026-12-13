import CommunityPage from "@/components/community/CommunityPage";

export const metadata = {
  title: "Community",
  description: "Pick your tribe. Join active Flux Campus communities for designers, developers, AI learners, founders and more.",
  alternates: { canonical: "/community" }
};

export default function Page() {
  return <CommunityPage />;
}

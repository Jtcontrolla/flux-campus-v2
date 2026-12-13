import LiveSessions from "@/components/live/LiveSessions";

export const metadata = {
  title: "Live Sessions",
  description: "Upcoming live classes at Flux Campus. Free and cohort sessions — show up, learn, ask anything.",
  alternates: { canonical: "/live-sessions" }
};

export default function Page() {
  return <LiveSessions />;
}

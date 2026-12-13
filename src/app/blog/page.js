import BlogPage from "@/components/blog/BlogPage";

export const metadata = {
  title: "Blog",
  description: "Insights for the AI era from Flux Creative Technologies — product, design, development, branding and marketing.",
  alternates: { canonical: "/blog" }
};

export default function Page() {
  return <BlogPage />;
}

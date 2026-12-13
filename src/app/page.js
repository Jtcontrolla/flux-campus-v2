import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Problem from "@/components/sections/Problem";
import FeaturedCourses from "@/components/sections/FeaturedCourses";
import LearningExperience from "@/components/sections/LearningExperience";
import StudentWork from "@/components/sections/StudentWork";
import Testimonials from "@/components/sections/Testimonials";
import Career from "@/components/sections/Career";
import Community from "@/components/sections/Community";
import BecomeInstructor from "@/components/sections/Instructor";
import Certification from "@/components/sections/Certification";
import BlogPreview from "@/components/sections/BlogPreview";
import FAQ from "@/components/sections/FAQ";
import CTA from "@/components/sections/CTA";

export default function Page() {
  return (
    <main className="overflow-x-clip">
      <Hero />
      <About />
      <Problem />
      <FeaturedCourses />
      <LearningExperience />
      <StudentWork />
      <Testimonials />
      <Career />
      <Community />
      <BecomeInstructor />
      <Certification />
      <BlogPreview />
      <FAQ />
      <CTA />
    </main>
  );
}
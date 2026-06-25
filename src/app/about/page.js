"use client";

import { motion } from "framer-motion";
import {
  Crown, Award, ThumbsUp, Handshake,
  ClipboardList, Lightbulb, Puzzle, TrendingUp, ArrowRight,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/navbar/Navbar";
import Footer from "@/components/footer/Footer";


const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, delay: i * 0.1 },
  }),
};

const achievements = [
  {
    icon: <Crown className="w-6 h-6 text-blue-500" />,
    title: "Trusted by Thousands",
    desc: "We have successfully served thousands of students, helping them unlock their potential and achieve their career goals.",
  },
  {
    icon: <Award className="w-6 h-6 text-blue-500" />,
    title: "Award-Winning Courses",
    desc: "Our courses have received recognition and accolades in the industry for their quality, depth of content, and effective teaching methodologies.",
  },
  {
    icon: <ThumbsUp className="w-6 h-6 text-blue-500" />,
    title: "Positive Student Feedback",
    desc: "We take pride in the positive feedback we receive from our students, who appreciate the practicality and relevance of our course materials.",
  },
  {
    icon: <Handshake className="w-6 h-6 text-blue-500" />,
    title: "Industry Partnerships",
    desc: "We have established strong partnerships with industry leaders, enabling us to provide our students with access to the latest tools and technologies.",
  },
];

const goals = [
  {
    icon: <ClipboardList className="w-6 h-6 text-blue-500" />,
    title: "Provide Practical Skills",
    desc: "We focus on delivering practical skills that are relevant to the current industry demands. Our courses are designed to equip learners with the knowledge and tools needed to excel in their chosen field.",
  },
  {
    icon: <Lightbulb className="w-6 h-6 text-blue-500" />,
    title: "Foster Creative Problem-Solving",
    desc: "We encourage creative thinking and problem-solving abilities, allowing our students to tackle real-world challenges with confidence and innovation.",
  },
  {
    icon: <Puzzle className="w-6 h-6 text-blue-500" />,
    title: "Promote Collaboration and Community",
    desc: "We believe in the power of collaboration and peer learning. Our platform fosters a supportive and inclusive community where learners can connect, share insights, and grow together.",
  },
  {
    icon: <TrendingUp className="w-6 h-6 text-blue-500" />,
    title: "Stay Ahead of the Curve",
    desc: "The digital landscape is constantly evolving, and we strive to stay at the forefront of industry trends. We regularly update our course content to ensure our students receive the latest knowledge and skills.",
  },
];

// ─── Page───────────────
export default function AboutPage() {
  return (
    <div className="min-h-screen bg-[#f5f5f5] font-sans">

      <Navbar />

      {/* ── About Flux Campus ── */}
      <section className="max-w-5xl mx-auto px-6 md:px-10 py-16 md:py-20">
        <div className="grid md:grid-cols-2 gap-10 md:gap-16 items-start">
          <motion.h1
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-bold text-gray-900"
          >
            About Flux Campus
          </motion.h1>
          <motion.p
            custom={1}
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="text-sm text-gray-500 leading-relaxed"
          >
            Welcome to our platform, where we are passionate about empowering individuals to
            master the world of design and development. We offer a wide range of online courses
            designed to equip learners with the skills and knowledge needed to succeed in the
            ever-evolving digital landscape.
          </motion.p>
        </div>
      </section>

      <div className="border-t border-gray-200" />

      {/* ── Achievements ── */}
      <section className="max-w-5xl mx-auto px-6 md:px-10 py-16 md:py-20">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="mb-10"
        >
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-3">Achievements</h2>
          <p className="text-sm text-gray-500 max-w-2xl">
            Our commitment to excellence has led us to achieve significant milestones along our
            journey. Here are some of our notable achievements
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 gap-5">
          {achievements.map((item, i) => (
            <motion.div
              key={item.title}
              custom={i}
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="bg-white rounded-2xl border border-gray-100 p-8 shadow-sm hover:shadow-md transition-shadow duration-200"
            >
              <div className="w-11 h-11 rounded-full bg-blue-50 flex items-center justify-center mb-5">
                {item.icon}
              </div>
              <h3 className="text-base font-semibold text-gray-900 mb-3">{item.title}</h3>
              <p className="text-sm text-gray-500 leading-relaxed">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ── Our Goals ── */}
      <section className="max-w-5xl mx-auto px-6 md:px-10 pb-16 md:pb-20">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="mb-10"
        >
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-3">Our Goals</h2>
          <p className="text-sm text-gray-500 max-w-2xl">
            At SkillBridge, our goal is to empower individuals from all backgrounds to thrive in
            the world of design and development. We believe that education should be accessible and
            transformative, enabling learners to pursue their passions and make a meaningful impact.
            <br />
            Through our carefully crafted courses, we aim to
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 gap-5">
          {goals.map((item, i) => (
            <motion.div
              key={item.title}
              custom={i}
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="bg-white rounded-2xl border border-gray-100 p-8 shadow-sm hover:shadow-md transition-shadow duration-200"
            >
              <div className="w-11 h-11 rounded-full bg-blue-50 flex items-center justify-center mb-5">
                {item.icon}
              </div>
              <h3 className="text-base font-semibold text-gray-900 mb-3">{item.title}</h3>
              <p className="text-sm text-gray-500 leading-relaxed">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ── CTA Banner ── */}
      <section className="max-w-5xl mx-auto px-6 md:px-10 pb-20">
        <div className="bg-white rounded-2xl border border-gray-100 px-8 md:px-12 py-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 relative overflow-hidden">
          {/* Decorative arrow watermark */}
          <div className="absolute right-8 top-1/2 -translate-y-1/2 opacity-[0.06] pointer-events-none select-none hidden md:block">
            <svg width="220" height="160" viewBox="0 0 220 160" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M10 80 L110 10 L210 80 L110 150 Z" fill="#1e293b" />
            </svg>
          </div>

          <div className="relative z-10 max-w-lg">
            <p className="text-2xl md:text-3xl font-bold text-gray-900 mb-3 leading-snug">
              <span className="text-blue-600">Together</span>, let&apos;s shape the future of digital innovation
            </p>
            <p className="text-sm text-gray-500">
              Join us on this exciting learning journey and unlock your potential in design and development.
            </p>
          </div>

          <Link
            href="/courses"
            className="relative z-10 shrink-0 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium px-6 py-3 rounded-lg transition-colors"
          >
            Join Now
          </Link>
        </div>
      </section>

      <Footer />

    </div>
  );
}
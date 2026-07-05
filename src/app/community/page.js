"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { MessageCircle, Users } from "lucide-react";

const communities = [
  {
    title: "Designers",
    description: "UI, UX and product designers shipping work.",
    members: "500+ members",
    image: "/communityimages/designer.png",
  },
  {
    title: "Developers",
    description: "Frontend, backend, mobile and no-code builders.",
    members: "500+ members",
    image: "/communityimages/developers.png",
  },
  {
    title: "AI Learners",
    description: "Prompting, agents, automation, ML.",
    members: "500+ members",
    image: "/communityimages/ai_learner.jpg",
  },
  {
    title: "Marketers",
    description: "Growth, SEO, paid, content & lifecycle.",
    members: "500+ members",
    image: "/communityimages/marketers.png",
  },
  {
    title: "Founders",
    description: "Operators building real businesses.",
    members: "500+ members",
    image: "/communityimages/founders.png",
  },
  {
    title: "Cybersecurity",
    description: "Blue/red team, SOC analysts, learners.",
    members: "500+ members",
    image: "/communityimages/cybersecurity.png",
  },
  {
    title: "Content & Social Media Management",
    description:
      "Content creation, social media strategy, brand growth and engagement.",
    members: "500+ members",
    image: "/communityimages/content.png",
  },
  {
    title: "Data Analytics",
    description:
      "Learn data analysis, visualization and business intelligence.",
    members: "500+ members",
    image: "/communityimages/data.png",
  },
  {
    title: "Product Managers",
    description: "Build products, manage teams and drive growth.",
    members: "500+ members",
    image: "/communityimages/product.png",
  },
];

export default function Page() {
  return (
    <motion.main
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="max-w-7xl mx-auto px-6 py-20"
    >
      <span className="bg-gradient-to-r from-[#3B82F6] via-[#8B5CF6] to-[#EC4899] bg-clip-text text-transparent font-semibold uppercase">
        Community
      </span>

      <h1 className="text-5xl font-bold mt-4">
        Pick your{" "}
        <span className="bg-gradient-to-r from-[#8B5CF6] to-[#EC4899] bg-clip-text text-transparent">
          tribe.
        </span>
      </h1>

      <p className="text-[#5F636F] mt-4 text-xl">
        Join active communities on Telegram and WhatsApp.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
        {communities.map((community) => (
          <motion.div
            key={community.title}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="rounded-3xl border border-gray-200 bg-white p-4 transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl hover:border-[#8B5CF6]"
          >
            <div className="overflow-hidden rounded-2xl">
              <Image
                src={community.image}
                alt={community.title}
                width={500}
                height={300}
                className="h-52 w-full object-cover transition-transform duration-500 hover:scale-110"
              />
            </div>

            <h3 className="text-black text-2xl font-bold mt-6">
              {community.title}
            </h3>

            <p className="text-[#5F636F] mt-3">{community.description}</p>

            <div className="flex items-center gap-2 mt-4 text-[#5F636F] text-sm">
              <Users size={16} />
              <span>{community.members}</span>
            </div>

            <Link href="https://chat.whatsapp.com/FxCKf6bnbl62iUsse8yz0s?mode=gi_t" target="_blank" className="mt-3 flex h-10 items-center justify-center rounded-full bg-gradient-to-r from-[#3B82F6] via-[#8B5CF6] to-[#EC4899] px-6 text-[15px] font-semibold text-white shadow-sm transition duration-300 hover:scale-[1.05] gap-2 cursor-pointer">
              <MessageCircle size={16} />
              <span>Join</span>
            </Link>
          </motion.div>
        ))}
      </div>
    </motion.main>
  );
}

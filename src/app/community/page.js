import React from "react";
import Image from "next/image";
import { MessageCircle, Users } from "lucide-react";

const communities = [
  {
    title: "Designers",
    description: "UI, UX and product designers shipping work.",
    members: "500+ members",
    icon: "/communityicons/designer.png",
  },
  {
    title: "Developers",
    description: "Frontend, backend, mobile and no-code builders.",
    members: "500+ members",
    icon: "/communityicons/developer.png",
  },
  {
    title: "AI Learners",
    description: "Prompting, agents, automation, ML.",
    members: "500+ members",
    icon: "/communityicons/ai_learners.png",
  },
  {
    title: "Marketers",
    description: "Growth, SEO, paid, content & lifecycle.",
    members: "500+ members",
    icon: "/communityicons/marketer.png",
  },
  {
    title: "Founders",
    description: "Operators building real businesses.",
    members: "500+ members",
    icon: "/communityicons/founder.png",
  },
  {
    title: "Cybersecurity",
    description: "Blue/red team, SOC analysts, learners.",
    members: "500+ members",
    icon: "/communityicons/cybersecurity.png",
  },
];

export default function Page() {
  return (
    <main className="max-w-7xl mx-auto px-6 py-20">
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
          <div
            key={community.title}
            className="rounded-3xl border border-gray-200 bg-white p-4 transition duration-300 hover:scale-[1.02] "
          >
            <Image
              src={community.icon}
              alt={community.title}
              width={40}
              height={40}
            />

            <h3 className="text-black text-2xl font-bold mt-6">
              {community.title}
            </h3>

            <p className="text-[#5F636F] mt-3">{community.description}</p>

            <div className="flex items-center gap-2 mt-4 text-[#5F636F] text-sm">
              <Users size={16} />
              <span>{community.members}</span>
            </div>

            <button className="mt-3 flex h-10 items-center justify-center rounded-full bg-gradient-to-r from-[#3B82F6] via-[#8B5CF6] to-[#EC4899] px-6 text-[15px] font-semibold text-white shadow-sm transition duration-300 hover:scale-[1.05] gap-2 cursor-pointer">
              <MessageCircle size={16} />
              <span>Join</span>
            </button>
          </div>
        ))}
      </div>
    </main>
  );
}

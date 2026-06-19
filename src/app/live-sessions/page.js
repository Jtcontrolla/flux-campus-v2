"use client";

import React from "react";
import "./page.css";
import Link from "next/link";
import { motion } from "framer-motion";
import { Clock, User } from "lucide-react";
import Image from "next/image";

// ASSET IMPORTS
import aiToolsImg from "../../../public/images/ai-design.jpg";
import aiDesignImg from "../../../public/images/ai-design.jpg";
import nextjsImg from "../../../public/images/nextjs-shipping.jpg";
import cyberImg from "../../../public/images/cybersecurity.jpg";
import marketingImg from "../../../public/images/marketing.jpg";
import founderImg from "../../../public/images/founder-os.jpg";

export default function Page() {
 
  // DATA: Live Sessions Array
  const liveSessions = [
    {
      id: 1,
      date: "Mon . May 26",
      title: "AI Tools for Operators",
      time: "5:00 PM WAT",
      speaker: "Tobi Adenkule",
      image: aiToolsImg,
      link: "/",
    },
    {
      id: 2,
      date: "Wed . May 28",
      title: "Designing for AI era",
      time: "6:00 PM WAT",
      speaker: "Amaka Obi",
      image: aiDesignImg,
      link: "/",
    },
    {
      id: 3,
      date: "Fri . May 30",
      title: "Shipping with Next.js",
      time: "5:30 PM WAT",
      speaker: "Daniel Okafor",
      image: nextjsImg,
      link: "/",
    },
    {
      id: 4,
      date: "Sat . May 31",
      title: "Cybersecurity 101 AMA",
      time: "11:00 AM WAT",
      speaker: "Ifeoma Nwosu",
      image: cyberImg,
      link: "/",
    },
    {
      id: 5,
      date: "Mon . Jun 2",
      title: "Performance Marketing masterclass",
      time: "5:00 PM WAT",
      speaker: "Chike Eze",
      image: marketingImg,
      link: "/",
    },
    {
      id: 6,
      date: "Wed . Jun 4",
      title: "Founder OS: idea -> MVP",
      time: "6:00 PM WAT",
      speaker: "Kemi Adebayo",
      image: founderImg,
      link: "/",
    },
  ];

  // FRAMER MOTION 
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: "easeOut" },
    },
  };

  return (
    <div className="live-sessions-page">
      {/* Header Section Container */}
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, delay: 0.2, ease: "easeOut" }}
      >
        <p className="title">
          <span>Live Sessions</span>
        </p>
        <h1>
          Upcoming <span>live classes</span>
        </h1>
        <p className="des">
          Free and cohort sessions, Show up, learn, ask anything
        </p>
      </motion.div>

      {/* Cards Grid Container (Uses variants to coordinate children entry) */}
      <motion.div
        className="live-sessions-container"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {liveSessions.map((session) => (
          <motion.div
            key={session.id}
            className="live-session-card"
            variants={cardVariants}
          >
            {/* Date Tag */}
            <p className="date">
              <span>{session.date}</span>
            </p>

            {/* Contextual Card Image Banner */}
            {session.image && (
              <div
                className="card-image-wrapper"
              >
                <img
                  src={session.image.src}
                  alt={session.title}
                  
                />
              </div>
            )}

            {/* Session Title */}
            <h2>{session.title}</h2>

            {/* Meta Info: Time and Speaker Details */}
            <div className="main">
              <p className="time">
                <Clock size={15} /> {session.time}
              </p>
              <p className="speaker">
                <User size={15} /> {session.speaker}
              </p>
            </div>

            {/* Action Call to Action */}
            <Link className="btn" href={session.link}>
              Join Session
            </Link>
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
}
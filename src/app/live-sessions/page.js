// "use client";

// import React from "react";
// import "./page.css";
// import Link from "next/link";
// import { motion } from "framer-motion";
// import { Clock, User } from "lucide-react";
// import Image from "next/image";

// // ASSET IMPORTS
// import aiToolsImg from "../../../public/images/ai-tools.jpg";
// import aiDesignImg from "../../../public/images/ai-design.jpg";
// import nextjsImg from "../../../public/images/nextjs-shipping.jpg";
// import cyberImg from "../../../public/images/cybersecurity.jpg";
// import marketingImg from "../../../public/images/marketing.jpg";
// import founderImg from "../../../public/images/founder-os.jpg";

// export default function Page() {

//   // DATA: Live Sessions Array
//   const liveSessions = [
//     {
//       id: 1,
//       date: "Mon . May 26",
//       title: "AI Tools for Operators",
//       time: "5:00 PM WAT",
//       speaker: "Tobi Adenkule",
//       image: aiToolsImg,
//       link: "/",
//     },
//     {
//       id: 2,
//       date: "Wed . May 28",
//       title: "Designing for AI era",
//       time: "6:00 PM WAT",
//       speaker: "Amaka Obi",
//       image: aiDesignImg,
//       link: "/",
//     },
//     {
//       id: 3,
//       date: "Fri . May 30",
//       title: "Shipping with Next.js",
//       time: "5:30 PM WAT",
//       speaker: "Daniel Okafor",
//       image: nextjsImg,
//       link: "/",
//     },
//     {
//       id: 4,
//       date: "Sat . May 31",
//       title: "Cybersecurity 101 AMA",
//       time: "11:00 AM WAT",
//       speaker: "Ifeoma Nwosu",
//       image: cyberImg,
//       link: "/",
//     },
//     {
//       id: 5,
//       date: "Mon . Jun 2",
//       title: "Performance Marketing masterclass",
//       time: "5:00 PM WAT",
//       speaker: "Chike Eze",
//       image: marketingImg,
//       link: "/",
//     },
//     {
//       id: 6,
//       date: "Wed . Jun 4",
//       title: "Founder OS: idea -> MVP",
//       time: "6:00 PM WAT",
//       speaker: "Kemi Adebayo",
//       image: founderImg,
//       link: "/",
//     },
//   ];

//   // FRAMER MOTION
//   const containerVariants = {
//     hidden: { opacity: 0 },
//     visible: {
//       opacity: 1,
//       transition: {
//         staggerChildren: 0.1,
//       },
//     },
//   };

//   const cardVariants = {
//     hidden: { opacity: 0, y: 20 },
//     visible: {
//       opacity: 1,
//       y: 0,
//       transition: { duration: 0.5, ease: "easeOut" },
//     },
//   };

//   return (
//     <div className="live-sessions-page">
      // {/* Header Section Container */}
//       <motion.div
//         initial={{ opacity: 0, y: 18 }}
//         animate={{ opacity: 1, y: 0 }}
//         transition={{ duration: 0.55, delay: 0.2, ease: "easeOut" }}
//       >
//         <p className="title">
//           <span>Live Sessions</span>
//         </p>
//         <h1>
//           Upcoming <span>live classes</span>
//         </h1>
//         <p className="des">
//           Free and cohort sessions, Show up, learn, ask anything
//         </p>
//       </motion.div>

//       {/* Cards Grid Container (Uses variants to coordinate children entry) */}
//       <motion.div
//         className="live-sessions-container"
//         variants={containerVariants}
//         initial="hidden"
//         animate="visible"
//       >
//         {liveSessions.map((session) => (
//           <motion.div
//             key={session.id}
//             className="live-session-card"
//             variants={cardVariants}
//           >
//             {/* Date Tag */}
//             <p className="date">
//               <span>{session.date}</span>
//             </p>

//             {/* Contextual Card Image Banner */}
//             {session.image && (
//               <div
//                 className="card-image-wrapper"
//               >
//                 <img
//                   src={session.image.src}
//                   alt={session.title}

//                 />
//               </div>
//             )}

//             {/* Session Title */}
//             <h2>{session.title}</h2>

//             {/* Meta Info: Time and Speaker Details */}
//             <div className="main">
//               <p className="time">
//                 <Clock size={15} /> {session.time}
//               </p>
//               <p className="speaker">
//                 <User size={15} /> {session.speaker}
//               </p>
//             </div>

//             {/* Action Call to Action */}
//             <Link className="btn" href={session.link}>
//               Join Session
//             </Link>
//           </motion.div>
//         ))}
//       </motion.div>
//     </div>
//   );
// }

//item
"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Clock, User, Calendar } from "lucide-react";
import "./page.css";

// ASSET IMPORTS
import aiToolsImg from "../../../public/images/ai-tools.jpg";
import aiDesignImg from "../../../public/images/ai-design.jpg";
import nextjsImg from "../../../public/images/nextjs-shipping.jpg";
import cyberImg from "../../../public/images/cybersecurity.jpg";
import marketingImg from "../../../public/images/marketing.jpg";
import founderImg from "../../../public/images/founder-os.jpg";

   // DATA: Live Sessions Array
   const liveSessions = [
  {
    id: 1,
    offset: 0,
    title: "AI Tools for Operators",
    slots: ["11:44 AM", "1:00 PM", "5:00 PM"],
    speaker: "Tobi Adenkule",
    img: aiToolsImg,
    path: "/",
  },
  {
    id: 2,
    offset: 2,
    title: "Designing for AI era",
    slots: ["10:00 AM", "2:00 PM", "6:00 PM"],
    speaker: "Amaka Obi",
    img: aiDesignImg,
    path: "/",
  },
  {
    id: 3,
    offset: 4,
    title: "Shipping with Next.js",
    slots: ["11:30 AM", "3:30 PM", "5:30 PM"],
    speaker: "Daniel Okafor",
    img: nextjsImg,
    path: "/",
  },
  {
    id: 4,
    offset: 5,
    title: "Cybersecurity 101 AMA",
    slots: ["9:00 AM", "11:00 AM", "4:00 PM"],
    speaker: "Ifeoma Nwosu",
    img: cyberImg,
    path: "/",
  },
  {
    id: 5,
    offset: 7,
    title: "Performance Marketing masterclass",
    slots: ["12:00 PM", "3:00 PM", "5:00 PM"],
    speaker: "Chike Eze",
    img: marketingImg,
    path: "/",
  },
  {
    id: 6,
    offset: 9,
    title: "Founder OS: idea -> MVP",
    slots: ["10:00 AM", "1:00 PM", "6:00 PM"],
    speaker: "Kemi Adebayo",
    img: founderImg,
    path: "/",
  },
];

export default function LiveSessionsPage() {
  const [timeStr, setTimeStr] = useState("");
  const [pickedSlots, setPickedSlots] = useState({});

  // Live ticking clock for WAT timezone
  useEffect(() => {
    const tick = () => {
      const timeNow = new Date();
      const options = {
        timeZone: "Africa/Lagos",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: true,
      };
      setTimeStr(new Intl.DateTimeFormat("en-US", options).format(timeNow));
    };

    tick();
    const clockEngine = setInterval(tick, 1000);
    return () => clearInterval(clockEngine);
  }, []);

  // Helper to handle timeline date offsets
  const getTimelineDate = (daysAhead) => {
    const targetDate = new Date();
    targetDate.setDate(targetDate.getDate() + daysAhead);
    return new Intl.DateTimeFormat("en-US", {
      weekday: "long",
      month: "short",
      day: "numeric",
    }).format(targetDate);
  };

  const selectTime = (id, time) => {
    setPickedSlots((prev) => ({ ...prev, [id]: time }));
  };


  // FRAMER MOTION
  const containerVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: "easeOut" },
    },
  };

  const cardVariants = {
    initial: { opacity: 0, y: 90 },
    whileInView: { opacity: 1, y: 0 },
    transition: { duration: 0.5 },
    viewport: { once: false },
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

        {/* Clock Widget */}
        <motion.div
          className="live-clock-widget"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <span className="live-pulse"></span>
          <p>
            <strong>{timeStr || "Connecting..."}</strong>
          </p>
        </motion.div>
      </motion.div>

      {/* Cards Grid Container (Uses variants to coordinate children entry) */}
      <motion.div
        className="live-sessions-container"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {liveSessions.map((session) => {
          const hasSelected = !!pickedSlots[session.id];

          return (
            <motion.div
              initial={{ opacity: 0, y: 90 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: false }}
              key={session.id}
              className={`live-session-card ${hasSelected ? "active-card" : ""}`}
              variants={cardVariants}
              whileHover={{
                y: -5,
                scale: 1.01,
                boxShadow: "0px 10px 25px rgba(0,0,0,0.12)",
              }}
              whileTap={{ scale: 0.99 }}
              layout
            >
              {/* Date Tag */}
              <p className="date">
                <Calendar
                  size={13}
                  style={{ marginRight: "4px", display: "inline" }}
                />
                <span>{getTimelineDate(session.offset)}</span>
              </p>

              {/* Card Image */}
              {session.img && (
                <div className="card-image-wrapper">
                  <img src={session.img.src} alt={session.title} />
                </div>
              )}

              {/* title */}
              <h2>{session.title}</h2>

              <div className="main">
                <div className="time">
                  <p className="time">
                    <Clock size={15} />
                  </p>
                  <div className="slots">
                    {session.slots.map((slot) => (
                      <button
                        key={slot}
                        type="button"
                        className={`slot-pill ${pickedSlots[session.id] === slot ? "selected" : ""}`}
                        onClick={() => selectTime(session.id, slot)}
                      >
                        {slot}
                      </button>
                    ))}
                  </div>
                  <p>(WAT)</p>
                </div>

                {/* Speaker */}
                <p className="speaker">
                  <User size={15} /> {session.speaker}
                </p>
              </div>

              {/* Call to Action */}
              <Link className="btn" href={session.path}>
                {pickedSlots[session.id]
                  ? `Join ${pickedSlots[session.id]} Session`
                  : " Join Session"}
              </Link>
            </motion.div>
          );
        })}
      </motion.div>
    </div>
  );
}
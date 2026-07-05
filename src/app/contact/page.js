"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Mail, Calendar, MessageCircle } from "lucide-react";

export default function page() {
  return (
    <motion.main
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
    >
      {/* HERO SECTION */}
      <motion.section
        className="max-w-7xl mx-auto px-6 py-20"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <span className="bg-gradient-to-r from-[#3B82F6] via-[#8B5CF6] to-[#EC4899] bg-clip-text text-transparent font-semibold uppercase">
          Contact
        </span>

        <h1 className="text-5xl md:text-6xl font-bold mt-4">
          Let's{" "}
          <span className="bg-gradient-to-r from-[#8B5CF6] to-[#EC4899] bg-clip-text text-transparent">
            talk.
          </span>
        </h1>

        <p className="text-[#5F636F] mt-4 text-xl font-semibold">
          Send a message, book a session, or hit us up on WhatsApp.
        </p>
      </motion.section>

      {/* FORMS SECTION */}
      <section className="max-w-7xl mx-auto px-6">
        <motion.div
          className="grid grid-cols-1 lg:grid-cols-2 gap-8"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          {/* SEND MESSAGE */}
          <div className="bg-white border border-gray-200 rounded-3xl p-8 transition-all duration-300 hover:shadow-xl">
            <Mail className="text-[#8B5CF6] mb-4" size={28} />

            <h2 className="text-black text-3xl font-bold mb-8">
              Send a message
            </h2>

            <div className="space-y-5">
              <div>
                <label className="block text-[#5F636F] font-semibold text-sm mb-2">
                  Name *
                </label>

                <input
                  type="text"
                  className="w-full border border-gray-300 rounded-3xl p-4 outline-none transition-all focus:border-[#8B5CF6] focus:ring-4 focus:ring-purple-100"
                />
              </div>

              <div>
                <label className="block text-[#5F636F] font-semibold text-sm  mb-2">
                  Email *
                </label>

                <input
                  type="email"
                  className="w-full border border-gray-300 rounded-3xl p-4 outline-none transition-all focus:border-[#8B5CF6] focus:ring-4 focus:ring-purple-100"
                />
              </div>

              <div>
                <label className="block text-[#5F636F] font-semibold text-sm  mb-2">
                  Message *
                </label>

                <textarea
                  rows={5}
                  className="w-full border border-gray-300 rounded-3xl p-4 outline-none transition-all focus:border-[#8B5CF6] focus:ring-4 focus:ring-purple-100"
                ></textarea>
              </div>

              <button className="w-full bg-gradient-to-r from-[#3B82F6] via-[#8B5CF6] to-[#EC4899] text-white py-4 rounded-full font-semibold shadow-sm transition duration-300 hover:scale-[1.02] hover:shadow-xl active:scale-[0.98] cursor-pointer">
                Send Message
              </button>
            </div>
          </div>

          {/* BOOK SESSION */}
          <div className="bg-white border border-gray-200 rounded-3xl p-8 transition-all duration-300 hover:shadow-xl">
            <Calendar className="text-[#8B5CF6] mb-4" size={28} />

            <h2 className="text-black text-3xl font-bold mb-8">
              Book a session
            </h2>

            <div className="space-y-5">
              <div>
                <label className="block text-[#5F636F] font-semibold text-sm mb-2">
                  Name *
                </label>

                <input
                  type="text"
                  className="w-full border border-gray-300 rounded-3xl p-4 outline-none transition-all focus:border-[#8B5CF6] focus:ring-4 focus:ring-purple-100"
                />
              </div>

              <div>
                <label className="block text-[#5F636F] font-semibold text-sm mb-2">
                  Course interest *
                </label>

                <input
                  type="text"
                  className="w-full border border-gray-300 rounded-3xl p-4 outline-none transition-all focus:border-[#8B5CF6] focus:ring-4 focus:ring-purple-100"
                />
              </div>

              <div>
                <label className="block text-[#5F636F] font-semibold text-sm mb-2">
                  Preferred time
                </label>

                <input
                  type="datetime-local"
                  className="w-full border border-gray-300 rounded-3xl p-4 outline-none transition-all focus:border-[#8B5CF6] focus:ring-4 focus:ring-purple-100"
                />
              </div>

              <div>
                <label className="block text-[#5F636F] font-semibold text-sm mb-2">
                  Reason
                </label>

                <textarea
                  rows={4}
                  className="w-full border border-gray-300 rounded-3xl p-4 outline-none transition-all focus:border-[#8B5CF6] focus:ring-4 focus:ring-purple-100"
                ></textarea>
              </div>

              <button className="w-full bg-gradient-to-r from-[#3B82F6] via-[#8B5CF6] to-[#EC4899] text-white py-4 rounded-full font-semibold shadow-sm transition duration-300 hover:scale-[1.02] hover:shadow-xl active:scale-[0.98] cursor-pointer">
                Book Session
              </button>
            </div>
          </div>
        </motion.div>
      </section>

      {/* WHATSAPP CTA */}
      <section className="max-w-7xl mx-auto px-6 py-16">
        <div className="rounded-3xl bg-gradient-to-r from-blue-100 to-pink-100 p-12 text-center transition-all duration-300 hover:shadow-xl">
          <MessageCircle className="mx-auto text-[#8B5CF6]" size={40} />

          <h2 className="text-black text-4xl font-bold mt-4">
            Prefer WhatsApp?
          </h2>

          <p className="text-[#5F636F] text-xl font-medium mt-3 mb-6">
            Get instant answers from our admin team.
          </p>

          <Link href="http://wa.me/2349019338724" target="_blank" className="mt-8 bg-white px-8 py-3 rounded-full font-medium shadow-sm transition duration-300 hover:scale-[1.05]  cursor-pointer">
            Open WhatsApp
          </Link>
        </div>
      </section>
    </motion.main>
  );
}

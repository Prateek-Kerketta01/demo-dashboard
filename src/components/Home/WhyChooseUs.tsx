"use client";

import React from "react";
import { Leaf, ShieldCheck, Truck, Sprout } from "lucide-react";
import { motion } from "framer-motion";

const features = [
  {
    icon: Leaf,
    title: "100% Organic Seeds",
    desc: "Naturally sourced premium seeds with trusted quality.",
  },
  {
    icon: ShieldCheck,
    title: "High Germination",
    desc: "Tested for strong growth and reliable results.",
  },
  {
    icon: Truck,
    title: "Fast Delivery",
    desc: "Quick and secure shipping across India.",
  },
  {
    icon: Sprout,
    title: "Growing Guidance",
    desc: "Expert support for beginners and home gardeners.",
  },
];

export default function WhyChooseUs() {
  return (
    <section className="py-28 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        {/* Heading */}
        <div className="text-center mb-16">
          <p className="uppercase tracking-[0.25em] text-sm text-neutral-500 mb-4">
            Why Choose Us
          </p>

          <h2 className="text-4xl md:text-6xl font-semibold text-[#1F2B1E] mb-6">
            Grow With Confidence
          </h2>

          <p className="max-w-2xl mx-auto text-neutral-600 text-lg">
            Premium quality seeds, expert support, and a growing experience
            designed for modern gardeners.
          </p>
        </div>

        {/* Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((item, index) => (
            <motion.div
              key={index}
              whileHover={{ y: -8 }}
              transition={{ duration: 0.3 }}
              className="
p-10
rounded-[30px]
bg-[#F8F5EE]
text-center
shadow-sm
hover:shadow-xl
transition
"
            >
              <item.icon size={46} className="mx-auto mb-6 text-[#2E4737]" />

              <h3 className="text-2xl font-semibold mb-4 text-[#1F2B1E]">
                {item.title}
              </h3>

              <p className="text-neutral-600 leading-relaxed">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

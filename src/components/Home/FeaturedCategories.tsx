"use client";

import React from "react";
import { ArrowRight } from "lucide-react";
import { motion } from "motion/react";

const categories = [
  {
    title: "Vegetable Seeds",
    desc: "Grow nutritious seasonal vegetables.",
    image:
      "https://images.unsplash.com/photo-1471193945509-9ad0617afabf?q=80&w=1200",
  },
  {
    title: "Flower Seeds",
    desc: "Beautiful blooms for every garden.",
    image:
      "https://images.unsplash.com/photo-1468327768560-75b778cbb551?q=80&w=1200",
  },
  {
    title: "Herb Garden Kits",
    desc: "Fresh herbs for kitchen living.",
    image:
      "https://images.unsplash.com/photo-1466692476868-aef1dfb1e735?q=80&w=1200",
  },
  {
    title: "Gardening Essentials",
    desc: "Tools and essentials for growing.",
    image:
      "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?q=80&w=1200",
  },
];

export default function FeaturedCategories() {
  return (
    <section className="py-28 bg-[#F8F5EE]">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        {/* Section Heading */}
        <div className="text-center mb-16">
          <p className="uppercase tracking-[0.3em] text-sm text-neutral-500 mb-4">
            Curated Collections
          </p>

          <h2 className="text-4xl md:text-6xl font-semibold text-[#1F2B1E] mb-6">
            Shop by Category
          </h2>

          <p className="max-w-2xl mx-auto text-neutral-600 text-lg">
            Explore premium seed collections and curated grow kits crafted for
            modern gardeners.
          </p>
        </div>

        {/* Category Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {categories.map((item, index) => (
            <motion.div
              key={index}
              whileHover={{ y: -8 }}
              transition={{ duration: 0.3 }}
              className="group relative h-[460px] rounded-[32px] overflow-hidden cursor-pointer shadow-sm"
            >
              {/* Background Image */}
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-full object-cover group-hover:scale-110 transition duration-700"
              />

              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />

              {/* Content */}
              <div className="absolute bottom-8 left-8 right-8 text-white">
                <h3 className="text-2xl font-semibold mb-3">{item.title}</h3>

                <p className="text-sm text-gray-200 mb-6 leading-relaxed">
                  {item.desc}
                </p>

                <button className="flex items-center gap-2 font-medium group-hover:gap-3 transition-all">
                  Explore Collection
                  <ArrowRight size={18} />
                </button>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Optional Bottom CTA */}
        <div className="text-center mt-16">
          <button
            className="
px-8 py-4
rounded-full
bg-[#2E4737]
text-white
font-medium
hover:scale-105
transition
"
          >
            View All Categories
          </button>
        </div>
      </div>
    </section>
  );
}

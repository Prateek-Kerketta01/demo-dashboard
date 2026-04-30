"use client";

import React from "react";
import { ArrowRight, Star } from "lucide-react";
import { motion } from "framer-motion";

const products = [
  {
    name: "Tomato Heirloom Seeds",
    price: "₹499",
    img: "https://images.unsplash.com/photo-1471193945509-9ad0617afabf?q=80&w=1200",
  },
  {
    name: "Organic Basil Grow Kit",
    price: "₹799",
    img: "https://images.unsplash.com/photo-1466692476868-aef1dfb1e735?q=80&w=1200",
  },
  {
    name: "Sunflower Premium Pack",
    price: "₹399",
    img: "https://images.unsplash.com/photo-1468327768560-75b778cbb551?q=80&w=1200",
  },
  {
    name: "Kitchen Garden Starter Box",
    price: "₹999",
    img: "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?q=80&w=1200",
  },
];

export default function BestSellers() {
  return (
    <section className="py-28 bg-[#F8F5EE]">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-16">
          <div>
            <p className="uppercase tracking-[0.25em] text-sm text-neutral-500 mb-4">
              Most Loved
            </p>

            <h2 className="text-4xl md:text-6xl font-semibold text-[#1F2B1E]">
              Best Sellers
            </h2>
          </div>

          <button
            className="
px-7 py-4
rounded-full
border border-neutral-300
hover:bg-white
transition
"
          >
            View All
          </button>
        </div>

        {/* Product Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {products.map((item, index) => (
            <motion.div
              key={index}
              whileHover={{ y: -8 }}
              transition={{ duration: 0.3 }}
              className="
bg-white
rounded-[30px]
overflow-hidden
shadow-sm
group
"
            >
              <div className="h-72 overflow-hidden">
                <img
                  src={item.img}
                  alt={item.name}
                  className="
w-full h-full object-cover
group-hover:scale-110
transition duration-700
"
                />
              </div>

              <div className="p-6">
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={15} fill="currentColor" />
                  ))}
                </div>

                <h3 className="text-xl font-medium mb-3 text-[#1F2B1E]">
                  {item.name}
                </h3>

                <p className="text-[#2E4737] text-lg font-semibold mb-6">
                  {item.price}
                </p>

                <button
                  className="
w-full
py-3
rounded-full
bg-[#2E4737]
text-white
font-medium
hover:scale-[1.02]
transition
"
                >
                  Add To Cart
                </button>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16">
          <button className="inline-flex items-center gap-2 font-medium">
            Explore All Products
            <ArrowRight size={18} />
          </button>
        </div>
      </div>
    </section>
  );
}

"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ArrowRight, Phone, Leaf, ShieldCheck, Truck } from "lucide-react";
import { useRouter } from "next/navigation";

const slides = [
  {
    image:
      "https://images.unsplash.com/photo-1466692476868-aef1dfb1e735?q=80&w=2000",
    title: "Grow Nature in Every Corner",
    subtitle:
      "Premium organic seeds, gardening essentials, and curated grow kits for modern homes.",
  },
  {
    image:
      "https://images.unsplash.com/photo-1464226184884-fa280b87c399?q=80&w=2000",
    title: "Harvest Wellness at Home",
    subtitle:
      "From heirloom vegetables to exotic herbs, start your sustainable journey today.",
  },
  {
    image:
      "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?q=80&w=2000",
    title: "Curated Seeds for Beautiful Gardens",
    subtitle:
      "Designed for beginners and experts with premium quality and trusted guidance.",
  },
];

export default function Hero() {
  const [current, setCurrent] = useState(0);
  const route = useRouter();

  useEffect(() => {
    const autoSlide = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 6000);

    return () => clearInterval(autoSlide);
  }, []);

  return (
    <>
      <section className="relative min-h-screen w-full overflow-hidden ">
        {/* Slides */}
        <div className="absolute inset-0">
          {slides.map((slide, index) => (
            <motion.div
              key={index}
              className="absolute inset-0"
              initial={false}
              animate={{
                opacity: current === index ? 1 : 0,
                scale: current === index ? 1 : 1.04,
              }}
              transition={{
                opacity: {
                  duration: 1.6,
                  ease: "easeInOut",
                },
                scale: {
                  duration: 6,
                },
              }}
            >
              <img
                src={slide.image}
                alt=""
                className="w-full h-full object-cover"
              />

              <div className="absolute inset-0 bg-black/45" />
            </motion.div>
          ))}
        </div>

        {/* Content */}
        <div className="relative z-20 min-h-screen max-w-7xl mx-auto px-6 lg:px-10 flex items-center">
          <div className="max-w-3xl text-white">
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              
              className="inline-block mb-5 px-5 py-2 rounded-full bg-white/15 backdrop-blur-md border border-white/20 text-sm tracking-wider"
            >
              Premium Organic Gardening
            </motion.span>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-5xl md:text-7xl font-semibold leading-tight mb-6"
            >
              {slides[current].title}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35 }}
              className="text-lg md:text-xl text-gray-200 leading-relaxed max-w-2xl mb-10"
            >
              {slides[current].subtitle}
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="flex flex-wrap gap-4"
            >
              <button
              onClick={() =>{
                route.push("/shopping");
              }}
               className="group px-8 py-4 rounded-full bg-[#2E4737] hover:scale-105 transition font-medium flex items-center gap-3">
                Start Shopping
                <ArrowRight className="group-hover:translate-x-1 transition" />
              </button>

              <button
                onClick={() =>{
                  route.push("/contact");
                }}
                className="px-8 py-4 rounded-full border border-white/30 bg-white/10 backdrop-blur-md hover:bg-white/20 transition flex items-center gap-3">
                <Phone size={18} />
                Contact Us
              </button>
            </motion.div>

            {/* Trust Badges */}
            <div className="flex flex-wrap gap-6 mt-14 text-sm text-gray-200">
              <div className="flex items-center gap-2">
                <Leaf size={18} />
                100% Organic
              </div>

              <div className="flex items-center gap-2">
                <ShieldCheck size={18} />
                Non-GMO Seeds
              </div>

              <div className="flex items-center gap-2">
                <Truck size={18} />
                Fast Delivery
              </div>
            </div>
          </div>
        </div>

        {/* Slide Indicators */}
        <div className="absolute bottom-12 left-1/2 -translate-x-1/2 z-30 flex gap-3">
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrent(index)}
              className={`rounded-full transition-all duration-300 ${
                current === index ? "w-10 h-3 bg-white" : "w-3 h-3 bg-white/40"
              }`}
            />
          ))}
        </div>
      </section>
      <div className="w-full bg-[#1E2F24] text-white text-sm tracking-wide py-2 overflow-hidden">
        <motion.div
          animate={{ x: ["100%", "-100%"] }}
          transition={{
            duration: 18,
            repeat: Infinity,
            ease: "linear",
          }}
          className="whitespace-nowrap"
        >
          Free Shipping Above ₹999 • Premium Organic Seeds • Spring Collection
          Live
        </motion.div>
      </div>
    </>
  );
}

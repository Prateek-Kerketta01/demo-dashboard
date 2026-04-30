"use client";

import React, { useState, useEffect } from "react";
import {
  Menu,
  Search,
  Heart,
  ShoppingBag,
  User,
  ChevronDown,
} from "lucide-react";
import { motion, number } from "motion/react";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [open, setOpen] = useState<string | null>(null)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = ["Seeds", "Plants", "Grow Kits", "Essentials", "Learn"];

  const DropDown = ({item} : {item:string}) =>{
    return (
      <div className="absolute bg-white top-full px-15 py-20">
        {item}
      </div>
    )
  }

  return (
    <>
      {/* Header */}
      <header
        className={`fixed top-4 left-0 w-full z-50 transition-all duration-500  `}
      >
        <div
          className={`max-w-7xl mx-auto px-6 lg:px-10 rounded-full bg-white
        
        ${
          scrolled
            ? "bg-white  shadow-sm border-b border-neutral-200"
            : "bg-white/30 backdrop-blur-xl border-b border-white/30 shadow-sm"
        }`}
        >
          <div className="h-20 flex items-center justify-between  ">
            <div className="flex items-center gap-3">
              <div
                className={`w-10 h-10 rounded-full bg-[#2E4737] flex items-center justify-center text-white font-semibold
                ${scrolled ? "bg-red-900" : ""}`}
              >
                🌿
              </div>

              <div>
                <h1 className="text-xl font-semibold tracking-tight text-[#1F2B1E]">
                  Verdura
                </h1>
                <p className="text-[11px] uppercase tracking-[0.25em] text-black">
                  Organic Living
                </p>
              </div>
            </div>

            {/* Desktop Nav */}
            <nav className="hidden lg:flex items-center gap-8">
              {navItems.map((item) => (
                <button
                onMouseEnter={() =>setOpen(item)}
                onMouseLeave={() =>setOpen(null)}
                  key={item}
                  className={`flex  relative items-center gap-1 text-[15px] font-medium
                   text-neutral-700 hover:text-[#2E4737] transition
                   ${scrolled ? "text-black": "text-white"}`}
                >
                  {item}
                  <ChevronDown size={15} />
                  {/* {open === item && <DropDown item={item}/>} */}
                </button>
              ))}
            </nav>

            {/* Right Actions */}
            <div className="hidden lg:flex items-center gap-5">
              <Search className="w-5 h-5 cursor-pointer text-neutral-700" />
              <Heart className="w-5 h-5 cursor-pointer text-neutral-700" />
              <User className="w-5 h-5 cursor-pointer text-neutral-700" />
              <ShoppingBag className="w-5 h-5 cursor-pointer text-neutral-700" />

              <button className="ml-3 px-6 py-3 rounded-full bg-[#2E4737] text-white font-medium hover:scale-105 transition">
                Shop Seeds
              </button>
            </div>

            {/* Mobile */}
            <button
              className="lg:hidden"
              onClick={() => setMobileOpen(!mobileOpen)}
            >
              <Menu size={28} />
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -40 }}
            animate={{ opacity: 1, y: 0 }}
            className="lg:hidden bg-white shadow-xl border-t"
          >
            <div className="p-6 space-y-5">
              {navItems.map((item) => (
                <div
                  key={item}
                  className="text-lg font-medium text-neutral-800 border-b pb-3"
                >
                  {item}
                </div>
              ))}

              <button className="w-full py-3 rounded-full bg-[#2E4737] text-white mt-4">
                Shop Seeds
              </button>
            </div>
          </motion.div>
        )}
      </header>
    </>
  );
}

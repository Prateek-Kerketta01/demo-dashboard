"use client";

import React from "react";
import { Send, MapPin, Mail, Phone } from "lucide-react";
import { Facebook, Instagram, Twitter } from "@deemlol/next-icons";

export default function Footer() {
  return (
    <footer className="bg-[#1E2F24] text-white">
      {/* Top */}
      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-20">
        <div className="grid lg:grid-cols-5 gap-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-full bg-[#2E4737] flex items-center justify-center text-xl">
                🌿
              </div>

              <div>
                <h2 className="text-2xl font-semibold">Verdura</h2>

                <p className="text-sm text-gray-400 uppercase tracking-[0.2em]">
                  Organic Living
                </p>
              </div>
            </div>

            <p className="text-gray-300 leading-relaxed max-w-md mb-8">
              Premium organic seeds, curated grow kits, and gardening essentials
              crafted for modern homes and sustainable living.
            </p>

            {/* Newsletter */}
            <div>
              <h4 className="font-medium mb-4">Join our gardening journal</h4>

              <div className="flex rounded-full overflow-hidden border border-white/15 bg-white/10 backdrop-blur-md max-w-md">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="flex-1 px-6 py-4 bg-transparent outline-none placeholder:text-gray-400"
                />

                <button className="px-6 bg-[#C7A86D] text-black hover:opacity-90 transition">
                  <Send size={18} />
                </button>
              </div>
            </div>
          </div>

          {/* Shop */}
          <div>
            <h4 className="text-lg font-medium mb-6">Shop</h4>

            <ul className="space-y-4 text-gray-300">
              <li>
                <a href="#">Seeds</a>
              </li>
              <li>
                <a href="#">Grow Kits</a>
              </li>
              <li>
                <a href="#">Plants</a>
              </li>
              <li>
                <a href="#">Gardening Tools</a>
              </li>
              <li>
                <a href="#">Gift Collections</a>
              </li>
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-medium mb-6">Quick Links</h4>

            <ul className="space-y-4 text-gray-300">
              <li>
                <a href="#">About Us</a>
              </li>
              <li>
                <a href="#">Blog</a>
              </li>
              <li>
                <a href="#">Shipping</a>
              </li>
              <li>
                <a href="#">FAQs</a>
              </li>
              <li>
                <a href="#">Contact</a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-lg font-medium mb-6">Contact</h4>

            <div className="space-y-5 text-gray-300">
              <div className="flex gap-3">
                <MapPin size={18} />
                <span>Ranchi, Jharkhand, India</span>
              </div>

              <div className="flex gap-3">
                <Mail size={18} />
                <span>hello@verdura.com</span>
              </div>

              <div className="flex gap-3">
                <Phone size={18} />
                <span>+91 98765 43210</span>
              </div>
            </div>

            {/* Social */}
            <div className="flex gap-4 mt-8">
              {[Instagram, Twitter, Facebook].map((Icon, i) => (
                <button
                  key={i}
                  className="w-11 h-11 rounded-full border border-white/15 bg-white/10 hover:bg-white/20 transition flex items-center justify-center"
                >
                  <Icon size={18} />
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 py-6 flex flex-col md:flex-row justify-between gap-4 text-sm text-gray-400">
          <p>© 2026 Verdura. All rights reserved.</p>

          <div className="flex gap-6">
            <a href="#">Privacy Policy</a>
            <a href="#">Terms</a>
            <a href="#">Refund Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

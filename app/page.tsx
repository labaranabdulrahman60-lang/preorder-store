"use client";

import { useState } from "react";

const FEATURED = [
  { id: 1, name: "Wireless Earbuds", price: "₦18,000", tag: "Popular" },
  { id: 2, name: "Phone Case Pro", price: "₦4,500", tag: "New" },
  { id: 3, name: "USB-C Charger 65W", price: "₦12,000", tag: "Restocked" },
  { id: 4, name: "Smart Watch Band", price: "₦7,200", tag: "Popular" },
];

export default function Home() {
  const [active, setActive] = useState(0);

  return (
    <main className="min-h-screen bg-[#fafafa] text-gray-900 antialiased">
      {/* Header */}
      <header className="sticky top-0 z-30 border-b border-gray-200/70 bg-[#fafafa]/80 backdrop-blur">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="text-lg font-bold tracking-tight">
            PreOrder<span className="text-blue-600">Store</span>
          </div>
          <nav className="hidden md:flex items-center gap-7 text-sm text-gray-600">
            <a href="#" className="hover:text-gray-900 transition">Products</a>
            <a href="#" className="hover:text-gray-900 transition">Track Order</a>
            <a href="#" className="hover:text-gray-900 transition">Login</a>
            <a href="#" className="px-4 py-2 bg-gray-900 text-white rounded-lg text-sm font-medium hover:bg-gray-700 transition">
              Sign Up
            </a>
          </nav>
        </div>
      </header>

      {/* Hero + interactive product preview */}
      <section className="max-w-6xl mx-auto px-6 pt-16 pb-20 grid md:grid-cols-2 gap-12 items-center">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-white border border-gray-200 rounded-full text-xs font-medium text-gray-600">
            <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
            Pre-order from China · Delivered to Nigeria
          </div>
          <h1 className="mt-6 text-4xl md:text-5xl font-bold tracking-tight leading-[1.1]">
            Quality products,
            <br />
            <span className="text-blue-600">delivered to your door.</span>
          </h1>
          <p className="mt-5 text-gray-600 text-lg max-w-md">
            Browse our catalog of China-sourced goods. Pre-order today, track every step,
            and receive it at your location.
          </p>
          <div className="mt-8 flex gap-3">
            <a href="#" className="px-5 py-3 bg-blue-600 text-white rounded-xl font-medium hover:bg-blue-700 transition">
              Browse Products
            </a>
            <a href="#how" className="px-5 py-3 border border-gray-300 rounded-xl font-medium hover:bg-white transition">
              How it works
            </a>
          </div>
        </div>

        {/* Interactive product showcase */}
        <div className="relative">
          <div className="absolute -inset-4 bg-gradient-to-tr from-blue-100 via-purple-100 to-pink-100 rounded-3xl blur-2xl opacity-70" />
          <div className="relative rounded-2xl bg-white border border-gray-200 shadow-sm p-6">
            <div className="flex items-center justify-between mb-5">
              <span className="text-xs uppercase tracking-wider text-gray-500 font-semibold">
                Featured
              </span>
              <span className="text-xs text-gray-400">Tap to preview</span>
            </div>
            <div className="grid grid-cols-2 gap-3">
              {FEATURED.map((item, i) => (
                <button
                  key={item.id}
                  onMouseEnter={() => setActive(i)}
                  onFocus={() => setActive(i)}
                  className={`text-left p-4 rounded-xl border transition-all duration-200 ${
                    active === i
                      ? "border-blue-500 bg-blue-50 shadow-sm -translate-y-0.5"
                      : "border-gray-200 bg-white hover:border-gray-300"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-semibold uppercase tracking-wider text-blue-600">
                      {item.tag}
                    </span>
                    <span className="w-1.5 h-1.5 rounded-full bg-gray-300" />
                  </div>
                  <div className="mt-3 font-medium text-sm text-gray-900">
                    {item.name}
                  </div>
                  <div className="mt-1 text-xs text-gray-500">{item.price}</div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section id="how" className="max-w-6xl mx-auto px-6 pb-24">
        <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-center mb-2">
          How it works
        </h2>
        <p className="text-center text-gray-500 mb-12 text-sm">Three simple steps from order to doorstep.</p>
        <div className="grid md:grid-cols-3 gap-5">
          {[
            { n: "01", t: "Browse & order", d: "Pick what you want and place your pre-order with secure payment." },
            { n: "02", t: "We source & ship", d: "We purchase from suppliers in China and ship to Nigeria." },
            { n: "03", t: "Track & receive", d: "Track every stage — from purchase to your doorstep." },
          ].map((s) => (
            <div
              key={s.n}
              className="group p-6 rounded-2xl bg-white border border-gray-200 hover:border-gray-900 hover:-translate-y-1 hover:shadow-lg transition-all duration-200"
            >
              <div className="text-blue-600 font-bold text-sm">{s.n}</div>
              <h3 className="mt-3 font-semibold">{s.t}</h3>
              <p className="mt-2 text-gray-600 text-sm">{s.d}</p>
              <div className="mt-4 h-0.5 w-8 bg-gray-200 group-hover:w-16 group-hover:bg-blue-600 transition-all duration-300" />
            </div>
          ))}
        </div>
      </section>

      {/* CTA band */}
      <section className="max-w-6xl mx-auto px-6 pb-24">
        <div className="relative rounded-3xl bg-gray-900 text-white p-10 md:p-14 overflow-hidden">
          <div className="absolute -top-10 -right-10 w-60 h-60 rounded-full bg-blue-600/20 blur-3xl" />
          <div className="relative flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div>
              <h3 className="text-2xl md:text-3xl font-bold tracking-tight">Start your first order today.</h3>
              <p className="mt-2 text-gray-300 text-sm max-w-md">
                Create an account in seconds, pre-order with confidence, and track it all the way.
              </p>
            </div>
            <a href="#" className="px-6 py-3 bg-white text-gray-900 rounded-xl font-semibold hover:bg-gray-100 transition shrink-0">
              Create account
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-200 py-8 text-center text-sm text-gray-500">
        © 2027 PreOrder Store. All rights reserved.
      </footer>
    </main>
  );
}
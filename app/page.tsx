"use client";

import { useState, useEffect } from "react";

const FEATURED = [
  { id: 1, name: "Wireless Earbuds", price: "₦18,000", tag: "Popular", color: "from-blue-500 to-indigo-500" },
  { id: 2, name: "Phone Case Pro", price: "₦4,500", tag: "New", color: "from-emerald-500 to-teal-500" },
  { id: 3, name: "USB-C Charger 65W", price: "₦12,000", tag: "Restocked", color: "from-amber-500 to-orange-500" },
  { id: 4, name: "Smart Watch Band", price: "₦7,200", tag: "Popular", color: "from-pink-500 to-rose-500" },
];

const STEPS = [
  { n: "01", t: "Browse & pre-order", d: "Pick what you want. Pay securely with Paystack." },
  { n: "02", t: "We source & ship", d: "We buy from verified suppliers in China and ship to Nigeria." },
  { n: "03", t: "Track & receive", d: "Follow every stage. Delivered to your door." },
];

export default function Home() {
  const [active, setActive] = useState(0);
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <main className="min-h-screen bg-white text-gray-900 antialiased">
      {/* ── Header ─────────────────────────────────────────── */}
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-white/90 backdrop-blur-xl border-b border-gray-200/60"
            : "bg-white/60 backdrop-blur border-b border-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-14 sm:h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-blue-600 to-indigo-600" />
            <span className="font-semibold tracking-tight text-[15px]">
              PreOrder<span className="text-blue-600">Store</span>
            </span>
          </div>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-8 text-[13px] text-gray-600">
            <a href="#products" className="hover:text-gray-900 transition">Products</a>
            <a href="#how" className="hover:text-gray-900 transition">How it works</a>
            <a href="#track" className="hover:text-gray-900 transition">Track</a>
            <a href="#" className="hover:text-gray-900 transition">Sign in</a>
            <a href="#" className="px-4 py-2 rounded-full bg-gray-900 text-white text-[13px] font-medium hover:bg-gray-700 transition">
              Get started
            </a>
          </nav>

          {/* Mobile menu button */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden p-2 -mr-2"
            aria-label="Menu"
          >
            <div className="w-5 flex flex-col gap-1">
              <span className={`h-0.5 bg-gray-900 transition ${menuOpen ? "rotate-45 translate-y-1.5" : ""}`} />
              <span className={`h-0.5 bg-gray-900 transition ${menuOpen ? "opacity-0" : ""}`} />
              <span className={`h-0.5 bg-gray-900 transition ${menuOpen ? "-rotate-45 -translate-y-1.5" : ""}`} />
            </div>
          </button>
        </div>

        {/* Mobile menu dropdown */}
        {menuOpen && (
          <div className="md:hidden border-t border-gray-200 bg-white">
            <div className="px-4 py-4 flex flex-col gap-3 text-[15px]">
              <a href="#products" onClick={() => setMenuOpen(false)} className="py-2">Products</a>
              <a href="#how" onClick={() => setMenuOpen(false)} className="py-2">How it works</a>
              <a href="#track" onClick={() => setMenuOpen(false)} className="py-2">Track</a>
              <a href="#" onClick={() => setMenuOpen(false)} className="py-2">Sign in</a>
              <a href="#" onClick={() => setMenuOpen(false)} className="mt-2 px-4 py-3 rounded-xl bg-gray-900 text-white text-center font-medium">
                Get started
              </a>
            </div>
          </div>
        )}
      </header>

      {/* ── Hero ───────────────────────────────────────────── */}
      <section className="relative pt-24 sm:pt-32 pb-16 sm:pb-24 overflow-hidden">
        <div className="absolute -top-40 -left-40 w-[400px] sm:w-[500px] h-[400px] sm:h-[500px] bg-blue-200/40 rounded-full blur-3xl" />
        <div className="absolute -top-20 right-0 w-[300px] sm:w-[400px] h-[300px] sm:h-[400px] bg-purple-200/40 rounded-full blur-3xl" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/70 backdrop-blur border border-gray-200 text-[11px] sm:text-[12px] font-medium text-gray-600 mb-6 sm:mb-8">
              <span className="relative flex w-1.5 h-1.5">
                <span className="absolute inset-0 rounded-full bg-emerald-500 animate-ping" />
                <span className="relative rounded-full bg-emerald-500 w-1.5 h-1.5" />
              </span>
              Now accepting pre-orders
            </div>

            <h1 className="text-[32px] sm:text-[44px] md:text-[56px] lg:text-[64px] font-semibold tracking-tight leading-[1.08] text-gray-900">
              The things you want,
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600">
                delivered from China.
              </span>
            </h1>

            <p className="mt-5 sm:mt-7 text-[15px] sm:text-lg text-gray-600 max-w-lg leading-relaxed">
              Pre-order quality products sourced from China — delivered to your doorstep
              in Nigeria, with tracking you can trust at every step.
            </p>

            <div className="mt-8 sm:mt-10 flex flex-col sm:flex-row gap-3">
              <a
                href="#products"
                className="group px-6 py-3.5 rounded-full bg-gray-900 text-white text-sm font-medium hover:bg-gray-800 transition flex items-center justify-center gap-2"
              >
                Browse products
                <span className="transition-transform group-hover:translate-x-0.5">→</span>
              </a>
              <a
                href="#how"
                className="px-6 py-3.5 rounded-full border border-gray-300 text-gray-700 text-sm font-medium hover:bg-gray-50 transition text-center"
              >
                How it works
              </a>
            </div>

            {/* Stats — stacked on mobile, row on desktop */}
            <div className="mt-10 sm:mt-12 flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-8 text-xs text-gray-500">
              <div className="flex sm:block items-center gap-3">
                <div className="text-gray-900 font-semibold text-base">₦30M+</div>
                <div>Delivered securely</div>
              </div>
              <div className="hidden sm:block w-px h-8 bg-gray-200" />
              <div className="flex sm:block items-center gap-3">
                <div className="text-gray-900 font-semibold text-base">500+</div>
                <div>Pre-orders shipped</div>
              </div>
              <div className="hidden sm:block w-px h-8 bg-gray-200" />
              <div className="flex sm:block items-center gap-3">
                <div className="text-gray-900 font-semibold text-base">4.9★</div>
                <div>Customer rating</div>
              </div>
            </div>
          </div>

          {/* Floating cards — desktop only */}
          <div className="relative h-[480px] hidden lg:block">
            <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-transparent to-purple-50 rounded-3xl" />
            {FEATURED.map((item, i) => {
              const positions = [
                { top: "8%", left: "10%", rotate: "-4deg" },
                { top: "28%", right: "5%", rotate: "3deg" },
                { top: "54%", left: "4%", rotate: "2deg" },
                { top: "70%", right: "10%", rotate: "-3deg" },
              ];
              const p = positions[i];
              return (
                <button
                  key={item.id}
                  onMouseEnter={() => setActive(i)}
                  style={{
                    top: p.top, left: p.left, right: p.right,
                    transform: `rotate(${p.rotate}) scale(${active === i ? 1.05 : 1})`,
                  }}
                  className={`absolute w-56 p-5 rounded-2xl bg-white/90 backdrop-blur border transition-all duration-500 text-left ${
                    active === i ? "border-gray-300 shadow-2xl shadow-blue-500/10 z-20" : "border-gray-200 shadow-lg z-10"
                  }`}
                >
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${item.color} mb-4`} />
                  <div className="text-[10px] font-semibold uppercase tracking-wider text-blue-600">{item.tag}</div>
                  <div className="mt-1.5 font-medium text-sm text-gray-900">{item.name}</div>
                  <div className="mt-1 text-xs text-gray-500">{item.price}</div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── Products ──────────────────────────────────────── */}
      <section id="products" className="relative py-16 sm:py-24 border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex items-end justify-between mb-8 sm:mb-12">
            <div>
              <div className="text-xs font-semibold uppercase tracking-wider text-blue-600 mb-2">Featured</div>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-semibold tracking-tight">
                Popular right now
              </h2>
            </div>
            <a href="#" className="hidden md:inline-flex items-center gap-1 text-sm text-gray-500 hover:text-gray-900 transition">
              View all <span>→</span>
            </a>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4">
            {FEATURED.map((item) => (
              <div key={item.id} className="group cursor-pointer">
                <div className={`aspect-square rounded-xl sm:rounded-2xl bg-gradient-to-br ${item.color} mb-2 sm:mb-3 relative overflow-hidden transition-transform duration-500 group-hover:scale-[1.02]`}>
                  <div className="absolute inset-0 bg-gradient-to-tr from-black/10 to-transparent" />
                  <div className="absolute top-2 left-2 sm:top-3 sm:left-3 px-1.5 py-0.5 rounded-full bg-white/90 text-[9px] sm:text-[10px] font-semibold uppercase tracking-wide text-gray-800">
                    {item.tag}
                  </div>
                </div>
                <div className="font-medium text-[13px] sm:text-sm text-gray-900 group-hover:text-blue-600 transition">
                  {item.name}
                </div>
                <div className="text-[13px] sm:text-sm text-gray-500 mt-0.5 sm:mt-1">{item.price}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── How it works ──────────────────────────────────── */}
      <section id="how" className="relative py-16 sm:py-24 bg-gray-50/60 border-y border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="max-w-2xl mb-10 sm:mb-16">
            <div className="text-xs font-semibold uppercase tracking-wider text-blue-600 mb-2">Process</div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-semibold tracking-tight">
              From order to doorstep — transparent, every step.
            </h2>
          </div>
          <div className="grid md:grid-cols-3 gap-3 sm:gap-4">
            {STEPS.map((s) => (
              <div key={s.n} className="relative p-6 sm:p-8 rounded-2xl sm:rounded-3xl bg-white border border-gray-200 hover:border-gray-900 transition-colors group">
                <div className="text-4xl sm:text-5xl font-semibold tracking-tight text-gray-200 group-hover:text-blue-600 transition-colors">
                  {s.n}
                </div>
                <h3 className="mt-4 sm:mt-6 font-semibold text-gray-900 text-sm sm:text-base">{s.t}</h3>
                <p className="mt-1.5 sm:mt-2 text-gray-600 text-[13px] sm:text-sm leading-relaxed">{s.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Track ─────────────────────────────────────────── */}
      <section id="track" className="py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          <div>
            <div className="text-xs font-semibold uppercase tracking-wider text-blue-600 mb-2">Tracking</div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-semibold tracking-tight">
              Know exactly where your order is.
            </h2>
            <p className="mt-4 sm:mt-5 text-gray-600 leading-relaxed max-w-lg text-[15px] sm:text-base">
              Every pre-order moves through clear, visible stages. No guesswork, no WhatsApp screenshots — just a real status timeline.
            </p>
            <div className="mt-6 sm:mt-8 space-y-2.5 sm:space-y-3">
              {["Order placed", "Purchased from supplier", "In transit to Nigeria", "Out for delivery", "Delivered"].map((st, i) => (
                <div key={st} className="flex items-center gap-3 text-[13px] sm:text-sm">
                  <div className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold shrink-0 ${
                    i < 3 ? "bg-blue-600 text-white" : "bg-gray-200 text-gray-500"
                  }`}>
                    {i < 3 ? "✓" : i + 1}
                  </div>
                  <span className={i < 3 ? "text-gray-900" : "text-gray-400"}>{st}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="rounded-2xl sm:rounded-3xl bg-gradient-to-br from-gray-900 to-gray-800 p-6 sm:p-8 text-white shadow-2xl">
              <div className="text-[11px] sm:text-xs uppercase tracking-wider text-gray-400">Order #ORD-2027-0042</div>
              <div className="mt-3 sm:mt-4 text-2xl sm:text-3xl font-semibold tracking-tight">In transit to Nigeria</div>
              <div className="mt-2 text-[13px] sm:text-sm text-gray-400">Estimated arrival: 3–5 days</div>
              <div className="mt-6 sm:mt-8 h-1.5 rounded-full bg-gray-700 overflow-hidden">
                <div className="h-full w-3/5 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full" />
              </div>
              <div className="mt-3 flex justify-between text-[10px] sm:text-[11px] text-gray-500">
                <span>Paid</span><span>Supplier</span><span className="text-white">In transit</span><span>Arrived</span><span>Delivered</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── CTA ───────────────────────────────────────────── */}
      <section className="pb-16 sm:pb-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-blue-600 via-indigo-600 to-purple-700 p-8 sm:p-12 md:p-20 text-white">
            <div className="absolute -top-24 -right-24 w-60 sm:w-80 h-60 sm:h-80 rounded-full bg-white/10 blur-3xl" />
            <div className="absolute -bottom-24 -left-24 w-60 sm:w-80 h-60 sm:h-80 rounded-full bg-purple-300/20 blur-3xl" />
            <div className="relative max-w-2xl">
              <h3 className="text-2xl sm:text-3xl md:text-5xl font-semibold tracking-tight leading-tight">
                Ready to place your first pre-order?
              </h3>
              <p className="mt-4 sm:mt-5 text-white/80 text-[15px] sm:text-lg">
                Create an account in seconds. Start ordering with confidence — delivered anywhere in Nigeria.
              </p>
              <a href="#" className="mt-8 sm:mt-10 inline-flex items-center gap-2 px-6 sm:px-7 py-3.5 sm:py-4 rounded-full bg-white text-gray-900 font-medium hover:bg-gray-100 transition text-sm sm:text-base">
                Get started <span>→</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ── Footer ────────────────────────────────────────── */}
      <footer className="border-t border-gray-100 py-10 sm:py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col md:flex-row items-center justify-between gap-4 text-xs sm:text-sm text-gray-500">
          <div className="flex items-center gap-2">
            <div className="w-5 h-5 rounded-md bg-gradient-to-br from-blue-600 to-indigo-600" />
            <span className="font-medium text-gray-900">PreOrderStore</span>
          </div>
          <div>© 2027 PreOrder Store. All rights reserved.</div>
        </div>
      </footer>
    </main>
  );
}
"use client";

import React, { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";

type Service = {
  title: string;
  desc: string;
  time: string;
  price: string;
  tag?: string;
};

type PricingRow = {
  name: string;
  duration: string;
  price: string;
  note?: string;
};

type Review = {
  name: string;
  rating: number; // 1-5
  text: string;
};

const BRAND = {
  name: "Gloss & Glow",
  tagline: "Clean sets. Sharp details. Soft luxury.",
  location: "Abuja, Nigeria",
  phone: "+234 7080882752",
  email: "hello@glossandglow.com",
  instagram: "@glossandglow",
  bookingUrl: "https://calendly.com/your-link",
  logoSrc: "/image.png",

  // ✅ WhatsApp (edit these)
  whatsappNumber: "2347080882752", // digits only (no +)
  whatsappMessage: "Hi Gloss & Glow! I’d like to book an appointment.",
};

const whatsappHref = `https://wa.me/${BRAND.whatsappNumber}?text=${encodeURIComponent(
  BRAND.whatsappMessage
)}`;

// Brand palette (from your logo)
const COLORS = {
  blush: "#EEC6C2",
  blushSoft: "#F6E2E0",
  charcoal: "#3A3434",
  charcoalHover: "#4A4343",
  line: "rgba(58,52,52,0.12)",
  text70: "rgba(58,52,52,0.70)",
  text60: "rgba(58,52,52,0.60)",
  text50: "rgba(58,52,52,0.50)",
  hoverBg: "rgba(58,52,52,0.06)",

  // ✅ WhatsApp green
  waGreen: "#25D366",
  waGreenHover: "#1EBE5D",
  waGreenBg: "rgba(37,211,102,0.10)",
};

const services: Service[] = [
  { title: "Gel Manicure", desc: "Glossy finish with long-lasting strength.", time: "75 mins", price: "₦12,000", tag: "" },
  { title: "Acrylic Full Set", desc: "Structured, durable, and shaped to perfection.", time: "120 mins", price: "₦18,000" },
  { title: "Builder Gel Overlay", desc: "Natural enhancement with extra support.", time: "90 mins", price: "₦15,000" },
  { title: "Nail Art ", desc: "Minimal to bold—custom designs per nail.", time: "45 mins", price: "₦2,000+", tag: "" },
  { title: "Soak-Off / Removal", desc: "Safe removal + nail care reset.", time: "45 mins", price: "₦5,000" },
  { title: "Spa Pedicure", desc: "hydrate and glow.", time: "75 mins", price: "₦14,000" },
];

const pricing: PricingRow[] = [
  { name: "Classic Manicure", duration: "45 mins", price: "₦8,000" },
  { name: "Gel Manicure", duration: "75 mins", price: "₦12,000", note: "" },
  { name: "Builder Gel Overlay", duration: "90 mins", price: "₦15,000", note: "" },
  { name: "Acrylic Full Set", duration: "120 mins", price: "₦18,000", note: "" },
  { name: "Acrylic Refill", duration: "90 mins", price: "₦12,000" },
  { name: "Spa Pedicure", duration: "75 mins", price: "₦14,000" },
  { name: "Nail Art", duration: "Varies", price: "₦2,000+", note: "Depends on complexity" },
];

const reviews: Review[] = [
  { name: "Ada", rating: 5, text: "Best set I’ve ever had. Clean cuticles, perfect shape, and it lasted!" },
  { name: "Mariam", rating: 5, text: "She understood exactly what I wanted. The studio is neat and calm." },
  { name: "Sophia", rating: 4, text: "Great attention to detail. I loved the finishing and the polish was smooth." },
];

// ✅ NEW: Work Gallery images (you renamed to work-01.jpg ... work-12.jpg in /public)
const workImages = [
  "/work-01.jpg",
  "/work-02.jpg",
  "/work-03.jpg",
  "/work-04.jpg",
  "/work-05.jpg",
  "/work-06.jpg",
  "/work-07.jpg",
  "/work-08.jpg",
  "/work-09.jpg",
  "/work-10.jpg",
  "/work-11.jpg",
  "/work-12.jpg",
];

function StarRating({ value }: { value: number }) {
  const stars = Array.from({ length: 5 }).map((_, i) => {
    const filled = i < value;
    return (
      <span key={i} aria-hidden className={filled ? "text-[#EEC6C2]" : "text-zinc-300"}>
        ★
      </span>
    );
  });
  return <div className="flex items-center gap-0.5 text-lg leading-none">{stars}</div>;
}

function useReducedMotionSafe() {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onChange = () => setReduced(!!mq.matches);
    onChange();
    mq.addEventListener?.("change", onChange);
    return () => mq.removeEventListener?.("change", onChange);
  }, []);
  return reduced;
}

function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true" fill="currentColor">
      <path d="M19.11 17.2c-.28-.14-1.65-.81-1.91-.9-.26-.1-.45-.14-.64.14-.19.28-.73.9-.9 1.09-.17.19-.33.21-.61.07-.28-.14-1.2-.44-2.28-1.4-.84-.75-1.4-1.68-1.56-1.96-.16-.28-.02-.43.12-.57.12-.12.28-.33.42-.49.14-.16.19-.28.28-.47.1-.19.05-.35-.02-.49-.07-.14-.64-1.54-.87-2.11-.23-.56-.47-.49-.64-.5h-.55c-.19 0-.49.07-.75.35-.26.28-.98.96-.98 2.34 0 1.38 1.01 2.71 1.15 2.9.14.19 1.99 3.03 4.82 4.25.67.29 1.2.46 1.61.59.68.22 1.3.19 1.79.12.55-.08 1.65-.67 1.88-1.32.23-.65.23-1.21.16-1.32-.07-.11-.26-.18-.54-.32z" />
      <path d="M16.02 3C8.84 3 3 8.82 3 15.98c0 2.29.6 4.44 1.64 6.3L3 29l6.93-1.57a12.9 12.9 0 0 0 6.09 1.54H16c7.18 0 13.02-5.82 13.02-12.98C29.02 8.82 23.2 3 16.02 3zm0 23.6h-.01a10.8 10.8 0 0 1-5.52-1.52l-.4-.24-4.11.93.94-4-.26-.41a10.8 10.8 0 1 1 9.35 5.24z" />
    </svg>
  );
}

export default function Page() {
  const reducedMotion = useReducedMotionSafe();

  const fadeUp = useMemo(
    () => ({
      hidden: { opacity: 0, y: 18 },
      show: { opacity: 1, y: 0, transition: { duration: reducedMotion ? 0 : 0.6 } },
    }),
    [reducedMotion]
  );

  const stagger = useMemo(
    () => ({
      hidden: {},
      show: { transition: { staggerChildren: reducedMotion ? 0 : 0.08 } },
    }),
    [reducedMotion]
  );

  const scrollToId = (id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    el.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth", block: "start" });
  };

  return (
    <div className="min-h-screen bg-[#FFFBFA]" style={{ color: COLORS.charcoal }}>
      {/* Sticky Top Bar */}
      <header className="sticky top-0 z-50 border-b bg-white/70 backdrop-blur" style={{ borderColor: COLORS.line }}>
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
          <button
            onClick={() => scrollToId("home")}
            className="flex items-center gap-3 rounded-xl px-2 py-1"
            style={{ backgroundColor: "transparent" }}
            onMouseEnter={(e) => ((e.currentTarget as HTMLButtonElement).style.backgroundColor = COLORS.hoverBg)}
            onMouseLeave={(e) => ((e.currentTarget as HTMLButtonElement).style.backgroundColor = "transparent")}
          >
            <img src={BRAND.logoSrc} alt="logo" className="h-30 w-30 object-contain" />
            <span className="leading-tight">
            
            </span>
          </button>

          <nav className="hidden items-center gap-2 md:flex">
            {[
              ["Services", "services"],
              ["Gallery", "gallery"],
              ["Pricing", "pricing"],
              ["Booking", "booking"],
              ["Contact", "contact"],
            ].map(([label, id]) => (
              <button
                key={id}
                onClick={() => scrollToId(id)}
                className="rounded-xl px-3 py-2 text-sm"
                style={{ color: COLORS.text70, backgroundColor: "transparent" }}
                onMouseEnter={(e) => ((e.currentTarget as HTMLButtonElement).style.backgroundColor = COLORS.hoverBg)}
                onMouseLeave={(e) => ((e.currentTarget as HTMLButtonElement).style.backgroundColor = "transparent")}
              >
                {label}
              </button>
            ))}
          </nav>

          {/* Right side actions (Book Now + WhatsApp) */}
          <div className="flex items-center gap-2">
            {/* Desktop Book Now */}
            <button
              onClick={() => scrollToId("booking")}
              className="hidden rounded-xl border px-3 py-2 text-sm font-semibold md:inline-flex"
              style={{ borderColor: COLORS.charcoal, color: COLORS.charcoal, backgroundColor: "transparent" }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLButtonElement).style.backgroundColor = COLORS.charcoal;
                (e.currentTarget as HTMLButtonElement).style.color = "white";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLButtonElement).style.backgroundColor = "transparent";
                (e.currentTarget as HTMLButtonElement).style.color = COLORS.charcoal;
              }}
            >
              Book Now
            </button>

            {/* ✅ WhatsApp icon link (desktop) - GREEN */}
            <a
              href={whatsappHref}
              target="_blank"
              rel="noreferrer"
              aria-label="Chat on WhatsApp"
              className="hidden md:inline-flex items-center justify-center rounded-xl border p-2"
              style={{ borderColor: COLORS.waGreen, color: COLORS.waGreen, backgroundColor: "transparent" }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLAnchorElement).style.backgroundColor = COLORS.waGreenBg;
                (e.currentTarget as HTMLAnchorElement).style.borderColor = COLORS.waGreenHover;
                (e.currentTarget as HTMLAnchorElement).style.color = COLORS.waGreenHover;
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLAnchorElement).style.backgroundColor = "transparent";
                (e.currentTarget as HTMLAnchorElement).style.borderColor = COLORS.waGreen;
                (e.currentTarget as HTMLAnchorElement).style.color = COLORS.waGreen;
              }}
              title="Chat on WhatsApp"
            >
              <WhatsAppIcon className="h-5 w-5" />
            </a>

            {/* Mobile Book */}
            <button
              onClick={() => scrollToId("booking")}
              className="inline-flex rounded-xl px-3 py-2 text-sm font-semibold text-white md:hidden"
              style={{ backgroundColor: COLORS.charcoal }}
              onMouseEnter={(e) => ((e.currentTarget as HTMLButtonElement).style.backgroundColor = COLORS.charcoalHover)}
              onMouseLeave={(e) => ((e.currentTarget as HTMLButtonElement).style.backgroundColor = COLORS.charcoal)}
            >
              Book
            </button>

            {/* ✅ WhatsApp icon (mobile) - GREEN */}
            <a
              href={whatsappHref}
              target="_blank"
              rel="noreferrer"
              aria-label="Chat on WhatsApp"
              className="inline-flex md:hidden items-center justify-center rounded-xl border p-2"
              style={{ borderColor: COLORS.waGreen, color: COLORS.waGreen, backgroundColor: "transparent" }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLAnchorElement).style.backgroundColor = COLORS.waGreenBg;
                (e.currentTarget as HTMLAnchorElement).style.borderColor = COLORS.waGreenHover;
                (e.currentTarget as HTMLAnchorElement).style.color = COLORS.waGreenHover;
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLAnchorElement).style.backgroundColor = "transparent";
                (e.currentTarget as HTMLAnchorElement).style.borderColor = COLORS.waGreen;
                (e.currentTarget as HTMLAnchorElement).style.color = COLORS.waGreen;
              }}
              title="WhatsApp"
            >
              <WhatsAppIcon className="h-5 w-5" />
            </a>
          </div>
        </div>
      </header>

      {/* Floating Sticky Book Button */}
      <button
        onClick={() => scrollToId("booking")}
        className="fixed bottom-5 right-5 z-50 inline-flex items-center gap-2 rounded-full px-4 py-3 text-sm font-semibold text-white shadow-lg"
        style={{
          backgroundColor: COLORS.charcoal,
          boxShadow: "0 16px 30px rgba(0,0,0,0.18)",
        }}
        onMouseEnter={(e) => ((e.currentTarget as HTMLButtonElement).style.backgroundColor = COLORS.charcoalHover)}
        onMouseLeave={(e) => ((e.currentTarget as HTMLButtonElement).style.backgroundColor = COLORS.charcoal)}
        aria-label="Book now"
      >
        <span className="text-base">📅</span>
        Book Now
      </button>

      {/* HERO */}
      <section id="home" className="relative min-h-[90vh] flex items-center overflow-hidden">
        <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: "url('/hero.jpg')" }} />
        <div className="absolute inset-0" style={{ backgroundColor: COLORS.blushSoft, opacity: 0.82 }} />

        <div className="relative z-10 mx-auto max-w-6xl px-4 py-24">
          <motion.div variants={fadeUp} initial="hidden" animate="show" className="max-w-3xl">
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-semibold leading-tight tracking-tight text-[#2B2B2B]">
              Clean sets.<br />
              Sharp details.<br />
              Soft luxury.
            </h1>

            <p className="mt-6 text-lg md:text-xl leading-relaxed text-black/70">
              Premium nail care focused on hygiene, precision shaping, and long-lasting wear. From minimal sets to custom art —
              your hands should look intentional.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <button
                onClick={() => scrollToId("booking")}
                className="rounded-2xl px-8 py-4 text-base font-semibold text-white"
                style={{ backgroundColor: COLORS.charcoal }}
              >
                Book an Appointment
              </button>

              <button
                onClick={() => scrollToId("services")}
                className="rounded-2xl border px-8 py-4 text-base font-semibold"
                style={{ borderColor: COLORS.charcoal, color: COLORS.charcoal, backgroundColor: "transparent" }}
              >
                View Services
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* SERVICES */}
      <section id="services" className="border-t" style={{ borderColor: COLORS.line }}>
        <div className="mx-auto max-w-6xl px-4 py-14">
          <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.2 }}>
            <h2 className="text-2xl font-semibold tracking-tight md:text-3xl">Services</h2>
          </motion.div>

          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3"
          >
            {services.map((s) => (
              <motion.div
                key={s.title}
                variants={fadeUp}
                className="rounded-3xl border bg-white p-6 shadow-sm hover:shadow-md transition-shadow"
                style={{ borderColor: COLORS.line }}
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="text-base font-semibold">{s.title}</div>
                    <div className="mt-1 text-sm" style={{ color: COLORS.text70 }}>
                      {s.desc}
                    </div>
                  </div>
                  {s.tag ? (
                    <span
                      className="rounded-full border bg-white px-2 py-1 text-[11px] font-semibold"
                      style={{ borderColor: "rgba(238,198,194,0.7)", color: COLORS.charcoal }}
                    >
                      {s.tag}
                    </span>
                  ) : null}
                </div>

                <div className="mt-5 flex items-center justify-between text-sm">
                  <div style={{ color: COLORS.text60 }}>{s.time}</div>
                  <div className="font-semibold">{s.price}</div>
                </div>

                <button
                  onClick={() => scrollToId("booking")}
                  className="mt-5 w-full rounded-2xl px-4 py-3 text-sm font-semibold text-white"
                  style={{ backgroundColor: COLORS.charcoal }}
                  onMouseEnter={(e) => ((e.currentTarget as HTMLButtonElement).style.backgroundColor = COLORS.charcoalHover)}
                  onMouseLeave={(e) => ((e.currentTarget as HTMLButtonElement).style.backgroundColor = COLORS.charcoal)}
                >
                  Book this
                </button>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      

      {/* ✅ WORK GALLERY (replaces Before/After) */}
      <section id="gallery" className="border-t" style={{ borderColor: COLORS.line }}>
        <div className="mx-auto max-w-6xl px-4 py-14">
          <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.2 }}>
            <h2 className="text-2xl font-semibold tracking-tight md:text-3xl">Work Gallery</h2>
            <p className="mt-2 text-sm" style={{ color: COLORS.text70 }}>
              A selection of recent sets — clean prep, crisp shaping, glossy finish.
            </p>
          </motion.div>

          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
          >
            {workImages.map((src, i) => (
              <motion.div
                key={src}
                variants={fadeUp}
                className="group overflow-hidden rounded-3xl border bg-white"
                style={{ borderColor: COLORS.line }}
              >
                <div className="relative aspect-[4/5] overflow-hidden">
                  <img
                    src={src}
                    alt={`Nail work ${i + 1}`}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                    loading="lazy"
                  />
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* PRICING TABLE */}
      <section id="pricing" className="border-t" style={{ borderColor: COLORS.line, backgroundColor: "#FFFFFF" }}>
        <div className="mx-auto max-w-6xl px-4 py-14">
          <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.2 }}>
            <h2 className="text-2xl font-semibold tracking-tight md:text-3xl">Pricing</h2>
          </motion.div>

          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            className="mt-8 overflow-hidden rounded-3xl border bg-white"
            style={{ borderColor: COLORS.line }}
          >
            <div
              className="grid grid-cols-3 gap-0 border-b px-5 py-3 text-xs font-semibold"
              style={{ borderColor: COLORS.line, backgroundColor: COLORS.blushSoft, color: COLORS.charcoal }}
            >
              <div>Service</div>
              <div>Duration</div>
              <div className="text-right">Price</div>
            </div>

            <div className="divide-y" style={{ borderColor: COLORS.line }}>
              {pricing.map((p) => (
                <div key={p.name} className="grid grid-cols-3 gap-0 px-5 py-4" style={{ borderColor: COLORS.line }}>
                  <div>
                    <div className="text-sm font-semibold">{p.name}</div>
                    {p.note ? <div className="mt-1 text-xs" style={{ color: COLORS.text60 }}>{p.note}</div> : null}
                  </div>
                  <div className="text-sm" style={{ color: COLORS.text70 }}>{p.duration}</div>
                  <div className="text-right text-sm font-semibold">{p.price}</div>
                </div>
              ))}
            </div>

            <div className="flex flex-col items-start justify-between gap-3 border-t px-5 py-4 md:flex-row md:items-center" style={{ borderColor: COLORS.line }}>
              <button
                onClick={() => scrollToId("booking")}
                className="rounded-2xl px-5 py-3 text-sm font-semibold text-white"
                style={{ backgroundColor: COLORS.charcoal }}
                onMouseEnter={(e) => ((e.currentTarget as HTMLButtonElement).style.backgroundColor = COLORS.charcoalHover)}
                onMouseLeave={(e) => ((e.currentTarget as HTMLButtonElement).style.backgroundColor = COLORS.charcoal)}
              >
                Book from Pricing
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* REVIEWS */}
      <section className="border-t" style={{ borderColor: COLORS.line, backgroundColor: "#FFFBFA" }}>
        <div className="mx-auto max-w-6xl px-4 py-14">
          <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.2 }}>
            <h2 className="text-2xl font-semibold tracking-tight md:text-3xl">Reviews</h2>
          </motion.div>

          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            className="mt-8 grid gap-4 md:grid-cols-3"
          >
            {reviews.map((r) => (
              <motion.div key={r.name} variants={fadeUp} className="rounded-3xl border bg-white p-6 shadow-sm" style={{ borderColor: COLORS.line }}>
                <StarRating value={r.rating} />
                <div className="mt-3 text-sm leading-relaxed" style={{ color: COLORS.text70 }}>
                  “{r.text}”
                </div>
                <div className="mt-4 text-sm font-semibold">{r.name}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* BOOKING */}
      {/* BOOKING (WhatsApp only) */}
<section id="booking" className="border-t" style={{ borderColor: COLORS.line, backgroundColor: COLORS.blushSoft }}>
  <div className="mx-auto max-w-4xl px-4 py-16 text-center">
    <motion.div
      variants={fadeUp}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.2 }}
    >
      <h2 className="text-2xl font-semibold tracking-tight md:text-3xl">
        Book an Appointment
      </h2>

      <p className="mx-auto mt-3 max-w-xl text-sm md:text-base" style={{ color: COLORS.text70 }}>
        Send us a message on WhatsApp to check availability, confirm your service,
        and secure your slot.
      </p>

      <div className="mt-8 flex justify-center">
        <a
          href={whatsappHref}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-3 rounded-full px-8 py-4 text-base font-semibold text-white shadow-lg"
          style={{
            backgroundColor: COLORS.waGreen,
            boxShadow: "0 14px 28px rgba(37,211,102,0.35)",
          }}
          onMouseEnter={(e) =>
            ((e.currentTarget as HTMLAnchorElement).style.backgroundColor =
              COLORS.waGreenHover)
          }
          onMouseLeave={(e) =>
            ((e.currentTarget as HTMLAnchorElement).style.backgroundColor =
              COLORS.waGreen)
          }
        >
          <WhatsAppIcon className="h-6 w-6" />
          Book on WhatsApp
        </a>
      </div>

      <p className="mt-4 text-xs" style={{ color: COLORS.text60 }}>
        Typical response time: under 10 minutes
      </p>
    </motion.div>
  </div>
</section>


      {/* CONTACT */}
      <section id="contact" className="border-t" style={{ borderColor: COLORS.line, backgroundColor: "#FFFBFA" }}>
        <div className="mx-auto max-w-6xl px-4 py-14">
          <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.2 }}>
            <h2 className="text-2xl font-semibold tracking-tight md:text-3xl">Contact</h2>
            <p className="mt-2 text-sm" style={{ color: COLORS.text70 }}>
              Quick questions? Send a message.
            </p>
          </motion.div>

          <div className="mt-8 grid gap-6 md:grid-cols-2">
            <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.2 }} className="rounded-3xl border bg-white p-6" style={{ borderColor: COLORS.line }}>
              <div className="text-base font-semibold">Send a message</div>

              <form
                className="mt-5 grid gap-3"
                onSubmit={(e) => {
                  e.preventDefault();
                  alert("Mock form — connect to your backend or use Formspree.");
                }}
              >
                <label className="grid gap-1 text-sm">
                  <span style={{ color: COLORS.text70 }}>Name</span>
                  <input required className="rounded-2xl border px-4 py-3 outline-none focus:ring-2" style={{ borderColor: COLORS.line }} placeholder="Your name" />
                </label>

                <label className="grid gap-1 text-sm">
                  <span style={{ color: COLORS.text70 }}>Email</span>
                  <input required type="email" className="rounded-2xl border px-4 py-3 outline-none focus:ring-2" style={{ borderColor: COLORS.line }} placeholder="you@example.com" />
                </label>

                <label className="grid gap-1 text-sm">
                  <span style={{ color: COLORS.text70 }}>Message</span>
                  <textarea required className="min-h-[120px] rounded-2xl border px-4 py-3 outline-none focus:ring-2" style={{ borderColor: COLORS.line }} placeholder="Tell us what you want to book or ask…" />
                </label>

                <button
                  type="submit"
                  className="mt-2 rounded-2xl px-5 py-3 text-sm font-semibold text-white"
                  style={{ backgroundColor: COLORS.charcoal }}
                  onMouseEnter={(e) => ((e.currentTarget as HTMLButtonElement).style.backgroundColor = COLORS.charcoalHover)}
                  onMouseLeave={(e) => ((e.currentTarget as HTMLButtonElement).style.backgroundColor = COLORS.charcoal)}
                >
                  Send Message
                </button>
              </form>
            </motion.div>

            <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.2 }} className="rounded-3xl border p-6" style={{ borderColor: COLORS.line, backgroundColor: COLORS.blushSoft }}>
              <div className="text-base font-semibold">DETAILS</div>

              <div className="mt-4 grid gap-3 text-sm">
                <div className="rounded-2xl bg-white p-4" style={{ border: `1px solid ${COLORS.line}` }}>
                  <div className="text-xs font-semibold" style={{ color: COLORS.text60 }}>
                    Phone
                  </div>
                  <div className="mt-1 font-semibold">{BRAND.phone}</div>
                </div>
                <div className="rounded-2xl bg-white p-4" style={{ border: `1px solid ${COLORS.line}` }}>
                  <div className="text-xs font-semibold" style={{ color: COLORS.text60 }}>
                    Email
                  </div>
                  <div className="mt-1 font-semibold">{BRAND.email}</div>
                </div>
                <div className="rounded-2xl bg-white p-4" style={{ border: `1px solid ${COLORS.line}` }}>
                  <div className="text-xs font-semibold" style={{ color: COLORS.text60 }}>
                    Instagram
                  </div>
                  <div className="mt-1 font-semibold">{BRAND.instagram}</div>
                </div>
              </div>

              <div className="mt-6 rounded-2xl border bg-white p-4" style={{ borderColor: COLORS.line }}>
               
                <div className="mt-1 text-sm" style={{ color: COLORS.text70 }}>
                  Book a slot in under a minute.
                </div>
                <button
                  onClick={() => scrollToId("booking")}
                  className="mt-4 w-full rounded-2xl px-5 py-3 text-sm font-semibold text-white"
                  style={{ backgroundColor: COLORS.charcoal }}
                  onMouseEnter={(e) => ((e.currentTarget as HTMLButtonElement).style.backgroundColor = COLORS.charcoalHover)}
                  onMouseLeave={(e) => ((e.currentTarget as HTMLButtonElement).style.backgroundColor = COLORS.charcoal)}
                >
                  Book Now
                </button>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t bg-white" style={{ borderColor: COLORS.line }}>
        <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-10 md:flex-row md:items-center md:justify-between">
          <div className="text-sm" style={{ color: COLORS.text70 }}>
            <span className="font-semibold" style={{ color: COLORS.charcoal }}>
              {BRAND.name}
            </span>{" "}
            · {BRAND.location}
          </div>
          <div className="text-xs" style={{ color: COLORS.text60 }}>
            © {new Date().getFullYear()} {BRAND.name}. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}

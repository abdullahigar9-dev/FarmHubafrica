"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Brain, ChartNoAxesCombined, Leaf, ShieldCheck, Sparkles, Sprout, Tractor } from "lucide-react";
import { FarmScene } from "@/components/three/FarmScene";
import { useState } from "react";

const features = [
  {
    title: "Orion AI",
    description: "Futuristic farm intelligence that predicts issues before they spread.",
    icon: Brain,
  },
  {
    title: "Goat management",
    description: "Track tags, breeds, health, breeding, births, and weight in one secure workspace.",
    icon: Sprout,
  },
  {
    title: "Financial clarity",
    description: "See costs, margins, and performance with premium analytics built for scale.",
    icon: ChartNoAxesCombined,
  },
];

const pricingTiers = [
  {
    name: "Starter",
    price: "$29",
    description: "For family farms building their first digital backbone.",
    features: ["Core farm dashboard", "Animal records", "Basic AI insights"],
  },
  {
    name: "Pro",
    price: "$99",
    description: "For ambitious operators managing growth and automation.",
    features: ["Unlimited farms", "Advanced AI recommendations", "Priority onboarding"],
  },
];

export default function HomePage() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  const onSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");

    const response = await fetch("/api/waitlist", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name: "Early User", email }),
    });

    if (response.ok) {
      setSubmitted(true);
      setEmail("");
    } else {
      setError("Unable to join waitlist right now.");
    }
  };

  return (
    <main className="min-h-screen bg-[radial-gradient(circle_at_top,_rgba(34,211,238,0.12),_transparent_34%),linear-gradient(135deg,_#07111f,_#0f172a)] text-white">
      <section className="mx-auto flex max-w-7xl flex-col px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
        <nav className="mb-8 flex items-center justify-between rounded-full border border-white/10 bg-white/10 px-4 py-3 backdrop-blur-xl">
          <div className="flex items-center gap-2 text-lg font-semibold">
            <Leaf className="text-emerald-300" /> FarmHub Africa
          </div>
          <div className="flex items-center gap-3 text-sm text-slate-200">
            <Link href="/auth/signin" className="rounded-full bg-white/10 px-3 py-2">Sign in</Link>
            <a href="#waitlist" className="rounded-full bg-cyan-400 px-3 py-2 font-semibold text-slate-950">Join waitlist</a>
          </div>
        </nav>

        <div className="grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr]">
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }} className="space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-400/10 px-4 py-2 text-sm text-cyan-200">
              <Sparkles size={16} /> AI-powered agriculture for Africa
            </div>
            <h1 className="text-4xl font-semibold leading-tight sm:text-5xl lg:text-6xl">The operating system for modern African farms.</h1>
            <p className="max-w-2xl text-lg text-slate-300 sm:text-xl">FarmHub brings livestock, crops, finance, workers, equipment, and Orion AI into one elegant platform built for scale.</p>
            <div className="flex flex-wrap gap-3">
              <a href="#waitlist" className="flex items-center gap-2 rounded-full bg-cyan-400 px-6 py-3 font-semibold text-slate-950 transition hover:bg-cyan-300">Reserve your farm <ArrowRight size={16} /></a>
              <Link href="/dashboard" className="rounded-full border border-white/15 px-6 py-3 text-sm font-semibold text-slate-100">Explore dashboard</Link>
            </div>
            <div className="flex flex-wrap gap-4 text-sm text-slate-300">
              <span className="flex items-center gap-2"><ShieldCheck size={16} /> Secure by design</span>
              <span className="flex items-center gap-2"><Tractor size={16} /> Modular by nature</span>
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8 }}>
            <FarmScene />
          </motion.div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-6 md:grid-cols-3">
          {features.map((feature) => {
            const Icon = feature.icon;
            return (
              <motion.article key={feature.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="rounded-[1.75rem] border border-white/10 bg-white/10 p-6 backdrop-blur-xl">
                <div className="mb-4 inline-flex rounded-2xl bg-cyan-400/15 p-3 text-cyan-300"><Icon size={18} /></div>
                <h3 className="text-xl font-semibold">{feature.title}</h3>
                <p className="mt-3 text-sm leading-7 text-slate-300">{feature.description}</p>
              </motion.article>
            );
          })}
        </div>
      </section>

      <section id="waitlist" className="mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:px-8">
        <div className="grid gap-8 rounded-[2.2rem] border border-cyan-400/20 bg-slate-900/70 p-8 shadow-[0_30px_140px_rgba(34,211,238,0.16)] backdrop-blur-xl lg:grid-cols-[0.95fr_1.05fr]">
          <div>
            <p className="text-sm uppercase tracking-[0.35em] text-cyan-300">Early access</p>
            <h2 className="mt-3 text-3xl font-semibold sm:text-4xl">Join the FarmHub waitlist and claim one year of Pro after launch.</h2>
            <p className="mt-4 text-slate-300">FarmHub is being built for real farms, real data, and real impact across Africa.</p>
          </div>
          <form onSubmit={onSubmit} className="space-y-3 rounded-[1.5rem] border border-white/10 bg-white/10 p-5 backdrop-blur-xl">
            <input required value={email} onChange={(e) => setEmail(e.target.value)} type="email" placeholder="Enter your email" className="w-full rounded-2xl border border-white/10 bg-slate-950/50 px-4 py-3 outline-none" />
            <button type="submit" className="w-full rounded-2xl bg-cyan-400 px-4 py-3 font-semibold text-slate-950 transition hover:bg-cyan-300">Join the waitlist</button>
            {submitted && <p className="text-sm text-emerald-300">You are on the list. Expect first access soon.</p>}
            {error && <p className="text-sm text-rose-300">{error}</p>}
          </form>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:px-8">
        <div className="grid gap-6 md:grid-cols-2">
          {pricingTiers.map((tier) => (
            <div key={tier.name} className="rounded-[1.75rem] border border-white/10 bg-white/10 p-6 backdrop-blur-xl">
              <p className="text-sm uppercase tracking-[0.3em] text-cyan-300">{tier.name}</p>
              <div className="mt-4 flex items-end gap-2">
                <span className="text-4xl font-semibold">{tier.price}</span>
                <span className="pb-1 text-slate-300">/month</span>
              </div>
              <p className="mt-3 text-sm text-slate-300">{tier.description}</p>
              <ul className="mt-6 space-y-2 text-sm text-slate-200">
                {tier.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-2"><Sparkles size={14} className="text-cyan-300" /> {feature}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}

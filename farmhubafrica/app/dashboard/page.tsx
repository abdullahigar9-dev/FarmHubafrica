import { ArrowRight, BellRing, Brain, Droplets, PiggyBank, ShieldCheck, Sparkles, Sprout, Tractor, TrendingUp, Users } from "lucide-react";

const stats = [
  { label: "Goats in herd", value: "248", icon: Users, change: "+12%" },
  { label: "Pregnancies", value: "19", icon: Sprout, change: "+3" },
  { label: "Health alerts", value: "4", icon: ShieldCheck, change: "2 urgent" },
  { label: "Cash flow", value: "$86.2k", icon: PiggyBank, change: "+8.4%" },
];

const activities = [
  "Vaccination scheduled for 12 goats",
  "New breeding record added",
  "Watering cycle completed on west field",
];

const upcoming = ["Deworming — 8 goats", "Vitamin booster — 4 goats", "Pregnancy scan — 2 goats"];

export default function DashboardPage() {
  return (
    <main className="min-h-screen bg-[radial-gradient(circle_at_top,_rgba(34,211,238,0.16),_transparent_38%),linear-gradient(135deg,_#07111f,_#111827)] px-4 py-8 text-white sm:px-6 lg:px-8">
      <div className="mx-auto flex max-w-7xl flex-col gap-6">
        <header className="rounded-[2rem] border border-white/10 bg-slate-900/70 p-6 shadow-2xl backdrop-blur-xl">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.35em] text-cyan-300">Farm overview</p>
              <h1 className="mt-3 text-3xl font-semibold sm:text-4xl">Good morning, operator.</h1>
              <p className="mt-3 max-w-2xl text-sm text-slate-300 sm:text-base">Orion AI is monitoring livestock health, feeding rhythms, and cash flow across your farm with premium intelligence.</p>
            </div>
            <div className="flex items-center gap-3 rounded-full border border-cyan-400/30 bg-cyan-400/10 px-4 py-2 text-sm text-cyan-200">
              <BellRing size={16} />
              3 action items due today
            </div>
          </div>
        </header>

        <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {stats.map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.label} className="rounded-[1.5rem] border border-white/10 bg-white/10 p-5 backdrop-blur-xl">
                <div className="flex items-center justify-between">
                  <p className="text-sm text-slate-300">{item.label}</p>
                  <div className="rounded-full bg-cyan-400/15 p-2 text-cyan-300">
                    <Icon size={16} />
                  </div>
                </div>
                <p className="mt-4 text-3xl font-semibold">{item.value}</p>
                <p className="mt-2 text-sm text-emerald-300">{item.change}</p>
              </div>
            );
          })}
        </section>

        <section className="grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
          <div className="rounded-[2rem] border border-white/10 bg-slate-900/75 p-6 shadow-2xl backdrop-blur-xl">
            <div className="mb-4 flex items-center justify-between">
              <div>
                <p className="text-sm uppercase tracking-[0.35em] text-cyan-300">Operations</p>
                <h2 className="text-xl font-semibold">Live farm pulse</h2>
              </div>
              <button className="flex items-center gap-2 rounded-full bg-cyan-400/15 px-4 py-2 text-sm text-cyan-200">Open Orion AI <ArrowRight size={14} /></button>
            </div>
            <div className="rounded-[1.5rem] border border-cyan-400/20 bg-gradient-to-br from-cyan-400/10 to-emerald-400/10 p-5">
              <div className="flex flex-wrap items-center gap-4 text-sm text-slate-300">
                <span className="flex items-center gap-2"><Droplets size={14} /> Water balance healthy</span>
                <span className="flex items-center gap-2"><Tractor size={14} /> 2 field tasks scheduled</span>
                <span className="flex items-center gap-2"><TrendingUp size={14} /> Productivity up 14%</span>
              </div>
              <div className="mt-6 grid gap-4 sm:grid-cols-3">
                <div className="rounded-2xl bg-slate-950/50 p-4">
                  <p className="text-sm text-slate-400">Births this month</p>
                  <p className="mt-2 text-2xl font-semibold">12</p>
                </div>
                <div className="rounded-2xl bg-slate-950/50 p-4">
                  <p className="text-sm text-slate-400">Vaccination due</p>
                  <p className="mt-2 text-2xl font-semibold">17</p>
                </div>
                <div className="rounded-2xl bg-slate-950/50 p-4">
                  <p className="text-sm text-slate-400">Forecast</p>
                  <p className="mt-2 text-2xl font-semibold">+14%</p>
                </div>
              </div>
            </div>
          </div>

          <div className="rounded-[2rem] border border-white/10 bg-slate-900/75 p-6 shadow-2xl backdrop-blur-xl">
            <p className="text-sm uppercase tracking-[0.35em] text-cyan-300">Quick actions</p>
            <div className="mt-4 space-y-3">
              {[
                "Add new goat",
                "Schedule vaccination",
                "Open AI insights",
                "Create financial report",
              ].map((action) => (
                <button key={action} className="flex w-full items-center justify-between rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-left text-sm text-slate-200 transition hover:bg-white/10">
                  {action}
                  <ArrowRight size={14} />
                </button>
              ))}
            </div>
          </div>
        </section>

        <section className="grid gap-6 lg:grid-cols-[1fr_0.9fr]">
          <div className="rounded-[2rem] border border-white/10 bg-slate-900/75 p-6 shadow-2xl backdrop-blur-xl">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm uppercase tracking-[0.35em] text-cyan-300">Recent activity</p>
                <h3 className="mt-2 text-xl font-semibold">Farm intelligence feed</h3>
              </div>
              <div className="rounded-full bg-emerald-400/10 p-2 text-emerald-300"><Sparkles size={16} /></div>
            </div>
            <div className="mt-4 space-y-3">
              {activities.map((entry) => (
                <div key={entry} className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-slate-300">{entry}</div>
              ))}
            </div>
          </div>

          <div className="rounded-[2rem] border border-white/10 bg-slate-900/75 p-6 shadow-2xl backdrop-blur-xl">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm uppercase tracking-[0.35em] text-cyan-300">Orion AI</p>
                <h3 className="mt-2 text-xl font-semibold">Health summary</h3>
              </div>
              <div className="rounded-full bg-cyan-400/10 p-2 text-cyan-300"><Brain size={16} /></div>
            </div>
            <div className="mt-4 rounded-[1.5rem] border border-cyan-400/20 bg-gradient-to-br from-cyan-400/10 to-slate-900 p-4 text-sm text-slate-300">
              <p className="text-white">Farm health score: 91/100</p>
              <p className="mt-2">Your herd remains strong. Two goats need close observation and one feed adjustment is recommended for better growth consistency.</p>
            </div>
            <div className="mt-4 space-y-2">
              {upcoming.map((item) => (
                <div key={item} className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-slate-300">{item}</div>
              ))}
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}

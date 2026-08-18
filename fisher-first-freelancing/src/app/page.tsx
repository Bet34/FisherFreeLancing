import Link from "next/link";

import {
  businessTools,
  ctaPlans,
  industryProfiles,
  trustStats,
} from "@/lib/site-data";

export default function Home() {
  return (
    <main className="min-h-screen bg-white text-slate-900">
      <header className="mx-auto flex max-w-6xl items-center justify-between px-6 py-6">
        <Link href="/" className="text-2xl font-black tracking-tight text-slate-900">
          FisherFirstFreelancing
        </Link>
        <nav className="hidden items-center gap-8 text-sm font-medium text-slate-600 md:flex">
          <Link href="#solutions" className="transition hover:text-slate-900">Solutions</Link>
          <Link href="#industries" className="transition hover:text-slate-900">Industries</Link>
          <Link href="#pricing" className="transition hover:text-slate-900">Pricing</Link>
          <Link href="/login" className="transition hover:text-slate-900">Login</Link>
        </nav>
        <Link
          href="/login"
          className="rounded-full bg-slate-900 px-4 py-2 text-sm font-semibold text-white transition hover:bg-slate-700"
        >
          Client portal
        </Link>
      </header>

      <section className="mx-auto max-w-6xl px-6 pb-16 pt-6 md:pt-14">
        <div className="overflow-hidden rounded-[2rem] bg-slate-900 px-6 py-10 text-white shadow-[0_30px_80px_rgba(15,23,42,0.28)] md:px-10 md:py-14">
          <div className="grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.25em] text-cyan-300">Metro Detroit web growth</p>
              <h1 className="mt-4 max-w-xl text-4xl font-black tracking-tight md:text-6xl">
                Build a better local brand with high-converting websites and business tools.
              </h1>
              <p className="mt-5 max-w-xl text-lg text-slate-300">
                FisherFirstFreelancing helps small businesses in Detroit and surrounding communities launch polished sites, local SEO, customer tools, and lead-generation systems that actually convert.
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <Link
                  href="#industries"
                  className="rounded-full bg-cyan-400 px-5 py-3 text-sm font-bold text-slate-900 transition hover:bg-cyan-300"
                >
                  View industry templates
                </Link>
                <Link
                  href="/login"
                  className="rounded-full border border-white/20 px-5 py-3 text-sm font-bold text-white transition hover:bg-white/10"
                >
                  Book a strategy call
                </Link>
              </div>
            </div>

            <div className="rounded-[2rem] border border-white/10 bg-white/5 p-5 backdrop-blur-sm">
              <div className="rounded-[1.5rem] bg-slate-950 p-5 shadow-inner shadow-cyan-500/10">
                <div className="flex items-center justify-between text-xs uppercase tracking-[0.2em] text-slate-400">
                  <span>Growth snapshot</span>
                  <span>Detroit market</span>
                </div>

                <div className="mt-5 rounded-2xl border border-cyan-500/30 bg-cyan-500/10 p-4">
                  <div className="text-xs font-semibold uppercase tracking-[0.2em] text-cyan-200">Projected lead flow</div>
                  <div className="mt-3 flex items-end gap-3">
                    <span className="text-4xl font-black text-white">24</span>
                    <span className="pb-2 text-sm text-slate-300">qualified leads / month</span>
                  </div>
                  <div className="mt-4 h-2 w-full overflow-hidden rounded-full bg-slate-800">
                    <div className="h-full w-[72%] rounded-full bg-cyan-400" />
                  </div>
                </div>

                <div className="mt-5 grid gap-4 sm:grid-cols-2">
                  {trustStats.map((stat) => (
                    <div key={stat.label} className="rounded-2xl border border-white/10 bg-white/5 p-4">
                      <div className="text-2xl font-black text-white">{stat.value}</div>
                      <div className="mt-2 text-sm text-slate-300">{stat.label}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="solutions" className="mx-auto max-w-6xl px-6 py-10">
        <div className="mb-8 flex items-end justify-between gap-4">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-cyan-700">All-in-one toolkit</p>
            <h2 className="mt-3 text-3xl font-black tracking-tight text-slate-900 md:text-4xl">
              Built for local businesses that need more than a pretty homepage.
            </h2>
          </div>
        </div>

        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {businessTools.map((tool) => (
            <article key={tool.title} className="rounded-[1.75rem] border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
              <div className="mb-4 inline-flex rounded-full bg-cyan-50 px-3 py-1 text-xs font-bold uppercase tracking-[0.2em] text-cyan-700">
                Included
              </div>
              <h3 className="text-2xl font-bold text-slate-900">{tool.title}</h3>
              <p className="mt-3 text-slate-600">{tool.blurb}</p>
              <ul className="mt-5 space-y-2 text-sm text-slate-700">
                {tool.bullets.map((bullet) => (
                  <li key={bullet} className="flex items-center gap-2">
                    <span className="inline-block h-2 w-2 rounded-full bg-cyan-500" />
                    {bullet}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <section id="industries" className="bg-slate-50 py-16">
        <div className="mx-auto max-w-6xl px-6">
          <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.25em] text-cyan-700">Industry examples</p>
              <h2 className="mt-3 text-3xl font-black tracking-tight text-slate-900 md:text-4xl">
                See what a conversion-focused business site looks like in your market.
              </h2>
            </div>
            <Link href="/login" className="text-sm font-semibold text-cyan-700 transition hover:text-cyan-800">
              Request a custom concept
            </Link>
          </div>

          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {industryProfiles.map((industry) => (
              <Link
                key={industry.slug}
                href={`/industries/${industry.slug}`}
                className="group rounded-[1.75rem] border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:border-cyan-200 hover:shadow-lg"
              >
                <div className="mb-4 flex items-center justify-between">
                  <span className="rounded-full bg-slate-900 px-3 py-1 text-xs font-bold uppercase tracking-[0.2em] text-white">
                    {industry.city}
                  </span>
                  <span className="text-xl">→</span>
                </div>
                <h3 className="text-2xl font-bold text-slate-900">{industry.name}</h3>
                <p className="mt-3 text-slate-600">{industry.headline}</p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {industry.localSignals.slice(0, 2).map((signal) => (
                    <span key={signal} className="rounded-full bg-cyan-50 px-3 py-1 text-xs font-medium text-cyan-700">
                      {signal}
                    </span>
                  ))}
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section id="pricing" className="mx-auto max-w-6xl px-6 py-16">
        <div className="mb-8 text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-cyan-700">Pricing</p>
          <h2 className="mt-3 text-3xl font-black tracking-tight text-slate-900 md:text-4xl">
            Choose the growth stack that fits your business.
          </h2>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          {ctaPlans.map((plan) => (
            <article
              key={plan.name}
              className={`rounded-[2rem] border p-6 shadow-sm ${
                plan.name === "Growth Site"
                  ? "border-cyan-300 bg-cyan-50 shadow-cyan-100"
                  : "border-slate-200 bg-white"
              }`}
            >
              <div className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">{plan.name}</div>
              <div className="mt-4 text-4xl font-black text-slate-900">{plan.price}</div>
              <p className="mt-3 text-slate-600">{plan.description}</p>
              <ul className="mt-6 space-y-3 text-sm text-slate-700">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-2">
                    <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-emerald-100 text-xs font-black text-emerald-700">✓</span>
                    {feature}
                  </li>
                ))}
              </ul>
              <Link
                href="/login"
                className={`mt-8 inline-flex w-full items-center justify-center rounded-full px-4 py-3 text-sm font-semibold transition ${
                  plan.name === "Growth Site"
                    ? "bg-slate-900 text-white hover:bg-slate-700"
                    : "border border-slate-300 bg-white text-slate-800 hover:border-slate-900"
                }`}
              >
                Get started
              </Link>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-slate-900 py-16 text-white">
        <div className="mx-auto max-w-6xl px-6">
          <div className="flex flex-col gap-6 rounded-[2rem] border border-white/10 bg-white/5 p-8 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-cyan-300">Need something custom?</p>
              <h2 className="mt-3 text-3xl font-black tracking-tight">Let’s build the digital presence your local business deserves.</h2>
            </div>
            <Link href="/login" className="inline-flex rounded-full bg-cyan-400 px-5 py-3 text-sm font-bold text-slate-900 transition hover:bg-cyan-300">
              Start your project
            </Link>
          </div>
        </div>
      </section>

      <footer className="mx-auto flex max-w-6xl flex-col gap-4 px-6 py-8 text-sm text-slate-500 md:flex-row md:items-center md:justify-between">
        <div>© 2026 FisherFirstFreelancing</div>
        <div className="flex items-center gap-5">
          <Link href="#solutions" className="transition hover:text-slate-900">Solutions</Link>
          <Link href="#industries" className="transition hover:text-slate-900">Examples</Link>
          <Link href="/login" className="transition hover:text-slate-900">Login</Link>
        </div>
      </footer>
    </main>
  );
}

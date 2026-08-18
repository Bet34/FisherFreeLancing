import Link from "next/link";
import { notFound } from "next/navigation";

import { industryProfiles } from "@/lib/site-data";

export function generateStaticParams() {
  return industryProfiles.map((industry) => ({ industry: industry.slug }));
}

export default async function IndustryPage({
  params,
}: {
  params: Promise<{ industry: string }>;
}) {
  const { industry: industrySlug } = await params;
  const selectedIndustry = industryProfiles.find((industry) => industry.slug === industrySlug);

  if (!selectedIndustry) {
    notFound();
  }

  return (
    <main className="mx-auto max-w-6xl px-6 py-10 text-slate-900">
      <header className="mb-10 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <Link href="/" className="text-xl font-black tracking-tight text-slate-900">
          FisherFirstFreelancing
        </Link>
        <div className="flex items-center gap-3">
          <Link href="/login" className="rounded-full bg-slate-900 px-4 py-2 text-sm font-medium text-white transition hover:bg-slate-700">
            Client login
          </Link>
          <Link href="/" className="rounded-full border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 transition hover:border-slate-900 hover:text-slate-900">
            Back home
          </Link>
        </div>
      </header>

      <section className="rounded-[2rem] bg-slate-900 px-6 py-10 text-white md:px-10">
        <p className="text-sm font-semibold uppercase tracking-[0.25em] text-cyan-300">{selectedIndustry.city}</p>
        <h1 className="mt-4 max-w-3xl text-4xl font-black tracking-tight md:text-5xl">{selectedIndustry.headline}</h1>
        <p className="mt-5 max-w-2xl text-lg text-slate-300">{selectedIndustry.summary}</p>
        <div className="mt-8 flex flex-wrap gap-3">
          {selectedIndustry.localSignals.map((signal) => (
            <span key={signal} className="rounded-full border border-white/20 bg-white/5 px-3 py-1.5 text-sm text-slate-100">
              {signal}
            </span>
          ))}
        </div>
      </section>

      <section className="mt-12 grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
        <div className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-cyan-700">{selectedIndustry.name}</p>
          <h2 className="mt-4 text-3xl font-black tracking-tight text-slate-900">{selectedIndustry.sectionTitle}</h2>
          <div className="mt-6 space-y-5">
            {selectedIndustry.sections.map((section) => (
              <div key={section.title} className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
                <h3 className="text-xl font-bold text-slate-900">{section.title}</h3>
                <p className="mt-2 text-slate-600">{section.description}</p>
                <div className="mt-3 inline-flex rounded-full bg-cyan-50 px-3 py-1 text-sm font-medium text-cyan-700">
                  {section.sample}
                </div>
              </div>
            ))}
          </div>
        </div>

        <aside className="rounded-[2rem] border border-slate-200 bg-slate-50 p-6">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">Local market fit</p>
          <h3 className="mt-4 text-2xl font-black text-slate-900">Example businesses</h3>
          <div className="mt-5 space-y-4">
            {selectedIndustry.localBusinesses.map((business) => (
              <div key={business.name} className="rounded-2xl bg-white p-4 shadow-sm">
                <div className="text-lg font-bold text-slate-900">{business.name}</div>
                <div className="mt-1 flex items-center justify-between text-sm text-slate-600">
                  <span>{business.city}</span>
                  <span className="rounded-full bg-slate-100 px-2 py-1 text-xs font-medium text-slate-700">{business.focus}</span>
                </div>
              </div>
            ))}
          </div>
        </aside>
      </section>

      <section className="mt-12 rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">Why this works</p>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {[
            "High-intent local search targeting",
            "Trust-building credibility blocks",
            "Lead capture pages crafted for action",
          ].map((point) => (
            <div key={point} className="rounded-2xl bg-slate-50 p-4 text-lg font-semibold text-slate-800">
              {point}
            </div>
          ))}
        </div>
      </section>

      <div className="mt-12 flex flex-wrap gap-4">
        <Link href="/" className="rounded-full bg-slate-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-slate-700">
          Explore other industries
        </Link>
        <Link href="/login" className="rounded-full border border-slate-300 px-5 py-3 text-sm font-semibold text-slate-700 transition hover:border-slate-900 hover:text-slate-900">
          Book a strategy call
        </Link>
      </div>
    </main>
  );
}

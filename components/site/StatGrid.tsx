import type { ImpactStat } from "@/lib/server/site-data";

export default function StatGrid({ stats }: { stats: ImpactStat[] }) {
  if (stats.length === 0) return null;

  return (
    <section className="px-5 py-8 sm:px-10 lg:px-20" aria-label="آمار هموند">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <article key={stat.id} className="rounded-2xl border border-black/5 bg-white p-6">
            <p className="text-3xl font-black text-primary">
              {new Intl.NumberFormat("fa-IR", { maximumFractionDigits: 2 }).format(stat.value)}
              {stat.suffix}
            </p>
            <h2 className="mt-3 text-sm font-bold text-black/70">{stat.label}</h2>
          </article>
        ))}
      </div>
    </section>
  );
}

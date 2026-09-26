import Link from "next/link";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-slate-950 text-white">
      <div className="mx-auto max-w-6xl px-6 py-12">
        <header className="mb-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-poppy-500 text-lg font-bold text-white shadow-soft">
              P
            </div>
            <div>
              <p className="text-xl font-semibold">Poppy</p>
            </div>
          </div>

          <nav className="flex items-center gap-4 text-sm text-slate-300">
            <Link href="/login" className="rounded-full px-4 py-2 transition hover:bg-slate-800">
              Log in
            </Link>
            <Link href="/signup" className="rounded-full bg-poppy-500 px-4 py-2 font-medium text-white transition hover:bg-poppy-600">
              Sign up
            </Link>
          </nav>
        </header>

        <section className="grid gap-10 pb-16 pt-8 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
          <div>
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-poppy-500/30 bg-poppy-500/10 px-3 py-1 text-sm text-poppy-100">
              Never miss the sale you actually want
            </div>

            <h1 className="max-w-xl text-5xl font-black tracking-tight text-white md:text-6xl">
              Curated store alerts for the deals you care about.
            </h1>

            <p className="mt-6 max-w-xl text-lg text-slate-300">
              Poppy helps you pick the stores you love and sends a clean, focused notification when a sale is coming up.
              No more inbox overload from every retailer in the world.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <Link href="/signup" className="rounded-full bg-poppy-500 px-6 py-3 font-semibold text-white shadow-soft transition hover:bg-poppy-600">
                Start free
              </Link>
              <Link href="/dashboard" className="rounded-full border border-slate-700 px-6 py-3 font-semibold text-slate-100 transition hover:border-slate-500 hover:bg-slate-900">
                View demo dashboard
              </Link>
            </div>
          </div>

          <div className="rounded-3xl border border-slate-800 bg-slate-900/80 p-6 shadow-soft">
            <div className="mb-5 flex items-center justify-between">
              <p className="text-sm font-medium uppercase tracking-[0.2em] text-slate-400">This week</p>
              <span className="rounded-full bg-emerald-500/15 px-2.5 py-1 text-xs font-medium text-emerald-300">
                6 active alerts
              </span>
            </div>

            <div className="space-y-4">
              {[
                { name: "Target", deal: "Back-to-school sale", color: "bg-rose-500" },
                { name: "Macy's", deal: "Members day preview", color: "bg-purple-500" },
                { name: "Nike", deal: "Weekend sneaker drop", color: "bg-sky-500" },
                { name: "Best Buy", deal: "Tech markdowns", color: "bg-amber-500" },
              ].map((item) => (
                <div key={item.name} className="flex items-center justify-between rounded-2xl border border-slate-800 bg-slate-950 p-4">
                  <div className="flex items-center gap-3">
                    <div className={`h-10 w-10 rounded-xl ${item.color}`} />
                    <div>
                      <p className="font-semibold text-white">{item.name}</p>
                      <p className="text-sm text-slate-400">{item.deal}</p>
                    </div>
                  </div>
                  <span className="rounded-full bg-poppy-500/10 px-2 py-1 text-xs font-semibold text-poppy-200">
                    Ready
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}

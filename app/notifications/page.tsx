import Link from "next/link";
import { PoppyApp } from "@/components/poppy-app";

export default function NotificationsPage() {
  return (
    <main className="min-h-screen bg-slate-100 text-slate-900">
      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
        <header className="mb-8 flex items-center justify-between gap-4 rounded-3xl bg-slate-900 px-6 py-4 text-white shadow-soft">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-poppy-500 text-lg font-bold text-white">
              P
            </div>
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-slate-400">Notifications</p>
              <h1 className="text-xl font-semibold">Poppy</h1>
            </div>
          </div>

          <nav className="flex items-center gap-3 text-sm text-slate-300">
            <Link href="/dashboard" className="rounded-full px-3 py-2 transition hover:bg-slate-800">Dashboard</Link>
            <Link href="/stores" className="rounded-full px-3 py-2 transition hover:bg-slate-800">Stores</Link>
            <Link href="/notifications" className="rounded-full bg-slate-800 px-3 py-2 transition hover:bg-slate-700">Alerts</Link>
            <Link href="/" className="rounded-full border border-slate-700 px-3 py-2 transition hover:border-slate-500">Home</Link>
          </nav>
        </header>

        <PoppyApp mode="notifications" />
      </div>
    </main>
  );
}

import Link from "next/link";

export default function SignupPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-100 px-4">
      <div className="w-full max-w-md rounded-3xl bg-white p-8 shadow-soft">
        <div className="mb-8 flex items-center justify-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-poppy-500 text-xl font-bold text-white">P</div>
          <h1 className="text-2xl font-bold text-slate-900">Poppy</h1>
        </div>

        <h2 className="mb-2 text-2xl font-bold text-slate-900">Create your account</h2>
        <p className="mb-6 text-sm text-slate-600">Track the stores you love and never miss a sale again.</p>

        <form className="space-y-4">
          <div>
            <label className="mb-2 block text-sm font-medium text-slate-700">Full name</label>
            <input type="text" placeholder="Jane Smith" className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none transition focus:border-poppy-500 focus:ring-2 focus:ring-poppy-200" />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-slate-700">Email</label>
            <input type="email" placeholder="you@example.com" className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none transition focus:border-poppy-500 focus:ring-2 focus:ring-poppy-200" />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-slate-700">Password</label>
            <input type="password" placeholder="Create a password" className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none transition focus:border-poppy-500 focus:ring-2 focus:ring-poppy-200" />
          </div>

          <Link href="/stores" className="block w-full rounded-2xl bg-poppy-500 px-4 py-3 text-center font-semibold text-white transition hover:bg-poppy-600">
            Sign up
          </Link>
        </form>

        <p className="mt-6 text-center text-sm text-slate-600">
          Already have an account? <Link href="/login" className="font-semibold text-poppy-600">Log in</Link>
        </p>
      </div>
    </main>
  );
}

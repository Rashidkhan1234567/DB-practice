import Link from "next/link";

export default function Home() {
  return (
    <div className="relative flex min-h-screen items-center justify-center bg-black font-sans">
      {/* animated gradient background */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-br from-indigo-700 via-pink-600 to-rose-400 opacity-90 blur-lg animate-[pulse_8s_ease-in-out_infinite]" />
      <div className="absolute inset-0 -z-20 bg-[radial-gradient(ellipse_at_top_left,_var(--tw-gradient-stops))] from-white/4 via-transparent to-transparent mix-blend-overlay" />

      <main className="relative z-10 mx-6 w-full max-w-3xl rounded-3xl bg-white/10 px-8 py-16 backdrop-blur-md text-center shadow-lg sm:px-16 sm:py-24">
        <h1 className="mb-6 text-5xl font-extrabold leading-tight tracking-tight text-white drop-shadow-md">
          Login Required
        </h1>

        <p className="mx-auto mb-8 max-w-xl text-lg text-white/85">
          You need to sign in or create an account to continue. Choose an option
          below to proceed.
        </p>

        <div className="mx-auto flex max-w-sm gap-4 sm:gap-6">
          <Link
            href="/login"
            className="inline-flex w-1/2 items-center justify-center rounded-full bg-white/95 px-6 py-3 text-sm font-semibold text-indigo-700 shadow-lg transition transform hover:-translate-y-0.5 hover:scale-105 focus:outline-none focus:ring-4 focus:ring-white/40"
          >
            Login
          </Link>

          <Link
            href="/create-account"
            className="inline-flex w-1/2 items-center justify-center rounded-full bg-transparent px-6 py-3 text-sm font-semibold text-white ring-1 ring-white/30 transition transform hover:-translate-y-0.5 hover:scale-105 focus:outline-none focus:ring-4 focus:ring-white/25"
          >
            Create Account
          </Link>
        </div>

        <div className="mt-10 text-sm text-white/60">
          No backend yet — forms will log input values to console.
        </div>
      </main>
    </div>
  );
}

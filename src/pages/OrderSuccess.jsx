import { Link } from "react-router-dom";

export default function OrderSuccess() {
  return (
    <section className="mx-auto flex min-h-[60vh] max-w-3xl items-center px-4 py-16 sm:px-6 lg:px-8">
      <div className="w-full rounded-2xl border border-zinc-800 bg-[#111111] p-8 text-center sm:p-12">
        <h1 className="text-3xl font-bold tracking-tight text-zinc-50">Thank You!</h1>
        <p className="mt-4 text-zinc-300">
          Your order has been placed successfully. We are preparing it now.
        </p>

        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Link
            to="/"
            className="inline-flex h-12 items-center justify-center rounded-lg bg-cyan-400 px-8 text-sm font-bold tracking-wide text-zinc-950 transition duration-300 hover:shadow-glow"
          >
            Continue Shopping
          </Link>
          <Link
            to="/profile"
            className="inline-flex h-12 items-center justify-center rounded-lg border border-zinc-700 px-8 text-sm font-semibold text-zinc-100 transition duration-300 hover:border-cyan-400 hover:text-cyan-300"
          >
            Go to Profile
          </Link>
        </div>
      </div>
    </section>
  );
}

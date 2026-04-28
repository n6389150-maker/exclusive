import { Link } from "react-router-dom";
import Footer from "../components/Footer.jsx";

export default function NotFound() {
  return (
    <>
      <section className="mx-auto flex min-h-[70vh] w-full max-w-6xl flex-col px-4 py-16 sm:px-6 lg:px-8">
        <div className="mb-12 flex items-center gap-2 text-sm text-zinc-400">
          <Link to="/" className="hover:text-cyan-300">
            Home
          </Link>
          <span>/</span>
          <span className="font-medium text-zinc-100">404 Error</span>
        </div>

        <div className="flex flex-1 flex-col items-center justify-center text-center">
          <h1 className="text-6xl font-bold tracking-tight text-zinc-50 sm:text-8xl md:text-9xl">
            404 Not Found
          </h1>
          <p className="mt-6 text-sm text-zinc-300 sm:text-base">
            Your visited page not found. You may go home page.
          </p>
          <Link
            to="/"
            className="mt-10 inline-flex h-14 items-center justify-center rounded-lg bg-cyan-400 px-10 text-sm font-bold tracking-wide text-zinc-950 transition duration-300 hover:shadow-glow"
          >
            Back to home page
          </Link>
        </div>
      </section>
      <Footer />
    </>
  );
}

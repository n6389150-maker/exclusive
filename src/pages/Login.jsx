import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../firebase";
import sideImage from "../assets/side-image.png";

export default function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");
    setLoading(true);

    try {
      await signInWithEmailAndPassword(auth, email, password);
      navigate("/");
    } catch (err) {
      setError(err?.message || "Login failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mx-auto grid min-h-[calc(100vh-88px)] max-w-6xl grid-cols-1 items-center gap-8 px-4 py-12 md:grid-cols-2 md:gap-10 md:py-16">
      <div className="hidden h-full min-h-[360px] items-center justify-center rounded-xl border border-zinc-800 bg-[#111111] p-8 md:flex">
        <img src={sideImage} alt="Login side illustration" className="max-h-[360px] w-full object-contain" />
      </div>

      <div className="w-full max-w-md md:mx-auto">
        <h1 className="text-2xl font-bold text-zinc-50 sm:text-3xl">Log in to Exclusive</h1>
        <p className="mt-2 text-sm text-zinc-300">Enter your details below</p>

        <form className="mt-8 space-y-7" onSubmit={handleSubmit} noValidate>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Email or Phone Number"
            className="h-12 w-full rounded-xl border border-zinc-800 bg-[#111111] px-4 text-sm text-zinc-100 outline-none placeholder:text-zinc-500 focus:ring-2 focus:ring-cyan-500/50"
          />

          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Password"
            className="h-12 w-full rounded-xl border border-zinc-800 bg-[#111111] px-4 text-sm text-zinc-100 outline-none placeholder:text-zinc-500 focus:ring-2 focus:ring-cyan-500/50"
          />

          {error ? <p className="text-sm text-red-400">{error}</p> : null}

          <div className="flex flex-col items-stretch gap-3 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-lg bg-cyan-400 px-6 py-3 text-sm font-bold tracking-wide text-zinc-950 disabled:opacity-70 sm:w-auto sm:px-12"
            >
              {loading ? "Logging in..." : "Log In"}
            </button>

            <button type="button" className="text-sm font-medium text-zinc-300 hover:text-cyan-300">
              Forget Password?
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

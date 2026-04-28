import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { GoogleAuthProvider, createUserWithEmailAndPassword, signInWithPopup } from "firebase/auth";
import { auth } from "../firebase";
import authSideImage from "../assets/auth-side-image.png";

export default function SignUp() {
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const validate = () => {
    if (!name.trim()) return "Please enter your name.";
    if (!email.trim()) return "Please enter your email.";
    if (!email.includes("@")) return "Please enter a valid email address.";
    if (!password.trim()) return "Please enter your password.";
    if (password.length < 6) return "Password must be at least 6 characters.";
    return "";
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const validationError = validate();
    if (validationError) {
      setError(validationError);
      return;
    }
    setError("");
    setLoading(true);
    try {
      await createUserWithEmailAndPassword(auth, email, password);
      navigate("/");
    } catch (err) {
      setError(err?.message || "Sign up failed");
    } finally {
      setLoading(false);
    }
  };

  const handleGoogle = async () => {
    setError("");
    const provider = new GoogleAuthProvider();
    try {
      await signInWithPopup(auth, provider);
      navigate("/");
    } catch (err) {
      setError(err?.message || "Google sign-in failed");
    }
  };

  return (
    <div className="mx-auto grid min-h-[calc(100vh-88px)] max-w-6xl grid-cols-1 items-center gap-8 px-4 py-12 md:grid-cols-2 md:gap-10 md:py-16">
      <div className="hidden h-full min-h-[360px] items-center justify-center rounded-xl border border-zinc-800 bg-[#111111] p-8 md:flex">
        <img src={authSideImage} alt="Auth side illustration" className="max-h-[360px] w-full object-contain" />
      </div>

      <div className="w-full max-w-md md:mx-auto">
        <h1 className="text-2xl font-bold text-zinc-50 sm:text-3xl">Create an account</h1>
        <p className="mt-2 text-sm text-zinc-300">Enter your details below</p>

        <form className="mt-6 space-y-6" onSubmit={handleSubmit} noValidate>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Name"
            className="h-12 w-full rounded-xl border border-zinc-800 bg-[#111111] px-4 text-sm text-zinc-100 outline-none placeholder:text-zinc-500 focus:ring-2 focus:ring-cyan-500/50"
          />
          <input
            type="text"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Email"
            className="h-12 w-full rounded-xl border border-zinc-800 bg-[#111111] px-4 text-sm text-zinc-100 outline-none placeholder:text-zinc-500 focus:ring-2 focus:ring-cyan-500/50"
          />
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Password"
            className="h-12 w-full rounded-xl border border-zinc-800 bg-[#111111] px-4 text-sm text-zinc-100 outline-none placeholder:text-zinc-500 focus:ring-2 focus:ring-cyan-500/50"
          />

          {error ? <p className="text-xs text-red-400">{error}</p> : null}

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-lg bg-cyan-400 py-3 text-sm font-bold tracking-wide text-zinc-950"
          >
            {loading ? "Creating..." : "Create Account"}
          </button>

          <button
            type="button"
            onClick={handleGoogle}
            className="flex w-full items-center justify-center gap-3 rounded-lg border border-zinc-700 bg-[#111111] py-3 text-sm font-semibold text-zinc-100 hover:border-cyan-400"
          >
            <svg width="18" height="18" viewBox="0 0 48 48" aria-hidden="true">
              <path
                fill="#FFC107"
                d="M43.611 20.083H42V20H24v8h11.303C33.497 32.659 29.033 36 24 36c-6.627 0-12-5.373-12-12s5.373-12 12-12c3.059 0 5.842 1.153 7.957 3.043l5.657-5.657C34.046 6.053 29.264 4 24 4 12.955 4 4 12.955 4 24s8.955 20 20 20c11.045 0 20-8.955 20-20 0-1.341-.138-2.65-.389-3.917z"
              />
              <path
                fill="#FF3D00"
                d="M6.306 14.691l6.571 4.819C14.474 16.108 18.961 12 24 12c3.059 0 5.842 1.153 7.957 3.043l5.657-5.657C34.046 6.053 29.264 4 24 4c-7.09 0-13.243 3.686-17.694 9.691z"
              />
              <path
                fill="#4CAF50"
                d="M24 44c5.09 0 9.79-1.94 13.314-5.114l-6.146-5.205C29.08 35.091 26.656 36 24 36c-5.014 0-9.463-3.314-11.27-7.936l-6.47 4.985C10.682 39.556 16.9 44 24 44z"
              />
              <path
                fill="#1976D2"
                d="M43.611 20.083H42V20H24v8h11.303c-.851 2.345-2.516 4.304-4.681 5.681l6.146 5.205C36.4 39.261 44 34 44 24c0-1.341-.138-2.65-.389-3.917z"
              />
            </svg>
            Sign up with Google
          </button>
        </form>

        <div className="mt-6 text-sm text-zinc-300">
          Already have account?{" "}
          <Link className="font-semibold text-cyan-300" to="/login">
            Log in
          </Link>
        </div>
      </div>
    </div>
  );
}

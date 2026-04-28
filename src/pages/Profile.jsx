import { onAuthStateChanged, updateProfile } from "firebase/auth";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { auth } from "../firebase";

export default function Profile() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");
  const [form, setForm] = useState({
    name: "",
    email: "",
    address: "",
  });

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (currentUser) => {
      if (!currentUser) {
        navigate("/login");
        return;
      }

      const savedAddress = localStorage.getItem(`address_${currentUser.uid}`) || "";
      setForm({
        name: currentUser.displayName || "",
        email: currentUser.email || "",
        address: savedAddress,
      });
      setLoading(false);
    });

    return () => unsub();
  }, [navigate]);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSave = async (event) => {
    event.preventDefault();
    if (!auth.currentUser) return;

    setSaving(true);
    setMessage("");

    try {
      await updateProfile(auth.currentUser, {
        displayName: form.name.trim(),
      });
      localStorage.setItem(`address_${auth.currentUser.uid}`, form.address.trim());
      setMessage("Profile updated successfully.");
    } catch (err) {
      setMessage(err?.message || "Failed to update profile.");
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="mx-auto max-w-6xl px-4 py-12">
        <p className="text-sm text-zinc-400">Loading profile...</p>
      </div>
    );
  }

  return (
    <section className="mx-auto max-w-6xl px-4 py-12">
      <div className="rounded-xl border border-zinc-800 bg-[#111111] p-6 md:p-8">
        <h1 className="text-2xl font-bold text-zinc-50">Manage My Account</h1>
        <p className="mt-2 text-sm text-zinc-400">Your profile data is synced from the current Firebase user.</p>

        <form onSubmit={handleSave} className="mt-8 grid gap-6 md:grid-cols-2">
          <label className="space-y-2 text-sm">
            <span className="font-medium text-zinc-200">Full Name</span>
            <input
              name="name"
              value={form.name}
              onChange={handleChange}
              className="w-full rounded-md border border-zinc-800 bg-zinc-950 px-4 py-3 text-sm text-zinc-100 outline-none focus:border-cyan-400 focus:ring-2 focus:ring-cyan-500/50"
              placeholder="Your name"
            />
          </label>

          <label className="space-y-2 text-sm">
            <span className="font-medium text-zinc-200">Email</span>
            <input
              name="email"
              value={form.email}
              readOnly
              className="w-full rounded-md border border-zinc-800 bg-zinc-900 px-4 py-3 text-sm text-zinc-400 outline-none"
            />
          </label>

          <label className="space-y-2 text-sm md:col-span-2">
            <span className="font-medium text-zinc-200">Address</span>
            <input
              name="address"
              value={form.address}
              onChange={handleChange}
              className="w-full rounded-md border border-zinc-800 bg-zinc-950 px-4 py-3 text-sm text-zinc-100 outline-none focus:border-cyan-400 focus:ring-2 focus:ring-cyan-500/50"
              placeholder="Enter your address"
            />
          </label>

          {message ? (
            <p className={`text-sm md:col-span-2 ${message.includes("success") ? "text-cyan-300" : "text-red-400"}`}>
              {message}
            </p>
          ) : null}

          <button
            type="submit"
            disabled={saving}
            className="w-fit rounded-lg bg-cyan-400 px-8 py-3 text-sm font-bold tracking-wide text-zinc-950 disabled:opacity-70"
          >
            {saving ? "Saving..." : "Save Changes"}
          </button>
        </form>
      </div>
    </section>
  );
}

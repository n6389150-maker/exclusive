import { useState } from "react";
import { Link } from "react-router-dom";
import { Phone, Mail } from "lucide-react";
import { toast } from "react-toastify";
import { db } from "../firebase";
import { addDoc, collection, serverTimestamp } from "firebase/firestore";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.phone || !formData.message) {
      toast.error("Please fill in all fields.");
      return;
    }
    setLoading(true);
    try {
      await addDoc(collection(db, "contactMessages"), {
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        message: formData.message,
        createdAt: serverTimestamp(),
      });
      toast.success("Билдирүүңүз ийгиликтүү жөнөтүлдү!");
      setFormData({ name: "", email: "", phone: "", message: "" });
    } catch (error) {
      console.error("Error adding document: ", error);
      toast.error("Error sending message. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Breadcrumbs */}
      <nav className="mb-8 text-sm text-zinc-400">
        <Link to="/" className="hover:text-cyan-300">
          Home
        </Link>{" "}
        / <span className="text-zinc-100">Contact</span>
      </nav>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
        {/* Left Column: Contact Info */}
        <div className="rounded-lg border border-zinc-800 bg-zinc-900 p-10">
          {/* Call To Us */}
          <div className="mb-8">
            <div className="mb-4 flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-cyan-500">
                <Phone size={24} className="text-black" />
              </div>
              <h3 className="text-xl font-bold text-zinc-100">Call To Us</h3>
            </div>
            <p className="mb-2 text-zinc-300">We are available 24/7, 7 days a week.</p>
            <p className="text-zinc-300">Phone: +8801611112222</p>
          </div>

          <hr className="mb-8 border-zinc-700" />

          {/* Write To Us */}
          <div>
            <div className="mb-4 flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-cyan-500">
                <Mail size={24} className="text-black" />
              </div>
              <h3 className="text-xl font-bold text-zinc-100">Write To Us</h3>
            </div>
            <p className="mb-2 text-zinc-300">
              Fill out our form and we will contact you within 24 hours.
            </p>
            <p className="text-zinc-300">Emails: customer@exclusive.com</p>
            <p className="text-zinc-300">support@exclusive.com</p>
          </div>
        </div>

        {/* Right Column: Contact Form */}
        <div className="rounded-lg border border-zinc-800 bg-zinc-900 p-10">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <input
                type="text"
                name="name"
                placeholder="Your Name *"
                value={formData.name}
                onChange={handleChange}
                required
                className="w-full rounded-md border border-zinc-700 bg-zinc-800 px-4 py-3 text-zinc-100 placeholder-zinc-500 focus:border-cyan-500 focus:outline-none"
              />
            </div>
            <div>
              <input
                type="email"
                name="email"
                placeholder="Your Email *"
                value={formData.email}
                onChange={handleChange}
                required
                className="w-full rounded-md border border-zinc-700 bg-zinc-800 px-4 py-3 text-zinc-100 placeholder-zinc-500 focus:border-cyan-500 focus:outline-none"
              />
            </div>
            <div>
              <input
                type="tel"
                name="phone"
                placeholder="Your Phone *"
                value={formData.phone}
                onChange={handleChange}
                required
                className="w-full rounded-md border border-zinc-700 bg-zinc-800 px-4 py-3 text-zinc-100 placeholder-zinc-500 focus:border-cyan-500 focus:outline-none"
              />
            </div>
            <div>
              <textarea
                name="message"
                placeholder="Your Message"
                value={formData.message}
                onChange={handleChange}
                rows={6}
                className="w-full resize-none rounded-md border border-zinc-700 bg-zinc-800 px-4 py-3 text-zinc-100 placeholder-zinc-500 focus:border-cyan-500 focus:outline-none"
              />
            </div>
            <div className="flex justify-end">
              <button
                type="submit"
                disabled={loading}
                className="rounded-md bg-cyan-500 px-8 py-3 font-bold text-black hover:bg-cyan-400 focus:outline-none focus:ring-2 focus:ring-cyan-500 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? "Sending..." : "Send Message"}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
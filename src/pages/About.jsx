import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  Store,
  DollarSign,
  Gift,
  ShoppingBag,
  Truck,
  Headset,
  ShieldCheck,
} from "lucide-react";
import Footer from "../components/Footer.jsx";

const storyImage =
  "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=1400&q=80";

const teamMembers = [
  {
    name: "Tom Cruise",
    role: "Founder & Chairman",
    image:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=900&q=80",
  },
  {
    name: "Emma Watson",
    role: "Managing Director",
    image:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=900&q=80",
  },
  {
    name: "Will Smith",
    role: "Product Designer",
    image:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=900&q=80",
  },
];

const stats = [
  {
    icon: Store,
    value: "10.5k",
    label: "Sellers active on our site",
  },
  {
    icon: DollarSign,
    value: "33k",
    label: "Monthly Product Sale",
    highlighted: true,
  },
  {
    icon: ShoppingBag,
    value: "45.5k",
    label: "Customer active in our site",
  },
  {
    icon: Gift,
    value: "25k",
    label: "Annual gross sale in our site",
  },
];

const services = [
  {
    icon: Truck,
    title: "FREE AND FAST DELIVERY",
    description: "Free delivery for all orders over $140",
  },
  {
    icon: Headset,
    title: "24/7 CUSTOMER SERVICE",
    description: "Friendly 24/7 customer support",
  },
  {
    icon: ShieldCheck,
    title: "MONEY BACK GUARANTEE",
    description: "We return money within 30 days",
  },
];

const DOT_COUNT = 5;

export default function About() {
  const [activeDot, setActiveDot] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveDot((prev) => (prev + 1) % DOT_COUNT);
    }, 4500);

    return () => clearInterval(timer);
  }, []);

  const visibleTeam = useMemo(
    () => Array.from({ length: 3 }, (_, idx) => teamMembers[(activeDot + idx) % teamMembers.length]),
    [activeDot]
  );

  return (
    <>
      <section className="mx-auto w-full max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="mb-10 flex items-center gap-2 text-sm text-zinc-400">
          <Link to="/" className="hover:text-cyan-300">
            Home
          </Link>
          <span>/</span>
          <span className="font-medium text-zinc-100">About</span>
        </div>

        <div className="grid items-center gap-10 lg:grid-cols-2">
          <div>
            <h1 className="text-3xl font-bold text-zinc-50 sm:text-4xl">Our Story</h1>
            <div className="mt-6 space-y-4 text-sm leading-7 text-zinc-300 sm:text-base">
              <p>
                Launched in 2015, Exclusive is South Asia&apos;s premier online shopping marketplace
                with an active presence in Bangladesh. Supported by a wide range of tailored
                marketing, data, and service solutions, Exclusive has 10,500 sellers and 300 brands
                and serves 3 million customers across the region.
              </p>
              <p>
                Exclusive has more than 1 million products to offer, growing very fast. We continue
                to provide a sharp, premium commerce experience with deep value, dependable service,
                and a product-first platform customers trust.
              </p>
            </div>
          </div>

          <div className="overflow-hidden rounded-2xl border border-zinc-800 bg-[#111111]">
            <img
              src={storyImage}
              alt="People carrying shopping bags"
              className="h-full min-h-[300px] w-full object-cover"
            />
          </div>
        </div>

        <div className="mt-16 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {stats.map((item) => {
            const Icon = item.icon;
            const cardClass = item.highlighted
              ? "border-cyan-400 bg-cyan-400 text-zinc-950"
              : "border-zinc-800 bg-zinc-900 text-zinc-100";
            const iconClass = item.highlighted
              ? "bg-zinc-950 text-cyan-300"
              : "bg-zinc-950 text-cyan-300";

            return (
              <article
                key={item.value}
                className={`rounded-xl border p-6 transition-all duration-300 hover:scale-[1.02] ${cardClass}`}
              >
                <div className={`mb-5 inline-flex h-12 w-12 items-center justify-center rounded-full ${iconClass}`}>
                  <Icon size={22} />
                </div>
                <h3 className="text-3xl font-bold tracking-wide">{item.value}</h3>
                <p className={`mt-2 text-sm ${item.highlighted ? "text-zinc-900" : "text-zinc-300"}`}>
                  {item.label}
                </p>
              </article>
            );
          })}
        </div>

        <div className="mt-16">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {visibleTeam.map((member) => (
              <article
                key={`${member.name}-${member.role}`}
                className="overflow-hidden rounded-xl border border-zinc-800 bg-zinc-900"
              >
                <div className="aspect-[4/4.2] overflow-hidden bg-zinc-950">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="h-full w-full object-cover transition duration-500 hover:scale-105"
                  />
                </div>
                <div className="p-5">
                  <h3 className="text-2xl font-bold text-zinc-50">{member.name}</h3>
                  <p className="mt-1 text-sm text-zinc-300">{member.role}</p>
                  <div className="mt-4 flex items-center gap-3 text-zinc-300">
                    <a
                      href="#"
                      aria-label="Twitter"
                      className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-zinc-700 text-xs font-bold hover:border-cyan-400 hover:text-cyan-300"
                    >
                      X
                    </a>
                    <a
                      href="#"
                      aria-label="Instagram"
                      className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-zinc-700 text-xs font-bold hover:border-cyan-400 hover:text-cyan-300"
                    >
                      IG
                    </a>
                    <a
                      href="#"
                      aria-label="LinkedIn"
                      className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-zinc-700 text-xs font-bold hover:border-cyan-400 hover:text-cyan-300"
                    >
                      in
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-8 flex justify-center gap-2">
            {Array.from({ length: DOT_COUNT }).map((_, idx) => (
              <button
                key={`dot-${idx}`}
                type="button"
                onClick={() => setActiveDot(idx)}
                className={`h-2.5 w-2.5 rounded-full border transition ${
                  activeDot === idx
                    ? "border-cyan-300 bg-cyan-300"
                    : "border-zinc-600 bg-zinc-800 hover:border-cyan-400"
                }`}
                aria-label={`Show team slide ${idx + 1}`}
              />
            ))}
          </div>
        </div>

        <div className="mt-16 grid gap-6 md:grid-cols-3">
          {services.map((service) => {
            const Icon = service.icon;
            return (
              <article
                key={service.title}
                className="rounded-xl border border-zinc-800 bg-zinc-900 p-6 text-center"
              >
                <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-cyan-400 text-zinc-950">
                  <Icon size={25} />
                </div>
                <h3 className="text-sm font-bold tracking-wide text-zinc-50">{service.title}</h3>
                <p className="mt-2 text-xs text-zinc-300">{service.description}</p>
              </article>
            );
          })}
        </div>
      </section>

      <Footer />
    </>
  );
}

import { Headset, ShieldCheck, Truck } from "lucide-react";

const services = [
  {
    title: "Free Delivery",
    description: "Free shipping on all orders",
    icon: Truck,
  },
  {
    title: "24/7 Customer Service",
    description: "Friendly 24/7 customer support",
    icon: Headset,
  },
  {
    title: "Money Back Guarantee",
    description: "We return money within 30 days",
    icon: ShieldCheck,
  },
];

export default function ServicesFooter() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-10">
      <div className="grid gap-6 md:grid-cols-3">
        {services.map((service) => {
          const Icon = service.icon;
          return (
            <div key={service.title} className="flex flex-col items-center rounded-xl border border-zinc-800 bg-[#111111] p-6 text-center">
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-cyan-400 text-zinc-950">
                <Icon size={26} />
              </div>
              <h3 className="mt-4 text-sm font-bold text-zinc-100">{service.title}</h3>
              <p className="mt-1 text-xs text-zinc-400">{service.description}</p>
            </div>
          );
        })}
      </div>
    </section>
  );
}

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Target, Eye, Award, MapPin } from "lucide-react";

const values = [
  {
    icon: Target,
    title: "Our Mission",
    description:
      "To simplify hospital procurement by becoming the single trusted source for every supply — from critical medical equipment to everyday essentials — enabling healthcare teams to focus entirely on patient care.",
  },
  {
    icon: Eye,
    title: "Our Vision",
    description:
      "To become India's most reliable hospital supply partner, known for competitive pricing, quality assurance, and a relationship-first approach that grows alongside our clients.",
  },
  {
    icon: Award,
    title: "Our Promise",
    description:
      "Every order is backed by our quality commitment. We source only from certified manufacturers, ensure GST-compliant invoicing, and provide a dedicated account manager for every hospital partner.",
  },
];

export default function About() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="about" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section header */}
        <div className="text-center mb-16">
          <span className="inline-block bg-sky-50 text-sky-600 text-xs font-semibold px-4 py-1.5 rounded-full uppercase tracking-widest mb-4">
            Who We Are
          </span>
          <h2 className="text-4xl font-extrabold text-slate-900 mb-4">
            Built for Hospitals. <br className="hidden md:block" />
            <span className="text-sky-600">Driven by Purpose.</span>
          </h2>
          <p className="text-slate-500 max-w-2xl mx-auto text-lg leading-relaxed">
            Founded in 2026 in Loni, Maharashtra, Aditya Medical Supplies was born from a simple observation: hospitals spend too much time finding too many vendors for too many products.
          </p>
        </div>

        {/* Story + image */}
        <div ref={ref} className="grid lg:grid-cols-2 gap-14 items-center mb-20">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7 }}
          >
            <div className="relative rounded-3xl overflow-hidden shadow-xl shadow-sky-50">
              <img
                src="https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=700&q=80"
                alt="Modern hospital interior"
                className="w-full h-[400px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-tr from-sky-600/20 to-transparent" />
            </div>

            {/* Founding badge */}
            <div className="flex items-center gap-3 mt-6 bg-sky-50 rounded-2xl p-4">
              <MapPin size={22} className="text-sky-500 shrink-0" />
              <div>
                <p className="font-semibold text-slate-800 text-sm">Registered in Loni, Maharashtra</p>
                <p className="text-slate-500 text-xs">GST Registered · Founded 2026 · Serving Pune & Beyond</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="space-y-6"
          >
            <p className="text-slate-600 leading-relaxed text-[15px]">
              Hospital administrators routinely deal with dozens of different vendors for beds, surgical instruments, linen, electrical fittings, cleaning supplies, and more. Each vendor means separate negotiations, separate invoices, and separate follow-ups.
            </p>
            <p className="text-slate-600 leading-relaxed text-[15px]">
              We set out to solve that. Aditya Medical Supplies aggregates everything a hospital needs under one roof. Our team negotiates directly with manufacturers and bulk distributors so that hospitals get the best prices without the overhead of managing multiple supplier relationships.
            </p>
            <p className="text-slate-600 leading-relaxed text-[15px]">
              Our first clients are leading hospitals in Pune — and we are growing fast. Every hospital we serve gets a dedicated account manager, transparent pricing, and the assurance that quality standards are never compromised.
            </p>

            <div className="pt-2 flex flex-wrap gap-3">
              {["GST Registered", "Pan-India Logistics", "Bulk Discounts", "Certified Suppliers"].map((tag) => (
                <span key={tag} className="bg-slate-50 border border-slate-200 text-slate-600 text-xs font-medium px-3 py-1.5 rounded-full">
                  {tag}
                </span>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Values grid */}
        <div className="grid md:grid-cols-3 gap-6">
          {values.map(({ icon: Icon, title, description }, i) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.2 + i * 0.12 }}
              className="bg-gradient-to-br from-sky-50 to-blue-50 rounded-2xl p-7 border border-sky-100"
            >
              <div className="w-11 h-11 rounded-xl bg-sky-600 flex items-center justify-center mb-5 shadow-md shadow-sky-200">
                <Icon size={22} className="text-white" />
              </div>
              <h3 className="font-bold text-slate-800 text-lg mb-3">{title}</h3>
              <p className="text-slate-500 text-sm leading-relaxed">{description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

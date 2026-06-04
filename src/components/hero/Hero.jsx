import { motion } from "framer-motion";
import { ArrowRight, ShieldCheck, Truck, Headset } from "lucide-react";

const stats = [
  { value: "500+", label: "Product Categories" },
  { value: "10+", label: "Hospital Partners" },
  { value: "24/7", label: "Support" },
  { value: "100%", label: "GST Compliant" },
];

const badges = [
  { icon: ShieldCheck, text: "GST Registered" },
  { icon: Truck, text: "Pan-India Delivery" },
  { icon: Headset, text: "Dedicated Account Manager" },
];

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex flex-col justify-center overflow-hidden bg-gradient-to-br from-sky-50 via-white to-blue-50"
    >
      {/* Background decorative blobs */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] rounded-full bg-sky-100/60 blur-3xl -translate-y-1/3 translate-x-1/3 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full bg-blue-100/50 blur-3xl translate-y-1/3 -translate-x-1/3 pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-6 pt-32 pb-20 grid lg:grid-cols-2 gap-16 items-center">
        {/* Left */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
        >
          <span className="inline-flex items-center gap-2 bg-sky-100 text-sky-700 text-xs font-semibold px-4 py-1.5 rounded-full mb-6 tracking-wide uppercase">
            Trusted Hospital Supply Partner
          </span>

          <h1 className="text-5xl lg:text-6xl font-extrabold text-slate-900 leading-tight mb-6">
            One Source.{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-500 to-blue-600">
              Every Supply.
            </span>
          </h1>

          <p className="text-lg text-slate-500 leading-relaxed mb-8 max-w-xl">
            From hospital beds to light bulbs — Aditya Medical Supplies is your single trusted partner for every item your hospital needs. No more juggling multiple vendors. Better pricing. Faster delivery.
          </p>

          {/* Badges */}
          <div className="flex flex-wrap gap-3 mb-10">
            {badges.map(({ icon: Icon, text }) => (
              <span
                key={text}
                className="flex items-center gap-1.5 bg-white border border-slate-200 text-slate-600 text-sm px-4 py-2 rounded-full shadow-sm"
              >
                <Icon size={15} className="text-sky-500" />
                {text}
              </span>
            ))}
          </div>

          <div className="flex flex-wrap gap-4">
            <a
              href="#contact"
              className="inline-flex items-center gap-2 bg-sky-600 hover:bg-sky-700 text-white font-semibold px-7 py-3.5 rounded-full transition-all shadow-lg shadow-sky-200 hover:shadow-sky-300 hover:-translate-y-0.5"
            >
              Request a Quote
              <ArrowRight size={18} />
            </a>
            <a
              href="#products"
              className="inline-flex items-center gap-2 bg-white text-slate-700 hover:text-sky-600 font-semibold px-7 py-3.5 rounded-full border border-slate-200 hover:border-sky-300 transition-all shadow-sm"
            >
              Explore Products
            </a>
          </div>
        </motion.div>

        {/* Right – hero image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          className="relative"
        >
          <div className="relative rounded-3xl overflow-hidden shadow-2xl shadow-sky-100">
            <img
              src="https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=800&q=80"
              alt="Hospital supply management"
              className="w-full h-[460px] object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-blue-900/30 to-transparent" />
          </div>

          {/* Floating card */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.6, duration: 0.5 }}
            className="absolute -bottom-6 -left-6 bg-white rounded-2xl shadow-xl p-5 flex items-center gap-4 border border-slate-100"
          >
            <div className="w-12 h-12 rounded-xl bg-green-50 flex items-center justify-center">
              <ShieldCheck className="text-green-500" size={24} />
            </div>
            <div>
              <p className="font-bold text-slate-800 text-sm">Quality Assured</p>
              <p className="text-slate-500 text-xs">All products sourced from certified suppliers</p>
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* Stats bar */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5, duration: 0.6 }}
        className="relative max-w-7xl mx-auto w-full px-6 pb-16"
      >
        <div className="bg-white rounded-2xl shadow-lg shadow-slate-100 border border-slate-100 grid grid-cols-2 md:grid-cols-4 divide-x divide-y md:divide-y-0 divide-slate-100">
          {stats.map((s) => (
            <div key={s.label} className="p-6 text-center">
              <p className="text-3xl font-extrabold text-sky-600 mb-1">{s.value}</p>
              <p className="text-sm text-slate-500 font-medium">{s.label}</p>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}

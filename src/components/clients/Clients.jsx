import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Building2 } from "lucide-react";

const partners = [
  { name: "Sahyadri Hospitals", city: "Pune", img: "https://images.unsplash.com/photo-1538108149393-fbbd81895907?auto=format&fit=crop&w=200&h=100&q=80" },
  { name: "Ruby Hall Clinic", city: "Pune", img: "https://images.unsplash.com/photo-1626315869436-d6781ba69d6e?auto=format&fit=crop&w=200&h=100&q=80" },
  { name: "Deenanath Mangeshkar Hospital", city: "Pune", img: "https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&w=200&h=100&q=80" },
  { name: "Inamdar Multispecialty Hospital", city: "Pune", img: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=200&h=100&q=80" },
  { name: "Poona Hospital", city: "Pune", img: "https://images.unsplash.com/photo-1551076805-e1869033e561?auto=format&fit=crop&w=200&h=100&q=80" },
  { name: "Noble Hospital", city: "Pune", img: "https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=200&h=100&q=80" },
];

export default function Clients() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <section id="clients" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-14">
          <span className="inline-block bg-sky-50 text-sky-600 text-xs font-semibold px-4 py-1.5 rounded-full uppercase tracking-widest mb-4">
            Our Partners
          </span>
          <h2 className="text-4xl font-extrabold text-slate-900 mb-4">
            Trusted by Leading{" "}
            <span className="text-sky-600">Healthcare Institutions</span>
          </h2>
          <p className="text-slate-500 max-w-xl mx-auto text-base">
            We are proud to support some of Pune's most respected hospitals — and growing every month.
          </p>
        </div>

        <div ref={ref} className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">
          {partners.map(({ name, city, img }, i) => (
            <motion.div
              key={name}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="group rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-all overflow-hidden bg-white"
            >
              <div className="h-32 overflow-hidden relative">
                <img
                  src={img}
                  alt={name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/50 to-transparent" />
              </div>
              <div className="p-5 flex items-start gap-3">
                <div className="w-9 h-9 rounded-lg bg-sky-50 flex items-center justify-center shrink-0">
                  <Building2 size={17} className="text-sky-600" />
                </div>
                <div>
                  <p className="font-bold text-slate-800 text-sm leading-snug">{name}</p>
                  <p className="text-slate-400 text-xs mt-0.5">{city}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.7 }}
          className="text-center text-slate-400 text-sm mt-10 italic"
        >
          * Partner names shown are placeholder examples. Real client partnerships will be listed upon approval.
        </motion.p>
      </div>
    </section>
  );
}

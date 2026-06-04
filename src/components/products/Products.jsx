import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import {
  BedDouble, Zap, Stethoscope, FlaskConical, Wind, Shirt,
  ShowerHead, UtensilsCrossed, Building2, Package, Syringe, Eye,
} from "lucide-react";

const categories = [
  {
    icon: BedDouble,
    title: "Furniture & Beds",
    description: "Hospital beds, ICU beds, patient trolleys, bedside tables, IV stands, wheelchairs, stretchers.",
    color: "bg-blue-50 text-blue-600 border-blue-100",
    iconBg: "bg-blue-600",
  },
  {
    icon: Stethoscope,
    title: "Medical Equipment",
    description: "ECG machines, patient monitors, infusion pumps, defibrillators, BP monitors, pulse oximeters.",
    color: "bg-sky-50 text-sky-600 border-sky-100",
    iconBg: "bg-sky-600",
  },
  {
    icon: Syringe,
    title: "Surgical Instruments",
    description: "OT instruments, scalpels, forceps, retractors, scissors, needle holders, suture sets.",
    color: "bg-cyan-50 text-cyan-700 border-cyan-100",
    iconBg: "bg-cyan-600",
  },
  {
    icon: FlaskConical,
    title: "Laboratory & Diagnostics",
    description: "Lab consumables, test kits, specimen containers, reagents, microscopes, centrifuges.",
    color: "bg-violet-50 text-violet-600 border-violet-100",
    iconBg: "bg-violet-600",
  },
  {
    icon: Wind,
    title: "Respiratory & ICU",
    description: "Ventilators, oxygen concentrators, nebulizers, CPAP/BiPAP machines, suction units.",
    color: "bg-teal-50 text-teal-600 border-teal-100",
    iconBg: "bg-teal-600",
  },
  {
    icon: Zap,
    title: "Electrical & Lighting",
    description: "LED operation theatre lights, emergency lighting, UPS systems, power strips, bulbs, switches.",
    color: "bg-yellow-50 text-yellow-700 border-yellow-100",
    iconBg: "bg-yellow-500",
  },
  {
    icon: Shirt,
    title: "Linen & Textiles",
    description: "Bedsheets, pillow covers, blankets, patient gowns, surgical drapes, towels, curtains.",
    color: "bg-pink-50 text-pink-600 border-pink-100",
    iconBg: "bg-pink-500",
  },
  {
    icon: ShowerHead,
    title: "Sanitation & Hygiene",
    description: "Disinfectants, hand sanitizers, soap dispensers, mops, dustbins, sterilization products.",
    color: "bg-green-50 text-green-600 border-green-100",
    iconBg: "bg-green-600",
  },
  {
    icon: UtensilsCrossed,
    title: "Kitchen & Dietary",
    description: "Dietary trolleys, food warmers, commercial cookware, diet utensils, patient food trays.",
    color: "bg-orange-50 text-orange-600 border-orange-100",
    iconBg: "bg-orange-500",
  },
  {
    icon: Building2,
    title: "Infrastructure & Civil",
    description: "Nursing station furniture, modular partitions, signage, waiting area chairs, lockers.",
    color: "bg-slate-50 text-slate-600 border-slate-200",
    iconBg: "bg-slate-600",
  },
  {
    icon: Eye,
    title: "Ophthalmology & Specialty",
    description: "Slit lamps, tonometers, retinoscopes, and instruments for ENT, orthopaedic & dental departments.",
    color: "bg-indigo-50 text-indigo-600 border-indigo-100",
    iconBg: "bg-indigo-600",
  },
  {
    icon: Package,
    title: "Consumables & Disposables",
    description: "Gloves, syringes, IV cannulas, catheters, bandages, masks, surgical caps, face shields.",
    color: "bg-rose-50 text-rose-600 border-rose-100",
    iconBg: "bg-rose-500",
  },
];

export default function Products() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <section id="products" className="py-24 bg-gradient-to-b from-slate-50 to-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-14">
          <span className="inline-block bg-sky-50 text-sky-600 text-xs font-semibold px-4 py-1.5 rounded-full uppercase tracking-widest mb-4">
            What We Supply
          </span>
          <h2 className="text-4xl font-extrabold text-slate-900 mb-4">
            Everything Your Hospital Needs,{" "}
            <span className="text-sky-600">In One Place</span>
          </h2>
          <p className="text-slate-500 max-w-2xl mx-auto text-lg">
            Browse our comprehensive category catalogue. All pricing is quote-on-request — we tailor every order to your specific requirements.
          </p>
        </div>

        <div ref={ref} className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {categories.map(({ icon: Icon, title, description, color, iconBg }, i) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, y: 24 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.4, delay: i * 0.06 }}
              className={`rounded-2xl border p-6 hover:shadow-lg hover:-translate-y-1 transition-all duration-200 cursor-default ${color}`}
            >
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center mb-4 shadow-sm ${iconBg}`}>
                <Icon size={18} className="text-white" />
              </div>
              <h3 className="font-bold text-slate-800 text-base mb-2">{title}</h3>
              <p className="text-slate-500 text-xs leading-relaxed">{description}</p>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.7 }}
          className="mt-12 text-center"
        >
          <p className="text-slate-500 mb-4 text-sm">Don't see what you need? We source anything a hospital requires.</p>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 bg-sky-600 hover:bg-sky-700 text-white font-semibold px-8 py-3.5 rounded-full transition-all shadow-lg shadow-sky-200"
          >
            Request a Custom Quote
          </a>
        </motion.div>
      </div>
    </section>
  );
}

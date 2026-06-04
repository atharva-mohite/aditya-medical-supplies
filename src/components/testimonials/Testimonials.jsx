import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useState } from "react";
import { Star, ChevronLeft, ChevronRight, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Dr. Ramesh Patil",
    designation: "Chief Medical Officer",
    hospital: "Sunrise Multispecialty Hospital, Pune",
    rating: 5,
    text: "Aditya Medical Supplies has transformed how we manage our procurement. What used to take our admin team a week — coordinating with 15 vendors — now happens through a single call. The pricing is genuinely competitive and delivery has been consistently on time.",
    avatar: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&w=80&h=80&q=80",
  },
  {
    name: "Ms. Priya Deshmukh",
    designation: "Hospital Administrator",
    hospital: "Citycare General Hospital, Pune",
    rating: 5,
    text: "From ICU equipment to bedsheets to disinfectants — they source it all. Our purchase orders are cleaner, our budget tracking is easier, and we have a single point of contact who actually understands our needs. Highly recommended.",
    avatar: "https://images.unsplash.com/photo-1594824476967-48c8b964273f?auto=format&fit=crop&w=80&h=80&q=80",
  },
  {
    name: "Mr. Anil Bhosale",
    designation: "Purchase Manager",
    hospital: "Healthpoint Clinic & Diagnostics, Pune",
    rating: 5,
    text: "The team at Aditya Medical is responsive and professional. When we needed an urgent batch of consumables before a high-footfall week, they arranged delivery within 24 hours. That kind of reliability is rare in this sector.",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=80&h=80&q=80",
  },
  {
    name: "Dr. Sunita Jadhav",
    designation: "Director — Operations",
    hospital: "MedWell Hospitals, Pune",
    rating: 5,
    text: "We initially engaged them just for linen and furniture. Six months later, they are our primary supplier for nearly everything. The quality is consistent, invoicing is transparent, and dealing with one GST-registered vendor has simplified our accounts significantly.",
    avatar: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=80&h=80&q=80",
  },
];

export default function Testimonials() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const [current, setCurrent] = useState(0);

  const prev = () => setCurrent((c) => (c - 1 + testimonials.length) % testimonials.length);
  const next = () => setCurrent((c) => (c + 1) % testimonials.length);

  return (
    <section id="testimonials" className="py-24 bg-gradient-to-br from-sky-50 via-white to-blue-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-14">
          <span className="inline-block bg-sky-100 text-sky-600 text-xs font-semibold px-4 py-1.5 rounded-full uppercase tracking-widest mb-4">
            Testimonials
          </span>
          <h2 className="text-4xl font-extrabold text-slate-900 mb-4">
            What Our{" "}
            <span className="text-sky-600">Hospital Partners Say</span>
          </h2>
          <p className="text-slate-500 max-w-xl mx-auto text-base">
            Real feedback from the administrators and doctors who rely on us every day.
          </p>
        </div>

        <div ref={ref} className="grid lg:grid-cols-2 gap-6">
          {/* Featured large */}
          <motion.div
            key={current}
            initial={{ opacity: 0, x: -20 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="bg-white rounded-3xl p-8 shadow-lg border border-slate-100 flex flex-col justify-between"
          >
            <div>
              <Quote size={36} className="text-sky-200 mb-4" />
              <p className="text-slate-600 text-base leading-relaxed mb-6 italic">
                "{testimonials[current].text}"
              </p>
              <div className="flex gap-0.5 mb-6">
                {Array.from({ length: testimonials[current].rating }).map((_, i) => (
                  <Star key={i} size={16} className="text-amber-400 fill-amber-400" />
                ))}
              </div>
            </div>
            <div className="flex items-center gap-4">
              <img
                src={testimonials[current].avatar}
                alt={testimonials[current].name}
                className="w-12 h-12 rounded-full object-cover border-2 border-sky-100"
              />
              <div>
                <p className="font-bold text-slate-800 text-sm">{testimonials[current].name}</p>
                <p className="text-slate-500 text-xs">{testimonials[current].designation}</p>
                <p className="text-sky-600 text-xs font-medium">{testimonials[current].hospital}</p>
              </div>
            </div>
          </motion.div>

          {/* Right column — grid of others + navigation */}
          <div className="flex flex-col gap-4">
            {testimonials
              .filter((_, i) => i !== current)
              .slice(0, 2)
              .map((t, i) => (
                <motion.div
                  key={t.name}
                  initial={{ opacity: 0, x: 20 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.1 + i * 0.1 }}
                  className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100 flex-1"
                >
                  <div className="flex gap-0.5 mb-3">
                    {Array.from({ length: t.rating }).map((_, j) => (
                      <Star key={j} size={13} className="text-amber-400 fill-amber-400" />
                    ))}
                  </div>
                  <p className="text-slate-500 text-sm leading-relaxed mb-4 italic line-clamp-3">
                    "{t.text}"
                  </p>
                  <div className="flex items-center gap-3">
                    <img src={t.avatar} alt={t.name} className="w-9 h-9 rounded-full object-cover" />
                    <div>
                      <p className="font-semibold text-slate-800 text-xs">{t.name}</p>
                      <p className="text-slate-400 text-xs">{t.hospital}</p>
                    </div>
                  </div>
                </motion.div>
              ))}

            {/* Navigation */}
            <div className="flex items-center gap-3 justify-end">
              <button
                onClick={prev}
                className="w-10 h-10 rounded-full border border-slate-200 hover:border-sky-400 flex items-center justify-center text-slate-500 hover:text-sky-600 transition-colors"
              >
                <ChevronLeft size={18} />
              </button>
              <div className="flex gap-2">
                {testimonials.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setCurrent(i)}
                    className={`w-2 h-2 rounded-full transition-all ${i === current ? "bg-sky-500 w-6" : "bg-slate-300"}`}
                  />
                ))}
              </div>
              <button
                onClick={next}
                className="w-10 h-10 rounded-full border border-slate-200 hover:border-sky-400 flex items-center justify-center text-slate-500 hover:text-sky-600 transition-colors"
              >
                <ChevronRight size={18} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

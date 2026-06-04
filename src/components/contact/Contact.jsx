import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useState } from "react";
import { useForm } from "react-hook-form";
import {
  Phone, Mail, MapPin, Clock, Send, CheckCircle2, MessageSquare,
} from "lucide-react";

const contactInfo = [
  {
    icon: Phone,
    label: "Phone / WhatsApp",
    value: "+91 98765 43210",
    href: "tel:+919876543210",
  },
  {
    icon: Mail,
    label: "Email",
    value: "info@adityamedicalsupplies.com",
    href: "mailto:info@adityamedicalsupplies.com",
  },
  {
    icon: MapPin,
    label: "Office",
    value: "Loni, Ahmednagar District, Maharashtra – 413736",
    href: "https://maps.google.com",
  },
  {
    icon: Clock,
    label: "Working Hours",
    value: "Mon – Sat: 9:00 AM – 7:00 PM",
  },
];

const hospitalTypes = [
  "Government Hospital",
  "Private Hospital",
  "Nursing Home",
  "Diagnostic Centre",
  "Clinic",
  "Other",
];

export default function Contact() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const [submitted, setSubmitted] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm();

  const onSubmit = async (data) => {
    // EmailJS integration placeholder — swap in your service/template IDs
    await new Promise((r) => setTimeout(r, 800));
    console.log("Form data:", data);
    setSubmitted(true);
    reset();
    setTimeout(() => setSubmitted(false), 6000);
  };

  return (
    <section id="contact" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-14">
          <span className="inline-block bg-sky-50 text-sky-600 text-xs font-semibold px-4 py-1.5 rounded-full uppercase tracking-widest mb-4">
            Get in Touch
          </span>
          <h2 className="text-4xl font-extrabold text-slate-900 mb-4">
            Ready to Simplify Your{" "}
            <span className="text-sky-600">Procurement?</span>
          </h2>
          <p className="text-slate-500 max-w-xl mx-auto text-base">
            Fill in your details and our team will get back to you within 24 hours with a tailored quote.
          </p>
        </div>

        <div ref={ref} className="grid lg:grid-cols-5 gap-10">
          {/* Contact info */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="lg:col-span-2 space-y-5"
          >
            <div className="bg-gradient-to-br from-sky-600 to-blue-700 rounded-2xl p-7 text-white">
              <h3 className="font-bold text-xl mb-2">Let's talk</h3>
              <p className="text-sky-100 text-sm leading-relaxed mb-6">
                Whether you need a one-time order or want to establish an ongoing supply partnership, we're here to help.
              </p>
              <div className="space-y-4">
                {contactInfo.map(({ icon: Icon, label, value, href }) => (
                  <div key={label} className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-lg bg-white/20 flex items-center justify-center shrink-0 mt-0.5">
                      <Icon size={15} className="text-white" />
                    </div>
                    <div>
                      <p className="text-sky-200 text-xs font-medium mb-0.5">{label}</p>
                      {href ? (
                        <a href={href} className="text-white text-sm hover:text-sky-200 transition-colors">
                          {value}
                        </a>
                      ) : (
                        <p className="text-white text-sm">{value}</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Map placeholder */}
            <div className="rounded-2xl overflow-hidden border border-slate-100 shadow-sm h-44 bg-slate-100 relative">
              <iframe
                title="Office Location"
                src="https://maps.google.com/maps?q=Loni,Maharashtra&z=13&output=embed"
                className="w-full h-full border-0"
                loading="lazy"
              />
            </div>
          </motion.div>

          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="lg:col-span-3"
          >
            {submitted ? (
              <div className="h-full flex flex-col items-center justify-center text-center py-16 bg-green-50 rounded-2xl border border-green-100">
                <CheckCircle2 size={52} className="text-green-500 mb-4" />
                <h3 className="font-bold text-slate-800 text-xl mb-2">Inquiry Received!</h3>
                <p className="text-slate-500 text-sm max-w-xs">
                  Thank you for reaching out. Our team will contact you within 24 hours with a tailored quote.
                </p>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit(onSubmit)}
                className="bg-slate-50 rounded-2xl p-8 border border-slate-100 space-y-5"
              >
                <div className="grid sm:grid-cols-2 gap-5">
                  <Field label="Full Name *" error={errors.name?.message}>
                    <input
                      {...register("name", { required: "Name is required" })}
                      placeholder="Dr. / Mr. / Ms. Your Name"
                      className={inputCls(errors.name)}
                    />
                  </Field>
                  <Field label="Designation" error={errors.designation?.message}>
                    <input
                      {...register("designation")}
                      placeholder="e.g. Purchase Manager"
                      className={inputCls()}
                    />
                  </Field>
                </div>

                <Field label="Hospital / Clinic Name *" error={errors.hospital?.message}>
                  <input
                    {...register("hospital", { required: "Hospital name is required" })}
                    placeholder="Name of your facility"
                    className={inputCls(errors.hospital)}
                  />
                </Field>

                <div className="grid sm:grid-cols-2 gap-5">
                  <Field label="Type of Facility" error={errors.facilityType?.message}>
                    <select {...register("facilityType")} className={inputCls()}>
                      <option value="">Select type…</option>
                      {hospitalTypes.map((t) => <option key={t}>{t}</option>)}
                    </select>
                  </Field>
                  <Field label="City" error={errors.city?.message}>
                    <input
                      {...register("city")}
                      placeholder="e.g. Pune"
                      className={inputCls()}
                    />
                  </Field>
                </div>

                <div className="grid sm:grid-cols-2 gap-5">
                  <Field label="Phone / WhatsApp *" error={errors.phone?.message}>
                    <input
                      {...register("phone", {
                        required: "Phone number is required",
                        pattern: { value: /^[6-9]\d{9}$/, message: "Enter a valid 10-digit mobile number" },
                      })}
                      placeholder="+91 XXXXX XXXXX"
                      className={inputCls(errors.phone)}
                    />
                  </Field>
                  <Field label="Email Address" error={errors.email?.message}>
                    <input
                      {...register("email", {
                        pattern: { value: /^\S+@\S+\.\S+$/, message: "Enter a valid email" },
                      })}
                      placeholder="you@hospital.com"
                      className={inputCls(errors.email)}
                    />
                  </Field>
                </div>

                <Field label="Product Categories Needed" error={errors.categories?.message}>
                  <input
                    {...register("categories")}
                    placeholder="e.g. Beds, Surgical Instruments, Linen…"
                    className={inputCls()}
                  />
                </Field>

                <Field label="Estimated Monthly Budget (₹)" error={errors.budget?.message}>
                  <select {...register("budget")} className={inputCls()}>
                    <option value="">Prefer not to say</option>
                    <option>Below ₹1 Lakh</option>
                    <option>₹1 – 5 Lakh</option>
                    <option>₹5 – 20 Lakh</option>
                    <option>₹20 Lakh+</option>
                  </select>
                </Field>

                <Field label="Message / Requirements" error={errors.message?.message}>
                  <textarea
                    {...register("message")}
                    rows={4}
                    placeholder="Describe your specific requirements, urgency, or any questions…"
                    className={`${inputCls()} resize-none`}
                  />
                </Field>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full flex items-center justify-center gap-2 bg-sky-600 hover:bg-sky-700 disabled:bg-sky-400 text-white font-semibold py-3.5 rounded-xl transition-all shadow-lg shadow-sky-200"
                >
                  {isSubmitting ? (
                    <span className="animate-pulse">Sending…</span>
                  ) : (
                    <>
                      <Send size={17} />
                      Send Inquiry
                    </>
                  )}
                </button>

                <p className="text-center text-slate-400 text-xs flex items-center justify-center gap-1.5">
                  <MessageSquare size={12} />
                  Prefer WhatsApp?{" "}
                  <a
                    href="https://wa.me/919876543210"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-green-600 font-medium hover:underline"
                  >
                    Chat with us directly
                  </a>
                </p>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function Field({ label, error, children }) {
  return (
    <div>
      <label className="block text-slate-700 text-sm font-medium mb-1.5">{label}</label>
      {children}
      {error && <p className="mt-1 text-red-500 text-xs">{error}</p>}
    </div>
  );
}

function inputCls(error) {
  return `w-full px-4 py-2.5 rounded-xl border text-slate-800 text-sm bg-white outline-none transition-colors placeholder:text-slate-400 focus:ring-2 focus:ring-sky-400 focus:border-sky-400 ${
    error ? "border-red-300" : "border-slate-200"
  }`;
}

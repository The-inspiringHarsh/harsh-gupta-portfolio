import React, { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Github, Linkedin, MapPin, Copy, CheckCheck, Send, Loader2, ChevronDown } from "lucide-react";
import { PERSONAL } from "@/data/portfolioData";
import { Drawer, DrawerContent, DrawerHeader, DrawerTitle, DrawerDescription, DrawerTrigger } from "@/components/ui/drawer";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (i = 0) => ({ opacity: 1, y: 0, transition: { delay: i * 0.1, duration: 0.5 } })
};

const OPPORTUNITY_TYPES = [
  "Internship Opportunity",
  "Full-Time Opportunity",
  "Part-Time Opportunity",
  "Contract Opportunity",
  "Research Opportunity",
  "Freelance Project",
  "Collaboration",
  "Teaching or Mentoring",
  "General Enquiry",
];

const initialForm = { full_name: "", email: "", organization: "", opportunity_type: "", message: "", _honey: "" };
const contactEndpoint = `https://formsubmit.co/ajax/${PERSONAL.email}`;

function validateEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export default function Contact({ theme }) {
  const isDark = theme === "dark";
  const [copied, setCopied] = useState(false);
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [opportunityOpen, setOpportunityOpen] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PERSONAL.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch { /* noop */ }
  };

  const validate = () => {
    const e = {};
    if (!form.full_name.trim()) e.full_name = "Name is required.";
    if (!form.email.trim()) e.email = "Email is required.";
    else if (!validateEmail(form.email)) e.email = "Please enter a valid email address.";
    if (!form.message.trim()) e.message = "Message is required.";
    return e;
  };

  const handleChange = (field, value) => {
    setForm(prev => ({ ...prev, [field]: value }));
    if (errors[field]) setErrors(prev => ({ ...prev, [field]: undefined }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) { setErrors(errs); return; }

    // Silently accept bot-filled submissions so the honeypot is not revealed.
    if (form._honey) {
      setSubmitted(true);
      setForm(initialForm);
      return;
    }

    setSubmitting(true);
    setErrors(prev => ({ ...prev, submit: undefined }));
    try {
      const messageRecord = {
        full_name: form.full_name.trim(),
        email: form.email.trim(),
        organization: form.organization.trim() || null,
        opportunity_type: form.opportunity_type || "General Enquiry",
        message: form.message.trim(),
      };

      const emailDelivery = fetch(contactEndpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          name: form.full_name.trim(),
          _replyto: form.email.trim(),
          email: form.email.trim(),
          organization: form.organization.trim() || "Not provided",
          opportunity_type: form.opportunity_type || "General Enquiry",
          message: form.message.trim(),
          submitted_at: new Date().toISOString(),
          source_page: window.location.href,
          _subject: "New message from your portfolio",
          _template: "table",
          _captcha: "false",
          _honey: form._honey,
        }),
      }).then(async response => {
        const result = await response.json().catch(() => null);
        const rejected = result?.success === false || result?.success === "false";
        if (!response.ok || rejected) throw new Error("Email delivery failed");
      });

      const databaseDelivery = import("@/lib/supabase").then(async ({ isSupabaseConfigured, supabase }) => {
        if (!isSupabaseConfigured) throw new Error("Message database is not configured");
        const { error } = await supabase.from("contact_submissions").insert(messageRecord);
        if (error) throw error;
      });

      const results = await Promise.allSettled([emailDelivery, databaseDelivery]);
      if (!results.some(result => result.status === "fulfilled")) {
        throw new Error("Contact form delivery failed");
      }

      setSubmitted(true);
      setForm(initialForm);
    } catch {
      setErrors({ submit: "Your message could not be delivered. Please email me directly." });
    } finally {
      setSubmitting(false);
    }
  };

  const inputClass = `w-full px-4 py-3 rounded-xl text-sm border transition-all focus:outline-none focus:ring-2 focus:ring-blue-500 ${
    isDark
      ? "bg-[#0D1117] border-white/10 text-white placeholder-slate-600"
      : "bg-slate-50 border-slate-200 text-slate-900 placeholder-slate-400"
  }`;

  const labelClass = `block text-xs font-semibold uppercase tracking-widest mb-1.5 ${isDark ? "text-slate-400" : "text-slate-600"}`;
  const errorClass = "text-xs text-red-400 mt-1";

  return (
    <section id="contact" className={`py-24 ${isDark ? "bg-[#000319]" : "bg-slate-50"}`} aria-labelledby="contact-heading">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} className="mb-12">
          <p className={`text-sm font-mono font-medium uppercase tracking-widest mb-3 ${isDark ? "text-blue-400" : "text-blue-600"}`}>Contact</p>
          <h2 id="contact-heading" className={`text-3xl sm:text-4xl font-bold mb-4 ${isDark ? "text-white" : "text-slate-900"}`}>
            Let's Build Something <span className="gradient-text">Meaningful</span>
          </h2>
          <p className={`text-base max-w-xl ${isDark ? "text-[#94A3B8]" : "text-slate-600"}`}>
            I'm open to all opportunities, including internships, full-time roles, research, freelance work, technical collaborations and mentoring.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Left — contact info */}
          <motion.div variants={fadeUp} initial="hidden" whileInView="visible" custom={1} viewport={{ once: true }} className="space-y-5">
            {/* Email */}
            <div className={`rounded-2xl p-6 ${isDark ? "bg-[#10132A] border border-white/[0.06]" : "bg-white border border-slate-200 shadow-sm"}`}>
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${isDark ? "bg-blue-500/10" : "bg-blue-50"}`}>
                    <Mail size={18} className="text-blue-400" />
                  </div>
                  <div>
                    <p className={`text-xs font-mono uppercase tracking-widest ${isDark ? "text-slate-500" : "text-slate-400"}`}>Email</p>
                    <a href={`mailto:${PERSONAL.email}`} className={`text-sm font-medium hover:underline ${isDark ? "text-white" : "text-slate-900"}`}>{PERSONAL.email}</a>
                  </div>
                </div>
                <button
                  onClick={copyEmail}
                  className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium transition-all ${copied ? "bg-green-500/10 text-green-400" : isDark ? "bg-white/5 text-slate-400 hover:bg-white/10" : "bg-slate-100 text-slate-600 hover:bg-slate-200"}`}
                  aria-live="polite"
                >
                  {copied ? <CheckCheck size={13} /> : <Copy size={13} />}
                  {copied ? "Copied!" : "Copy"}
                </button>
              </div>
            </div>

            {/* GitHub */}
            <a href={PERSONAL.github} target="_blank" rel="noopener noreferrer"
              className={`flex items-center gap-3 rounded-2xl p-5 transition-all hover:-translate-y-0.5 ${isDark ? "bg-[#10132A] border border-white/[0.06] hover:border-white/10" : "bg-white border border-slate-200 shadow-sm hover:shadow-md"}`}>
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${isDark ? "bg-white/5" : "bg-slate-100"}`}>
                <Github size={18} className={isDark ? "text-slate-300" : "text-slate-700"} />
              </div>
              <div>
                <p className={`text-xs font-mono uppercase tracking-widest ${isDark ? "text-slate-500" : "text-slate-400"}`}>GitHub</p>
                <p className={`text-sm font-medium ${isDark ? "text-white" : "text-slate-900"}`}>The-inspiringHarsh</p>
              </div>
            </a>

            {/* LinkedIn */}
            <a href={PERSONAL.linkedin} target="_blank" rel="noopener noreferrer"
              className={`flex items-center gap-3 rounded-2xl p-5 transition-all hover:-translate-y-0.5 ${isDark ? "bg-[#10132A] border border-white/[0.06] hover:border-blue-500/15" : "bg-white border border-slate-200 shadow-sm hover:shadow-md"}`}>
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${isDark ? "bg-blue-500/10" : "bg-blue-50"}`}>
                <Linkedin size={18} className="text-blue-400" />
              </div>
              <div>
                <p className={`text-xs font-mono uppercase tracking-widest ${isDark ? "text-slate-500" : "text-slate-400"}`}>LinkedIn</p>
                <p className={`text-sm font-medium ${isDark ? "text-white" : "text-slate-900"}`}>harsh-gupta-837390272</p>
              </div>
            </a>

            {/* Location + availability */}
            <div className={`rounded-2xl p-5 ${isDark ? "bg-[#10132A] border border-white/[0.06]" : "bg-white border border-slate-200 shadow-sm"}`}>
              <div className="flex items-center gap-3 mb-3">
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${isDark ? "bg-green-500/10" : "bg-green-50"}`}>
                  <MapPin size={18} className="text-green-400" />
                </div>
                <div>
                  <p className={`text-xs font-mono uppercase tracking-widest ${isDark ? "text-slate-500" : "text-slate-400"}`}>Location</p>
                  <p className={`text-sm font-medium ${isDark ? "text-white" : "text-slate-900"}`}>Chennai, Tamil Nadu, India</p>
                </div>
              </div>
              <div className={`flex items-center gap-2 text-xs px-3 py-1.5 rounded-full w-fit ${isDark ? "bg-green-500/10 text-green-400 border border-green-500/20" : "bg-green-50 text-green-700 border border-green-200"}`}>
                <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" aria-hidden="true" />
                {PERSONAL.availability}
              </div>
            </div>
          </motion.div>

          {/* Right — form */}
          <motion.div variants={fadeUp} initial="hidden" whileInView="visible" custom={2} viewport={{ once: true }}>
            <div className={`rounded-2xl p-7 ${isDark ? "bg-[#10132A] border border-white/[0.06]" : "bg-white border border-slate-200 shadow-sm"}`}>
              {submitted ? (
                <div className="text-center py-12">
                  <div className="w-16 h-16 rounded-full bg-green-500/10 flex items-center justify-center mx-auto mb-4">
                    <CheckCheck size={28} className="text-green-400" />
                  </div>
                  <h3 className={`text-xl font-bold mb-2 ${isDark ? "text-white" : "text-slate-900"}`}>Message sent!</h3>
                  <p className={`text-sm ${isDark ? "text-slate-400" : "text-slate-600"}`}>Thank you for reaching out. Your message has been delivered to my inbox, and I'll respond as soon as possible.</p>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="mt-6 text-sm text-blue-400 hover:text-blue-300"
                  >
                    Send another message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate aria-label="Contact form">
                  <input
                    type="text"
                    name="_honey"
                    value={form._honey}
                    onChange={e => handleChange("_honey", e.target.value)}
                    className="hidden"
                    tabIndex={-1}
                    autoComplete="off"
                    aria-hidden="true"
                  />
                  <div className="space-y-5">
                    <div>
                      <label htmlFor="full_name" className={labelClass}>Full Name *</label>
                      <input
                        id="full_name" name="name" type="text" autoComplete="name" placeholder="Your full name" className={inputClass}
                        value={form.full_name} onChange={e => handleChange("full_name", e.target.value)}
                        aria-required="true" aria-describedby={errors.full_name ? "full_name_err" : undefined}
                      />
                      {errors.full_name && <p id="full_name_err" className={errorClass} role="alert">{errors.full_name}</p>}
                    </div>
                    <div>
                      <label htmlFor="email" className={labelClass}>Email *</label>
                      <input
                        id="email" name="email" type="email" autoComplete="email" placeholder="your@email.com" className={inputClass}
                        value={form.email} onChange={e => handleChange("email", e.target.value)}
                        aria-required="true" aria-describedby={errors.email ? "email_err" : undefined}
                      />
                      {errors.email && <p id="email_err" className={errorClass} role="alert">{errors.email}</p>}
                    </div>
                    <div>
                      <label htmlFor="organization" className={labelClass}>Organization <span className={`normal-case font-normal ${isDark ? "text-slate-600" : "text-slate-400"}`}>(optional)</span></label>
                      <input
                        id="organization" name="organization" type="text" autoComplete="organization" placeholder="Company, university, or team" className={inputClass}
                        value={form.organization} onChange={e => handleChange("organization", e.target.value)}
                      />
                    </div>
                    <div>
                      <label htmlFor="opportunity_type-trigger" className={labelClass}>Opportunity Type</label>
                      <Drawer open={opportunityOpen} onOpenChange={setOpportunityOpen}>
                        <DrawerTrigger asChild>
                          <button
                            type="button"
                            id="opportunity_type-trigger"
                            className={`${inputClass} text-left flex items-center justify-between`}
                            aria-haspopup="dialog"
                            aria-expanded={opportunityOpen}
                          >
                            <span className={!form.opportunity_type ? (isDark ? "text-slate-500" : "text-slate-400") : ""}>
                              {form.opportunity_type || "Select an opportunity type"}
                            </span>
                            <ChevronDown size={16} className={`flex-shrink-0 ml-2 transition-transform ${opportunityOpen ? "rotate-180" : ""} ${isDark ? "text-slate-500" : "text-slate-400"}`} />
                          </button>
                        </DrawerTrigger>
                        <DrawerContent className={`${isDark ? "bg-[#0D1117] border-white/10 text-white" : "bg-white border-slate-200 text-slate-900"} safe-bottom`}>
                          <DrawerHeader className="text-center pb-2">
                            <DrawerTitle className={isDark ? "text-white" : "text-slate-900"}>Opportunity Type</DrawerTitle>
                            <DrawerDescription className={isDark ? "text-slate-400" : "text-slate-500"}>
                              Choose what this opportunity is for.
                            </DrawerDescription>
                          </DrawerHeader>
                          <div className="px-4 pb-6 max-h-[55vh] overflow-y-auto space-y-1">
                            <button
                              type="button"
                              onClick={() => { handleChange("opportunity_type", ""); setOpportunityOpen(false); }}
                              className={`w-full text-left px-4 py-3 rounded-xl text-sm transition-colors ${
                                !form.opportunity_type
                                  ? "bg-blue-500/10 text-blue-400 font-medium"
                                  : isDark ? "hover:bg-white/5 text-slate-300" : "hover:bg-slate-100 text-slate-700"
                              }`}
                            >
                              Any / Unspecified
                            </button>
                            {OPPORTUNITY_TYPES.map(t => (
                              <button
                                key={t}
                                type="button"
                                onClick={() => { handleChange("opportunity_type", t); setOpportunityOpen(false); }}
                                className={`w-full text-left px-4 py-3 rounded-xl text-sm transition-colors ${
                                  form.opportunity_type === t
                                    ? "bg-blue-500/10 text-blue-400 font-medium"
                                    : isDark ? "hover:bg-white/5 text-slate-300" : "hover:bg-slate-100 text-slate-700"
                                }`}
                              >
                                {t}
                              </button>
                            ))}
                          </div>
                        </DrawerContent>
                      </Drawer>
                    </div>
                    <div>
                      <label htmlFor="message" className={labelClass}>Message *</label>
                      <textarea
                        id="message" name="message" rows={4} placeholder="Tell me about the opportunity or project..." className={inputClass}
                        value={form.message} onChange={e => handleChange("message", e.target.value)}
                        aria-required="true" aria-describedby={errors.message ? "message_err" : undefined}
                      />
                      {errors.message && <p id="message_err" className={errorClass} role="alert">{errors.message}</p>}
                    </div>
                    {errors.submit && (
                      <p className={errorClass} role="alert">{errors.submit} <a href={`mailto:${PERSONAL.email}`} className="underline">Email directly</a></p>
                    )}
                    <button
                      type="submit"
                      disabled={submitting}
                      className="w-full flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-blue-600 hover:bg-blue-500 disabled:opacity-60 disabled:cursor-not-allowed text-white font-semibold text-sm transition-all"
                    >
                      {submitting ? <Loader2 size={16} className="animate-spin" /> : <Send size={16} />}
                      {submitting ? "Sending..." : "Send Message"}
                    </button>
                    <p className={`text-xs text-center ${isDark ? "text-slate-600" : "text-slate-400"}`}>
                      Or email directly: <a href={`mailto:${PERSONAL.email}`} className="text-blue-400 hover:underline">{PERSONAL.email}</a>
                    </p>
                  </div>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

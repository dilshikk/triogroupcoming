import { useState } from "react";
import { motion } from "motion/react";
import { X } from "lucide-react";
import { toast } from "sonner";

type Props = { onClose: () => void };

export default function ContactModal({ onClose }: Props) {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [submitted, setSubmitted] = useState(false);
  const handleSubmit = (e: React.FormEvent) => { e.preventDefault(); if (!form.name || !form.email || !form.message) return; setSubmitted(true); toast.success("Message sent. We'll respond shortly."); };
  return (
    <motion.div className="fixed inset-0 z-50 flex items-center justify-center p-6" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
      <motion.div className="absolute inset-0 bg-[oklch(0_0_0_/_0.75)] backdrop-blur-sm" onClick={onClose} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} />
      <motion.div className="relative bg-[oklch(0.09_0.005_240)] border border-[oklch(1_0_0_/_0.08)] p-10 max-w-lg w-full" initial={{ opacity: 0, scale: 0.95, y: 20 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.95, y: 10 }} transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] as const }}>
        <div className="absolute top-0 left-0 right-0 h-px" style={{ background: "linear-gradient(90deg, transparent, oklch(0.82 0.06 85 / 0.6), transparent)" }} />
        <button onClick={onClose} className="absolute top-5 right-5 text-[oklch(0.4_0.005_240)] hover:text-white transition-colors cursor-pointer"><X size={16} /></button>
        {!submitted ? (
          <>
            <p className="text-[9px] tracking-[0.4em] uppercase text-[oklch(0.82_0.06_85)] font-sans mb-4">Get in Touch</p>
            <h3 className="text-2xl font-serif font-light text-white mb-3">Contact Us</h3>
            <p className="text-xs text-[oklch(0.45_0.01_240)] font-sans leading-relaxed mb-8">Reach out for inquiries, partnerships, or early collaboration opportunities.</p>
            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              <div className="grid grid-cols-2 gap-4">
                <input type="text" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Your Name" required className="bg-[oklch(0.06_0.005_240)] border border-[oklch(1_0_0_/_0.1)] px-5 py-3 text-sm text-white placeholder:text-[oklch(0.35_0.005_240)] font-sans focus:outline-none focus:border-[oklch(0.82_0.06_85_/_0.4)] transition-colors" />
                <input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="your@email.com" required className="bg-[oklch(0.06_0.005_240)] border border-[oklch(1_0_0_/_0.1)] px-5 py-3 text-sm text-white placeholder:text-[oklch(0.35_0.005_240)] font-sans focus:outline-none focus:border-[oklch(0.82_0.06_85_/_0.4)] transition-colors" />
              </div>
              <textarea value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} placeholder="Your message..." required rows={4} className="bg-[oklch(0.06_0.005_240)] border border-[oklch(1_0_0_/_0.1)] px-5 py-3 text-sm text-white placeholder:text-[oklch(0.35_0.005_240)] font-sans focus:outline-none focus:border-[oklch(0.82_0.06_85_/_0.4)] transition-colors resize-none" />
              <button type="submit" className="bg-[oklch(0.82_0.06_85)] text-[oklch(0.1_0_0)] px-8 py-3 text-[10px] tracking-[0.3em] uppercase font-sans font-medium hover:bg-[oklch(0.88_0.08_85)] transition-colors cursor-pointer">Send Message</button>
            </form>
          </>
        ) : (
          <div className="text-center py-6">
            <div className="w-12 h-12 rounded-full border border-[oklch(0.82_0.06_85_/_0.4)] flex items-center justify-center mx-auto mb-5"><div className="w-2 h-2 rounded-full bg-[oklch(0.82_0.06_85)]" /></div>
            <h3 className="text-2xl font-serif font-light text-white mb-2">Message Received</h3>
            <p className="text-xs text-[oklch(0.45_0.01_240)] font-sans">Our team will respond within 24 hours.</p>
          </div>
        )}
      </motion.div>
    </motion.div>
  );
}

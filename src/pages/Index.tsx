import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring, useTransform, AnimatePresence } from "motion/react";
import ParticleField from "./_components/ParticleField.tsx";
import FloatingImages from "./_components/FloatingImages.tsx";
import NotifyModal from "./_components/NotifyModal.tsx";
import ContactModal from "./_components/ContactModal.tsx";

export default function Index() {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const [notifyOpen, setNotifyOpen] = useState(false);
  const [contactOpen, setContactOpen] = useState(false);

  const springX = useSpring(mouseX, { stiffness: 40, damping: 20 });
  const springY = useSpring(mouseY, { stiffness: 40, damping: 20 });

  const logoRotateX = useTransform(springY, [-300, 300], [8, -8]);
  const logoRotateY = useTransform(springX, [-300, 300], [-8, 8]);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      mouseX.set(e.clientX - window.innerWidth / 2);
      mouseY.set(e.clientY - window.innerHeight / 2);
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [mouseX, mouseY]);

  return (
    <div className="relative w-screen h-screen overflow-hidden bg-[oklch(0.06_0.005_240)]">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0 bg-gradient-to-br from-[oklch(0.08_0.01_250)] via-[oklch(0.05_0.005_240)] to-[oklch(0.07_0.015_220)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_30%,oklch(0.03_0_0)_100%)]" />
        <motion.div
          className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[900px] h-[500px] rounded-full opacity-[0.07]"
          style={{
            background: "radial-gradient(ellipse, oklch(0.82 0.12 85) 0%, transparent 70%)",
            x: useTransform(springX, [-300, 300], [-50, 50]),
            y: useTransform(springY, [-300, 300], [-25, 25]),
          }}
        />
        <div className="absolute -bottom-32 -left-32 w-[600px] h-[600px] rounded-full opacity-[0.05]" style={{ background: "radial-gradient(ellipse, oklch(0.35 0.12 250) 0%, transparent 70%)" }} />
        <div className="absolute -bottom-32 -right-32 w-[500px] h-[500px] rounded-full opacity-[0.04]" style={{ background: "radial-gradient(ellipse, oklch(0.7 0 0) 0%, transparent 70%)" }} />
        <div className="absolute inset-0 opacity-[0.025]" style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`, backgroundRepeat: "repeat", backgroundSize: "128px" }} />
      </div>
      <ParticleField mouseX={springX} mouseY={springY} />
      <FloatingImages mouseX={springX} mouseY={springY} />
      <motion.div className="absolute top-0 left-0 right-0 h-px z-50 pointer-events-none" style={{ background: "linear-gradient(90deg, transparent 0%, oklch(0.82 0.06 85 / 0.5) 50%, transparent 100%)" }} initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: 2, ease: "easeOut", delay: 0.5 }} />
      <motion.div className="absolute bottom-0 left-0 right-0 h-px z-50 pointer-events-none" style={{ background: "linear-gradient(90deg, transparent 0%, oklch(0.5 0.04 250 / 0.3) 50%, transparent 100%)" }} initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: 2, ease: "easeOut", delay: 0.7 }} />
      <motion.header className="absolute top-0 left-0 right-0 z-40 flex items-center justify-between px-8 md:px-14 py-6" initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, delay: 0.8, ease: "easeOut" }}>
        <div className="flex items-center gap-3">
          <div className="w-6 h-px bg-[oklch(0.82_0.06_85)]" />
          <span className="text-[10px] tracking-[0.3em] text-[oklch(0.5_0.01_240)] uppercase font-sans">Est. 2024</span>
        </div>
        <div className="hidden md:flex items-center gap-6">
          <span className="text-[9px] tracking-[0.28em] text-[oklch(0.4_0.01_240)] uppercase font-sans">Global Enterprise</span>
          <div className="w-px h-3 bg-[oklch(0.25_0.005_240)]" />
          <span className="text-[9px] tracking-[0.28em] text-[oklch(0.4_0.01_240)] uppercase font-sans">Launching Soon</span>
        </div>
      </motion.header>
      <div className="absolute inset-0 flex flex-col items-center justify-center z-10 px-6 text-center">
        <motion.div className="relative mb-8 md:mb-10" initial={{ opacity: 0, scale: 0.8, y: 30 }} animate={{ opacity: 1, scale: 1, y: 0 }} transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] as const, delay: 0.2 }}>
          <motion.div className="absolute inset-0 -m-20 rounded-full blur-3xl pointer-events-none" style={{ background: "radial-gradient(ellipse, oklch(0.82 0.12 85 / 0.18) 0%, transparent 70%)" }} animate={{ scale: [1, 1.12, 1], opacity: [0.8, 1, 0.8] }} transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }} />
          <motion.div style={{ rotateX: logoRotateX, rotateY: logoRotateY, transformStyle: "preserve-3d", perspective: 1000 }}>
            <motion.div animate={{ y: [0, -12, 0], rotate: [0, 0.6, 0, -0.6, 0] }} transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}>
              <img src="https://hercules-cdn.com/file_er3rXF4ewu6x0zZbkBNV5yl1" alt="TRIO GROUPS" className="w-[180px] h-[180px] md:w-[240px] md:h-[240px] object-contain select-none" style={{ filter: "drop-shadow(0 24px 60px oklch(0.82 0.12 85 / 0.35)) drop-shadow(0 6px 24px oklch(0 0 0 / 0.7))" }} draggable={false} />
            </motion.div>
          </motion.div>
        </motion.div>
        <div className="overflow-hidden mb-3">
          <motion.h1 className="text-[2.8rem] md:text-[4.5rem] lg:text-[5.5rem] font-serif font-light tracking-[0.14em] text-white leading-none" initial={{ y: "110%" }} animate={{ y: 0 }} transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] as const, delay: 0.7 }}>TRIO GROUPS</motion.h1>
        </div>
        <motion.div className="flex items-center gap-4 mb-7" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1, delay: 1.1 }}>
          <div className="w-10 h-px bg-[oklch(0.82_0.06_85_/_0.45)]" />
          <p className="text-[9px] md:text-[10px] tracking-[0.38em] text-[oklch(0.6_0.04_85)] uppercase font-sans font-light">Global Logistics&nbsp;&nbsp;•&nbsp;&nbsp;Accounting&nbsp;&nbsp;•&nbsp;&nbsp;Consulting</p>
          <div className="w-10 h-px bg-[oklch(0.82_0.06_85_/_0.45)]" />
        </motion.div>
        <div className="overflow-hidden mb-4">
          <motion.h2 className="text-[1.4rem] md:text-[2rem] lg:text-[2.6rem] font-serif font-light text-white leading-snug tracking-wide text-balance" initial={{ y: "100%", opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] as const, delay: 0.95 }}>Building the Future of <span className="italic text-[oklch(0.85_0.07_85)]">Business Solutions</span></motion.h2>
        </div>
        <motion.p className="text-sm text-[oklch(0.45_0.01_240)] font-sans font-light leading-relaxed max-w-md mb-10 tracking-wide" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, delay: 1.2, ease: "easeOut" }}>Our new digital experience is under construction.<br />We are preparing something exceptional.</motion.p>
        <motion.div className="flex flex-col sm:flex-row items-center gap-4" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, delay: 1.4, ease: "easeOut" }}>
          <motion.button onClick={() => setNotifyOpen(true)} className="relative group px-11 py-3.5 text-[10px] tracking-[0.32em] uppercase font-sans font-medium cursor-pointer overflow-hidden" whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
            <div className="absolute inset-0 bg-[oklch(0.82_0.06_85)] transition-all duration-300 group-hover:bg-[oklch(0.87_0.09_85)]" />
            <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300" style={{ background: "linear-gradient(135deg, oklch(0.92 0.08 85) 0%, oklch(0.82 0.06 85) 60%, oklch(0.74 0.05 85) 100%)" }} />
            <span className="relative text-[oklch(0.1_0_0)] z-10">Notify Me</span>
          </motion.button>
          <motion.button onClick={() => setContactOpen(true)} className="relative group px-11 py-3.5 text-[10px] tracking-[0.32em] uppercase font-sans font-light cursor-pointer border border-[oklch(1_0_0_/_0.14)] hover:border-[oklch(0.82_0.06_85_/_0.45)] transition-all duration-300" whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
            <span className="text-[oklch(0.6_0.01_240)] group-hover:text-[oklch(0.82_0.06_85)] transition-colors duration-300">Contact Us</span>
          </motion.button>
        </motion.div>
      </div>
      <motion.footer className="absolute bottom-0 left-0 right-0 z-20 flex items-center justify-between px-8 md:px-14 py-5 border-t border-[oklch(1_0_0_/_0.05)]" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2, duration: 1 }}>
        <div className="flex items-center gap-3">
          <img src="https://hercules-cdn.com/file_er3rXF4ewu6x0zZbkBNV5yl1" alt="TRIO" className="w-5 h-5 object-contain opacity-50" />
          <span className="text-[9px] tracking-[0.3em] text-[oklch(0.3_0.005_240)] uppercase font-sans">TRIO GROUPS</span>
        </div>
        <p className="hidden md:block text-[9px] text-[oklch(0.28_0.005_240)] font-sans tracking-widest">&copy; {new Date().getFullYear()} TRIO GROUPS. All rights reserved.</p>
        <div className="flex items-center gap-5">
          {["Logistics", "Accounting", "Consulting"].map((s) => (<span key={s} className="text-[9px] tracking-[0.2em] text-[oklch(0.28_0.005_240)] uppercase font-sans hidden sm:block">{s}</span>))}
        </div>
      </motion.footer>
      <AnimatePresence>
        {notifyOpen && <NotifyModal onClose={() => setNotifyOpen(false)} />}
        {contactOpen && <ContactModal onClose={() => setContactOpen(false)} />}
      </AnimatePresence>
    </div>
  );
}

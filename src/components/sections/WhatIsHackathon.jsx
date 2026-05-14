

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import hackathon1 from "../../assets/hackathon/1.jpg";
import hackathon2 from "../../assets/hackathon/2.jpg";
import hackathon3 from "../../assets/hackathon/3.jpg";
import hackathon4 from "../../assets/hackathon/4.jpg";
import hackathon5 from "../../assets/hackathon/5.jpg";

/* ─── Countdown ─────────────────────────────────────────── */
function useCountdown(targetDate) {
  const calc = () => {
    if (!targetDate) return { d: 0, h: 0, m: 0, s: 0 };
    const diff = Math.max(0, targetDate.getTime() - Date.now());
    return {
      d: Math.floor(diff / 86400000),
      h: Math.floor((diff % 86400000) / 3600000),
      m: Math.floor((diff % 3600000) / 60000),
      s: Math.floor((diff % 60000) / 1000),
    };
  };
  const [time, setTime] = useState(calc);
  useEffect(() => {
    if (!targetDate) return;
    const id = setInterval(() => {
      const diff = Math.max(0, targetDate.getTime() - Date.now());
      setTime({
        d: Math.floor(diff / 86400000),
        h: Math.floor((diff % 86400000) / 3600000),
        m: Math.floor((diff % 3600000) / 60000),
        s: Math.floor((diff % 60000) / 1000),
      });
    }, 1000);
    return () => clearInterval(id);
  }, [targetDate]);
  return time;
}

/* ─── Corner brackets ────────────────────────────────────── */
function CornerBrackets() {
  return (
    <>
      <span className="absolute top-0 left-0 w-2 h-2 border-t border-l border-white/40" />
      <span className="absolute top-0 right-0 w-2 h-2 border-t border-r border-white/40" />
      <span className="absolute bottom-0 left-0 w-2 h-2 border-b border-l border-white/40" />
      <span className="absolute bottom-0 right-0 w-2 h-2 border-b border-r border-white/40" />
    </>
  );
}

/* ─── Crosshair + marker ─────────────────────────────────── */
function Plus({ top, left }) {
  return (
    <div
      className="absolute z-20 pointer-events-none"
      style={{ top, left, transform: "translate(-50%, -50%)" }}
    >
      <div className="absolute top-1/2 -translate-y-1/2 -left-2 w-4 h-px bg-white/50" />
      <div className="absolute left-1/2 -translate-x-1/2 -top-2 h-4 w-px bg-white/50" />
    </div>
  );
}

/* ─── Single image tile with hover effect ────────────────── */
function ImgTile({
  src,
  alt,
  height,
  className = "",
}) {
  return (
    <div
      className={`relative overflow-hidden cursor-pointer group ${className}`}
      style={{ height }}
    >
      <img
        src={src}
        alt={alt}
        className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 ease-out
          group-hover:scale-[1.08] brightness-[0.88] group-hover:brightness-100"
        loading="lazy"
      />
      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        style={{ background: "linear-gradient(135deg, rgba(70,20,190,0) 0%, rgba(90,30,210,0.42) 100%)" }}
      />
      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        style={{ boxShadow: "inset 0 0 0 1.5px rgba(150,90,255,0.65)" }}
      />
    </div>
  );
}

/* ─── Main Section ───────────────────────────────────────── */
export default function WhatIsHackathon() {
  // compute deadline inside an effect to avoid calling impure functions during render
  const [deadline, setDeadline] = useState(null);
  useEffect(() => {
    const t = setTimeout(() => {
      setDeadline(new Date(Date.now() + (16 * 86400 + 12 * 3600 + 42 * 60 + 31) * 1000));
    }, 0);
    return () => clearTimeout(t);
  }, []);

  const { d, h, m, s } = useCountdown(deadline);
  const [mounted, setMounted] = useState(false);
  // defer mounted state update to next tick to avoid cascading renders
  useEffect(() => {
    const t = setTimeout(() => setMounted(true), 0);
    return () => clearTimeout(t);
  }, []);

  const pad = (n) => String(n).padStart(2, "0");

  const GAP = 4;
  const W_LAPTOP = 110;
  const W_LEFT_COL = 200;
  const W_RIGHT_COL = 250;
  const TOTAL_W = W_LEFT_COL + W_RIGHT_COL;

  const H_LAPTOP = 200;
  const H_VR = 200;
  const H_TEAM = 225;
  const H_GLOBE = H_LAPTOP + GAP + H_VR;
  const H_AUDIENCE = H_TEAM;

  const Y2 = H_LAPTOP + GAP;
  const Y3 = Y2 + H_VR + GAP;
  const TOTAL_H = Y3 + H_TEAM;

  return (
    <section className="relative py-16 md:py-24 px-6 min-h-[100svh] flex items-center bg-transparent">
      {/* bottom glow */}
      <div
        className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[600px] h-[220px] pointer-events-none"
        style={{ background: "radial-gradient(ellipse, rgba(80,40,180,0.28) 0%, transparent 70%)" }}
      />

      <div className="container mx-auto max-w-6xl relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 xl:gap-20 items-center">

          {/* ─── LEFT: copy ─────────────────────────────── */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            viewport={{ once: true }}
            className="flex flex-col items-start"
          >
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-medium text-white mb-6 md:mb-10 leading-tight tracking-tight">
              WHAT IS THE
              <br />
              HACKATHON?
            </h2>

            <p className="text-zinc-400 text-[14px] md:text-[15px] leading-relaxed mb-4 md:mb-5 max-w-xl">
              The Lorem Ipsum Innovation Hackathon is a flagship event crafted
              to uncover pioneering ideas in science, technology, and system
              design. As technological advancements accelerate globally, this
              initiative aims to bridge academic knowledge with practical
              implementation.
            </p>
            <p className="text-zinc-400 text-[14px] md:text-[15px] leading-relaxed mb-8 md:mb-16 max-w-xl">
              Participants will work on challenge statements designed by leading
              R&D units, applying theoretical expertise to build innovative
              prototypes and solutions with potential real-world application.
            </p>

            <p className="text-zinc-300 text-[12px] md:text-[13px] font-medium mb-4 md:mb-6">
              Submission Closing In:
            </p>

            {/* Timer + button — stack on mobile, row on md+ */}
            <div className="flex flex-col sm:flex-row gap-4 md:gap-12 items-start sm:items-center w-full sm:w-auto">
              {/* Timer box */}
              <div className="relative group w-full sm:w-auto">
                <CornerBrackets />
                <div className="px-5 md:px-8 py-3 md:py-5 bg-white/[0.03] border border-white/10 backdrop-blur-md">
                  <time
                    dateTime={deadline ? deadline.toISOString() : undefined}
                    className="text-white font-medium text-base md:text-lg tracking-widest inline-block"
                  >
                    {mounted ? `${d}d ${pad(h)}h ${pad(m)}m ${pad(s)}s` : "00d 00h 00m 00s"}
                  </time>
                </div>
              </div>

              {/* Register button */}
              <Link to="#register" className="w-full sm:w-auto">
                <motion.button
                  whileTap={{ scale: 0.95 }}
                  className="relative group overflow-hidden w-full sm:w-auto"
                >
                  <CornerBrackets />
                  <div className="px-8 md:px-12 py-3 md:py-5 bg-gradient-to-br from-[#2e1065] via-[#4c1d95] to-[#1e1b4b] transition-all duration-300 group-hover:brightness-125 text-center">
                    <span className="text-white font-medium text-base md:text-lg tracking-wide">
                      Register Now
                    </span>
                  </div>
                </motion.button>
              </Link>
            </div>
          </motion.div>

          {/* ─── RIGHT: Image grid ──────────────────────── */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            viewport={{ once: true }}
            className="w-full flex justify-center lg:justify-end"
          >
            {/* ── MOBILE: clean 2-col grid ── */}
            <div className="lg:hidden grid grid-cols-2 gap-1 w-full max-w-sm">
              {/* Globe — tall, spans full width on top */}
              <ImgTile src={hackathon2} alt="Globe" height={180} className="col-span-2" />
              {/* Laptop + VR side by side */}
              <ImgTile src={hackathon1} alt="Laptop" height={130} />
              <ImgTile src={hackathon3} alt="VR" height={130} />
              {/* Team + Audience side by side */}
              <ImgTile src={hackathon4} alt="Team" height={130} />
              <ImgTile src={hackathon5} alt="Audience" height={130} />
            </div>

            {/* ── DESKTOP: absolute layout, untouched ── */}
            <div
              className="hidden lg:block relative select-none"
              style={{ width: TOTAL_W, height: TOTAL_H, background: "#0a0612" }}
            >
              <div className="absolute top-0 left-0" style={{ width: W_LAPTOP }}>
                <ImgTile src={hackathon1} alt="Laptop" height={H_LAPTOP} />
              </div>
              <div className="absolute left-0" style={{ top: Y2, width: W_LEFT_COL }}>
                <ImgTile src={hackathon3} alt="VR" height={H_VR} />
              </div>
              <div className="absolute left-0" style={{ top: Y3, width: W_LEFT_COL }}>
                <ImgTile src={hackathon4} alt="Team" height={H_TEAM} />
              </div>
              <div className="absolute top-0 right-0" style={{ width: W_RIGHT_COL }}>
                <ImgTile src={hackathon2} alt="Globe" height={H_GLOBE} />
              </div>
              <div className="absolute right-0" style={{ top: Y3, width: W_RIGHT_COL }}>
                <ImgTile src={hackathon5} alt="Audience" height={H_AUDIENCE} />
              </div>

              <Plus top={0} left={W_LAPTOP} />
              <Plus top={0} left={W_LEFT_COL} />
              <Plus top={Y2} left={0} />
              <Plus top={Y2} left={W_LAPTOP} />
              <Plus top={Y2} left={W_LEFT_COL} />
              <Plus top={Y3} left={0} />
              <Plus top={Y3} left={W_LEFT_COL} />
              <Plus top={Y3} left={TOTAL_W} />
              <Plus top={TOTAL_H} left={W_LEFT_COL} />
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}


import { motion } from "framer-motion";
import astronautImage from "../../assets/ast.png";

const LEFT_BENEFITS = [
  {
    title: "National Recognition",
    desc: "Get recognized at a national level for your innovative solutions and technical prowess.",
  },
  {
    title: "Networking",
    desc: "Connect with peers, professionals, and innovation leaders from across the nation.",
  },
];

const RIGHT_BENEFITS = [
  {
    title: "Skill Enhancement",
    desc: "Hone your technical skills and learn new technologies through hands-on building.",
  },
  {
    title: "Real-World Impact",
    desc: "Contribute to meaningful challenges that aim to improve lives and systems at scale.",
  },
];

export default function WhyParticipate() {

  return (
    <section id="why" className="relative bg-transparent text-white py-24 flex flex-col items-center justify-center">

      {/* Section Heading */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        className="text-center mb-10 px-4"
      >
        <h2 className="text-white text-[12px] font-bold tracking-[0.4em] uppercase">
          Why Participate?
        </h2>
      </motion.div>

      {/* ── MOBILE LAYOUT (< lg) ── */}
      <div className="flex lg:hidden flex-col items-center w-full gap-0">

        {/* First 2 cards (left benefits) */}
        <ul className="w-full flex flex-col list-none p-0">
          {LEFT_BENEFITS.map((benefit, idx) => (
            <motion.li
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.08 }}
              className="bg-[#7C3AED] px-6 py-6 border-b border-white/10"
            >
              <h3 className="text-lg font-black mb-1 text-white uppercase leading-tight">{benefit.title}</h3>
              <p className="text-white/85 text-[12px] leading-relaxed font-medium">{benefit.desc}</p>
            </motion.li>
          ))}
        </ul>

        {/* Astronaut — centered between 2nd and 3rd card */}
        <div className="relative flex items-center justify-center w-full h-[280px] pointer-events-none overflow-hidden bg-transparent">

          {/* Core glow */}
          <motion.div
            animate={{ scale: [1, 1.3, 1], opacity: [0.3, 0.6, 0.3] }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
            className="absolute w-[120px] h-[120px] rounded-full z-0"
            style={{ background: "radial-gradient(circle, rgba(139,92,246,0.7) 0%, rgba(109,40,217,0.3) 50%, transparent 70%)", filter: "blur(14px)" }}
          />

          {/* Ring 1 with orbiting dot */}
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
            className="absolute w-[200px] h-[200px] rounded-full z-0"
            style={{ border: "1px solid rgba(139,92,246,0.4)" }}
          >
            <div className="absolute -top-1 left-1/2 -translate-x-1/2 w-2 h-2 rounded-full"
              style={{ background: "rgba(167,139,250,1)", boxShadow: "0 0 6px 3px rgba(139,92,246,0.9), 0 0 12px 5px rgba(109,40,217,0.5)" }}
            />
          </motion.div>

          {/* Ring 2 counter-rotate with two dots */}
          <motion.div
            animate={{ rotate: -360 }}
            transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
            className="absolute w-[280px] h-[280px] rounded-full z-0"
            style={{ border: "1px dashed rgba(124,58,237,0.3)" }}
          >
            <div className="absolute -top-1 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full"
              style={{ background: "rgba(196,181,253,1)", boxShadow: "0 0 5px 2px rgba(139,92,246,0.8)" }}
            />
            <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full"
              style={{ background: "rgba(167,139,250,0.8)", boxShadow: "0 0 4px 1px rgba(139,92,246,0.6)" }}
            />
          </motion.div>

          {/* Ring 3 outer faint */}
          <div className="absolute w-[360px] h-[360px] rounded-full z-0"
            style={{ border: "1px solid rgba(124,58,237,0.1)" }}
          />

          {/* Sparkles */}
          {[
            { delay: 0, dur: 2.8, x: -70, y: -50 },
            { delay: 1.0, dur: 3.2, x: 75, y: -60 },
            { delay: 0.5, dur: 2.5, x: -80, y: 40 },
            { delay: 1.6, dur: 3.5, x: 65, y: 55 },
          ].map((p, i) => (
            <motion.div
              key={i}
              animate={{ opacity: [0, 1, 0], scale: [0.5, 1.2, 0.5] }}
              transition={{ duration: p.dur, repeat: Infinity, ease: "easeInOut", delay: p.delay }}
              className="absolute rounded-full z-0"
              style={{
                width: 4, height: 4,
                left: `calc(50% + ${p.x}px)`,
                top: `calc(50% + ${p.y}px)`,
                background: "rgba(196,181,253,1)",
                boxShadow: "0 0 5px 2px rgba(139,92,246,0.8)",
              }}
            />
          ))}

          {/* Astronaut */}
          <motion.div
            initial={{ opacity: 0, scale: 0.85 }}
            whileInView={{ opacity: 1, scale: 1 }}
            animate={{ y: [0, -14, 0] }}
            transition={{
              opacity: { duration: 0.9 },
              scale: { duration: 0.9 },
              y: { duration: 4, repeat: Infinity, ease: "easeInOut" }
            }}
            className="relative z-20 w-[120px] h-[160px]"
          >
            <img src={astronautImage} alt="astronaut" className="absolute inset-0 h-full w-full object-contain" loading="lazy" />
          </motion.div>
        </div>

        {/* Last 2 cards (right benefits) */}
        <ul className="w-full flex flex-col list-none p-0">
          {RIGHT_BENEFITS.map((benefit, idx) => (
            <motion.li
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.08 }}
              className="bg-[#7C3AED] px-6 py-6 border-b border-white/10 last:border-b-0"
            >
              <h3 className="text-lg font-black mb-1 text-white uppercase leading-tight">{benefit.title}</h3>
              <p className="text-white/85 text-[12px] leading-relaxed font-medium">{benefit.desc}</p>
            </motion.li>
          ))}
        </ul>
      </div>

      {/* ── DESKTOP LAYOUT (lg+) — untouched from original ── */}
      <div className="relative hidden lg:flex w-full flex-row items-center justify-between gap-0">

        {/* Left Large Card */}
        <motion.div
          initial={{ opacity: 0, x: -100 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="relative bg-[#7C3AED] py-10 pl-20 pr-10 w-[32%] z-20 flex flex-col gap-10 text-right"
        >
          <div className="absolute right-0 top-0 h-full flex flex-row items-center translate-x-full pointer-events-none">
            <div className="flex flex-col gap-10">
              <div className="flex items-center">
                <div className="-ml-5 w-[20px] h-[60px] bg-white" />
                <div className="w-[80px] h-[60px] bg-[#7C3AED]" />
              </div>
              <div className="flex items-center">
                <div className="w-[20px] h-[60px] bg-white -ml-5" />
                <div className="w-[80px] h-[60px] bg-[#7C3AED]" />
              </div>
            </div>
          </div>

          {LEFT_BENEFITS.map((benefit, idx) => (
            <div key={idx} className="relative z-10">
              <h3 className="text-2xl font-black mb-2 text-white uppercase leading-tight">{benefit.title}</h3>
              <p className="text-white/90 text-[12px] leading-relaxed ml-auto max-w-[240px] font-medium">
                {benefit.desc}
              </p>
            </div>
          ))}
        </motion.div>

        {/* Center Astronaut & Rings */}
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 flex items-center justify-center w-[900px] h-[900px] flex-shrink-0 z-10 pointer-events-none">

          {/* Deep core glow — pulsing */}
          <motion.div
            animate={{ scale: [1, 1.3, 1], opacity: [0.3, 0.6, 0.3] }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
            className="absolute w-[200px] h-[200px] rounded-full z-0"
            style={{ background: "radial-gradient(circle, rgba(139,92,246,0.7) 0%, rgba(109,40,217,0.3) 50%, transparent 70%)", filter: "blur(20px)" }}
          />

          {/* Secondary glow ring — offset pulse */}
          <motion.div
            animate={{ scale: [1.1, 1, 1.1], opacity: [0.15, 0.35, 0.15] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 1.5 }}
            className="absolute w-[320px] h-[320px] rounded-full z-0"
            style={{ background: "radial-gradient(circle, transparent 40%, rgba(124,58,237,0.25) 60%, transparent 75%)", filter: "blur(8px)" }}
          />

          {/* Nebula outer glow */}
          <motion.div
            animate={{ scale: [1, 1.15, 1], opacity: [0.2, 0.4, 0.2] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            className="absolute w-[500px] h-[500px] rounded-full z-0"
            style={{ background: "radial-gradient(circle, transparent 50%, rgba(91,33,182,0.2) 70%, transparent 85%)", filter: "blur(30px)" }}
          />

          {/* Ring 1 — innermost with glowing dot orbiting */}
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
            className="absolute w-[340px] h-[340px] rounded-full z-0"
            style={{ border: "1px solid rgba(139,92,246,0.4)" }}
          >
            {/* Glowing dot on ring 1 */}
            <div className="absolute -top-1 left-1/2 -translate-x-1/2 w-2.5 h-2.5 rounded-full"
              style={{ background: "rgba(167,139,250,1)", boxShadow: "0 0 8px 3px rgba(139,92,246,0.9), 0 0 16px 6px rgba(109,40,217,0.5)" }}
            />
          </motion.div>

          {/* Ring 2 — medium dashed, counter-rotate with dot */}
          <motion.div
            animate={{ rotate: -360 }}
            transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
            className="absolute w-[520px] h-[520px] rounded-full z-0"
            style={{ border: "1px dashed rgba(124,58,237,0.3)" }}
          >
            {/* Glowing dot on ring 2 */}
            <div className="absolute -top-1.5 left-1/2 -translate-x-1/2 w-2 h-2 rounded-full"
              style={{ background: "rgba(196,181,253,1)", boxShadow: "0 0 6px 2px rgba(139,92,246,0.8), 0 0 12px 4px rgba(109,40,217,0.4)" }}
            />
            {/* Second dot — 180° opposite */}
            <div className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full"
              style={{ background: "rgba(167,139,250,0.8)", boxShadow: "0 0 5px 2px rgba(139,92,246,0.6)" }}
            />
          </motion.div>

          {/* Ring 3 — large with arc glow sweep */}
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
            className="absolute w-[700px] h-[700px] rounded-full z-0"
            style={{ border: "1px solid rgba(124,58,237,0.18)" }}
          >
            {/* Arc glow — comet-like trail */}
            <div className="absolute -top-1 left-1/2 -translate-x-1/2 w-2 h-2 rounded-full"
              style={{ background: "rgba(139,92,246,0.9)", boxShadow: "0 0 10px 4px rgba(139,92,246,0.7), 0 0 20px 8px rgba(109,40,217,0.3)" }}
            />
          </motion.div>

          {/* Ring 4 — outermost static faint */}
          <div
            className="absolute w-[860px] h-[860px] rounded-full z-0"
            style={{ border: "1px solid rgba(124,58,237,0.08)" }}
          />

          {/* Sparkles — random floating particles */}
          {[
            { w: 90, delay: 0, dur: 3.2, x: -130, y: -80 },
            { w: 60, delay: 1.1, dur: 2.8, x: 140, y: -110 },
            { w: 70, delay: 0.6, dur: 3.8, x: -160, y: 60 },
            { w: 50, delay: 1.8, dur: 2.5, x: 120, y: 100 },
            { w: 40, delay: 0.3, dur: 4.1, x: 0, y: -180 },
            { w: 35, delay: 2.2, dur: 3.0, x: 180, y: 20 },
          ].map((p, i) => (
            <motion.div
              key={i}
              animate={{ opacity: [0, 1, 0], scale: [0.5, 1.2, 0.5] }}
              transition={{ duration: p.dur, repeat: Infinity, ease: "easeInOut", delay: p.delay }}
              className="absolute rounded-full z-0"
              style={{
                width: p.w / 10,
                height: p.w / 10,
                left: `calc(50% + ${p.x}px)`,
                top: `calc(50% + ${p.y}px)`,
                background: "rgba(196,181,253,1)",
                boxShadow: "0 0 6px 2px rgba(139,92,246,0.8)",
              }}
            />
          ))}

          {/* Astronaut */}
          <motion.div
            initial={{ opacity: 0, scale: 0.85 }}
            whileInView={{ opacity: 1, scale: 1 }}
            animate={{ y: [0, -18, 0] }}
            transition={{
              opacity: { duration: 0.9 },
              scale: { duration: 0.9 },
              y: { duration: 4, repeat: Infinity, ease: "easeInOut" }
            }}
            className="relative z-20 w-[280px] h-[350px]"
          >
            <img src={astronautImage} alt="astronaut" className="absolute inset-0 h-full w-full object-contain" loading="lazy" />
          </motion.div>
        </div>

        {/* Right Large Card */}
        <motion.div
          initial={{ opacity: 0, x: 100 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="relative bg-[#7C3AED] py-10 pr-20 pl-10 w-[32%] z-20 flex flex-col gap-10 text-left ml-auto"
        >
          <div className="absolute left-0 top-0 h-full flex flex-row-reverse items-center translate-x-[-100%] pointer-events-none">
            <div className="flex flex-col gap-10">
              <div className="flex items-center flex-row-reverse">
                <div className="-mr-5 w-[20px] h-[60px] bg-white" />
                <div className="w-[80px] h-[60px] bg-[#7C3AED]" />
              </div>
              <div className="flex items-center flex-row-reverse">
                <div className="-mr-5 w-[20px] h-[60px] bg-white" />
                <div className="w-[80px] h-[60px] bg-[#7C3AED]" />
              </div>
            </div>
          </div>

          {RIGHT_BENEFITS.map((benefit, idx) => (
            <div key={idx} className="relative z-10">
              <h3 className="text-2xl font-black mb-2 text-white uppercase leading-tight">{benefit.title}</h3>
              <p className="text-white/90 text-[12px] leading-relaxed max-w-[240px] font-medium">
                {benefit.desc}
              </p>
            </div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}
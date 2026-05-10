

import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import heroBg from "../../assets/hero_bg.jpg";
import aboutImage from "../../assets/about.png";

export default function Hero() {
  return (
    <section id="hero" className="relative min-h-[100svh] flex items-center pt-20 md:pt-24 bg-transparent">
      {/* Cinematic Background */}
      <div className="absolute inset-0 z-0">
        <img
          src={heroBg}
          alt="Future Intelligence Agency Background"
          className="absolute inset-0 h-full w-full object-cover opacity-80"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-transparent" />
        {/* Bottom edge blend */}
        <div className="absolute bottom-0 left-0 w-full h-32 md:h-64 bg-gradient-to-t from-[#0a0612] to-transparent z-10" />
      </div>

      <div className="container mx-auto px-4 md:px-6 lg:px-10 relative z-10 flex flex-col lg:flex-row items-center justify-between w-full h-full py-10 md:py-0">

        {/* ── MOBILE LAYOUT ── */}
        <div className="flex flex-col items-center w-full lg:hidden">

          {/* Title block — sits above character on mobile */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="text-center mt-4 mb-2 z-20 relative"
          >
            <h1 className="flex flex-col">
              <span className="text-5xl sm:text-4xl font-black text-white leading-tight tracking-tighter uppercase">
                CODE THE
              </span>
              <span
                className="text-5xl sm:text-5xl font-black leading-tight tracking-tighter uppercase mt-1 text-transparent opacity-80"
                style={{ WebkitTextStroke: "1px #a855f7" }}
              >
                FUTURE
              </span>
            </h1>
          </motion.div>

          {/* Character image — centered, no negative offset */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="relative z-30 pointer-events-none"
          >
            <div className="relative w-[220px] h-[360px] sm:w-[240px] sm:h-[400px]">
              <img
                src={aboutImage}
                alt="Character"
                className="absolute inset-0 h-full w-full object-contain object-bottom"
              />
            </div>
          </motion.div>

          {/* Tagline */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="text-center mt-2"
          >
            <p className="text-white font-bold tracking-[0.2em] text-[9px] sm:text-[10px] uppercase">
              WHERE INNOVATION BECOMES REALITY
            </p>
          </motion.div>

          {/* Register Button */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            whileTap={{ scale: 0.95 }}
            transition={{ delay: 1, duration: 0.5 }}
            className="group relative mt-6 mb-8 pointer-events-auto"
          >
            <div className="absolute -top-2 -left-2 w-3 h-3 border-t-2 border-l-2 border-white/40" />
            <div className="absolute -bottom-2 -right-2 w-3 h-3 border-b-2 border-r-2 border-white/40" />
            <Link
              to="#register"
              className="block bg-white/5 backdrop-blur-xl border border-white/10 px-6 py-3 rounded-sm text-sm font-bold text-white hover:bg-white/15 transition-all duration-300 shadow-[0_0_50px_rgba(168,85,247,0.2)] whitespace-nowrap"
            >
              Register Now
            </Link>
          </motion.div>
        </div>

        {/* ── DESKTOP LAYOUT (lg+) — untouched from original ── */}

        {/* Left Side: Character Block */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="relative mt-10 md:mt-5 z-30 lg:translate-y-10 pointer-events-none md:pointer-events-auto hidden lg:block"
        >
          <div className="relative w-[250px] h-[440px] sm:w-[200px] sm:h-[280px] md:w-[260px] md:h-[380px] lg:w-[350px] lg:h-[500px] -left-20 sm:left-0 md:left-0 lg:left-0 overflow-hidden">
            <img
              src={aboutImage}
              alt="Character"
              className="absolute inset-0 h-full w-full object-contain object-bottom"
            />
          </div>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="mt-4 md:mt-6 text-center lg:text-left"
          >
            <p className="text-white font-bold tracking-[0.2em] text-[10px] sm:text-[8px] md:text-[10px] lg:text-sm uppercase">
              WHERE INNOVATION BECOMES REALITY
            </p>
          </motion.div>
        </motion.div>

        {/* Center/Right: Title */}
        <div className="absolute inset-0 top-[20%] md:top-[15%] lg:top-[5%] pointer-events-none z-10 flex-col items-center lg:items-start lg:left-[17%] lg:right-auto lg:inset-auto hidden lg:flex">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="relative px-4 lg:px-0 w-full lg:w-auto"
          >
            <h1 className="relative">
              <span className="block text-5xl sm:text-4xl md:text-6xl lg:text-[80px] font-black text-white leading-tight md:leading-none tracking-tighter uppercase relative z-20 text-center lg:text-left left-12 md:left-0 lg:left-0 right-2 md:right-auto">
                CODE THE
              </span>
              <span
                className="block text-5xl sm:text-5xl md:text-6xl lg:text-[80px] font-black leading-tight md:leading-none tracking-tighter uppercase mt-2 md:mt-0 md:absolute md:top-[95%] left-2 md:left-4 lg:left-20 right-2 md:right-auto z-10 text-transparent opacity-80 text-center lg:text-left"
                style={{ WebkitTextStroke: "1px #a855f7" }}
              >
                FUTURE
              </span>
            </h1>
          </motion.div>
        </div>

        {/* Bottom Right: Register Button */}
        <div className="absolute bottom-10 md:bottom-20 left-1/2 -translate-x-1/2 md:right-12 md:left-auto md:translate-x-0 z-50 pointer-events-auto hidden lg:block">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            whileTap={{ scale: 0.95 }}
            transition={{ delay: 1, duration: 0.5 }}
            className="group relative"
          >
            {/* Corner Brackets */}
            <div className="absolute -top-2 -left-2 w-3 h-3 md:w-4 md:h-4 border-t-2 border-l-2 border-white/40" />
            <div className="absolute -bottom-2 -right-2 w-3 h-3 md:w-4 md:h-4 border-b-2 border-r-2 border-white/40" />

            <Link
              to="#register"
              className="block bg-white/5 backdrop-blur-xl border border-white/10 px-6 py-3 md:px-8 md:py-4 lg:px-10 lg:py-5 rounded-sm text-sm md:text-lg lg:text-2xl font-bold text-white hover:bg-white/15 transition-all duration-300 shadow-[0_0_50px_rgba(168,85,247,0.2)] whitespace-nowrap"
            >
              Register Now
            </Link>
          </motion.div>
        </div>
      </div>

      {/* Background Decorative Waves Glow */}
      <div className="hidden md:block absolute top-1/2 right-0 -translate-y-1/2 w-[500px] h-[500px] bg-primary/30 blur-[150px] rounded-full -z-10 animate-pulse opacity-50 pointer-events-none" />
    </section>
  );
}
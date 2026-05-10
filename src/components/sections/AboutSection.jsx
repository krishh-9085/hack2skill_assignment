
import { motion } from "framer-motion";

const CATEGORIES = [
  "Undergraduate Students",
  "Graduate/ Postgraduate Students",
  "PhD Students/ Research Scholars"
];

export default function AboutSection() {

  return (
    <section id="about" className="relative min-h-[100svh] bg-transparent pt-12 pb-24 px-6">
      {/* Top transition glow */}
      <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-b from-[#0a0612] to-transparent z-0 pointer-events-none" />

      {/* Side Decorations — desktop only */}
      <div className="absolute left-0 top-[20%] hidden lg:flex flex-col gap-0">
        <div className="w-20 h-10 bg-[#7c3aed]" />
        <div className="w-20 h-10 bg-[#7c3aed] translate-x-20" />
        <div className="w-20 h-10 bg-[#7c3aed]" />
        <div className="w-20 h-10 bg-[#7c3aed] translate-x-20" />
        <div className="w-20 h-10 bg-[#7c3aed]" />
      </div>
      <div className="absolute right-0 top-[20%] hidden lg:flex flex-col gap-0 items-end">
        <div className="w-20 h-10 bg-[#7c3aed]" />
        <div className="w-20 h-10 bg-[#7c3aed] -translate-x-20" />
        <div className="w-20 h-10 bg-[#7c3aed]" />
        <div className="w-20 h-10 bg-[#7c3aed] -translate-x-20" />
        <div className="w-20 h-10 bg-[#7c3aed]" />
      </div>

      <div className="container mx-auto max-w-5xl relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="flex flex-col items-center mb-10"
        >
          <span className="text-white font-bold uppercase tracking-[0.4em] text-[12px]">
            About Hackathon
          </span>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-6 md:mb-8 uppercase tracking-tight"
        >
          WHO CAN PARTICIPATE?
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-zinc-400 text-lg md:text-xl leading-relaxed max-w-3xl mx-auto mb-12"
        >
          Open to students from all Indian institutions, this hackathon welcomes 
          creative minds across three major categories:
        </motion.p>

        <ul className="grid grid-cols-1 md:grid-cols-3 gap-6 list-none p-0">
          {CATEGORIES.map((cat, idx) => (
            <motion.li
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="p-8 rounded-2xl bg-white/[0.03] border border-white/10 hover:border-[#7c3aed]/50 transition-all group"
            >
              <div className="w-10 h-10 rounded-full bg-[#7c3aed]/20 flex items-center justify-center mb-6 mx-auto group-hover:bg-[#7c3aed]/40 transition-colors">
                <div className="w-4 h-4 rounded-full bg-[#7c3aed]" />
              </div>
              <h3 className="text-white font-bold text-lg">{cat}</h3>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}
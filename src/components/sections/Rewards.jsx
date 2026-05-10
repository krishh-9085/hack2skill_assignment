
import { motion } from "framer-motion";

const REWARDS_DATA = [
  {
    title: "Mentorship from Experts",
    desc: "Work under the guidance of domain professionals and technology mentors.",
  },
  {
    title: "Recognition and Internship Opportunities",
    desc: "Outstanding performers may receive offers for internships or collaboration opportunities.",
  },
];

export default function Rewards() {

  return (
    <section id="rewards" className="bg-transparent py-16 md:py-24 px-6 relative">
      <div className="container mx-auto max-w-7xl">
        <motion.h2
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-white font-bold uppercase tracking-[0.4em] text-center text-sm mb-14 md:mb-20"
        >
          Rewards and Benefits
        </motion.h2>

        <ul className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-8 max-w-3xl mx-auto lg:max-w-none lg:grid-cols-3 list-none p-0">
          {REWARDS_DATA.map((reward, idx) => (
            <motion.li
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="bg-white/[0.05] border-l-2 border-r-2 border-[#7c3aed]/60 border-t-0 border-b-0 rounded-[32px] px-6 py-7 md:p-8 backdrop-blur-sm hover:border-[#7c3aed]/90 transition-all group"
            >
              <h3 className="text-[#9b5cff] text-lg md:text-xl font-bold mb-3 md:mb-4 leading-tight group-hover:text-purple-400 transition-colors">
                {reward.title}
              </h3>
              <p className="text-zinc-400 text-[14px] md:text-[15px] leading-relaxed">
                {reward.desc}
              </p>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}
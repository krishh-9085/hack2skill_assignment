
import { motion } from "framer-motion";
import { UserPlus, FileText, Search, Video, Send } from "lucide-react";

const STEPS_DATA = [
  {
    icon: UserPlus,
    title: "Team \nFormation",
    desc: "Assemble a team of 3-4 passionate students from any Indian institution."
  },
  {
    icon: FileText,
    title: "Idea \nSubmission",
    desc: "Submit your innovative proposal based on the provided challenge statements."
  },
  {
    icon: Search,
    title: "Initial \nScreening",
    desc: "Our jury evaluates the submissions based on creativity, feasibility, and impact."
  },
  {
    icon: Video,
    title: "Pitching \nRound",
    desc: "Shortlisted teams will present their prototypes to an expert panel."
  },
  {
    icon: Send,
    title: "Final \nResults",
    desc: "Winners are announced and rewarded for their groundbreaking solutions."
  }
];

export default function HowToParticipate() {

  return (
    <section id="how-to" className="relative bg-transparent text-white py-24">
      <div className="container mx-auto px-6">
        <motion.h2
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-white font-bold uppercase tracking-[0.4em] text-center text-sm mb-14 md:mb-20"
        >
          How to participate?
        </motion.h2>

        <ol className="max-w-7xl mx-auto grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8 md:gap-12 lg:gap-10 list-none p-0">
          {STEPS_DATA.map((step, idx) => {
            const Icon = step.icon;
            const isLast = idx === STEPS_DATA.length - 1;

            return (
              <motion.li
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className={`flex flex-col items-center text-center sm:items-start sm:text-left ${isLast ? 'col-span-2 sm:col-span-1 items-center text-center' : ''}`}
              >
                {/* Icon Container */}
                <div className="w-16 h-16 md:w-20 md:h-20 rounded-2xl bg-[#2a1a4a] border border-[#4c2d8a] flex items-center justify-center mb-5 md:mb-8 shadow-xl shadow-purple-900/20 group-hover:bg-[#3d2a6a] transition-colors">
                  <Icon className="w-7 h-7 md:w-9 md:h-9 text-[#a855f7]" />
                </div>

                {/* Step number pill */}
                <div className="flex items-center gap-2 mb-3">
                  <span className="text-[10px] font-black text-[#a855f7] tracking-[0.2em] uppercase px-3 py-1 bg-[#a855f7]/10 rounded-full border border-[#a855f7]/20">Step {idx + 1}</span>
                </div>

                {/* Title */}
                <h3 className="text-[18px] md:text-[22px] font-black whitespace-pre-line leading-tight mb-3 md:mb-5 text-white tracking-tight">
                  {step.title}
                </h3>

                <p className="text-zinc-400 text-sm md:text-[15px] leading-relaxed">
                  {step.desc}
                </p>
              </motion.li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
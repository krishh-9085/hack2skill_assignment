
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { useState, memo, useCallback } from "react";
import challenge1 from "../../assets/challenges/1.jpg";
import challenge2 from "../../assets/challenges/2.jpg";
import challenge3 from "../../assets/challenges/3.jpg";
import challenge4 from "../../assets/challenges/4.jpg";
import challenge5 from "../../assets/challenges/5.jpg";
import challenge6 from "../../assets/challenges/6.jpg";
import challenge7 from "../../assets/challenges/7.jpg";
import challenge8 from "../../assets/challenges/8.jpg";
import challenge9 from "../../assets/challenges/9.jpg";
import challenge10 from "../../assets/challenges/10.jpg";
import challenge11 from "../../assets/challenges/11.jpg";
import challenge12 from "../../assets/challenges/12.jpg";

const CHALLENGES_DATA = [
  { id: "01", title: "Smart Traffic Management", img: challenge1, desc: "Develop an AI-driven solution to dynamically control traffic signals based on live camera feeds and vehicle density." },
  { id: "02", title: "Healthcare Companion", img: challenge2, desc: "Create a web or mobile application that integrates wearable data to provide health insights and medication reminders." },
  { id: "03", title: "Legal Contract Summarizer", img: challenge3, desc: "Build an NLP-based tool to scan long legal contracts and output simplified summaries with key clauses and deadlines." },
  { id: "04", title: "Flood Risk Predictor", img: challenge4, desc: "Design a predictive model using remote sensing data and live hydrology feeds to forecast and alert flood risks in urban zones." },
  { id: "05", title: "Digital Certificate Verifier", img: challenge5, desc: "Create a decentralized platform that allows institutions to issue and verify digital certificates securely." },
  { id: "06", title: "Immersive Campus Tour", img: challenge6, desc: "Design a prototype that enables prospective students to explore university campuses remotely with immersive visuals." },
  { id: "07", title: "Smart Waste Classifier", img: challenge7, desc: "Build a machine-learning system that classifies waste into biodegradable, recyclable, and hazardous categories using a live camera feed.", hasButton: true },
  { id: "08", title: "Emergency Communication App", img: challenge8, desc: "Develop a communication app that uses peer-to-peer protocols or SMS fallback to function in areas with limited internet." },
  { id: "09", title: "ISL Gesture Translator", img: challenge9, desc: "Build an AI-driven app that uses computer vision to translate ISL gestures into text and speech in multiple Indian languages." },
  { id: "10", title: "Mental Health Assistant", img: challenge10, desc: "Design a conversational assistant trained to provide mental health first aid and connect users to professionals during crises." },
  { id: "11", title: "Crop Disease Detector", img: challenge11, desc: "Build a pipeline that processes aerial imagery to detect crop disease and recommend corrective actions." },
  { id: "12", title: "Visually Impaired Assistant", img: challenge12, desc: "Create a mobile assistant that helps visually impaired users navigate unfamiliar environments using spatial audio cues." }
];

const ChallengeItem = memo(({ ch, isActive, onToggle }) => {
  return (
    <li
      onClick={() => onToggle(ch.id)}
      className={`group relative cursor-pointer border-b border-white/10 transition-colors duration-200 ${isActive ? 'bg-white/[0.04]' : 'hover:bg-white/[0.01]'}`}
    >
      <article>
        {/* ── MOBILE LAYOUT (< md) ── */}
        <div className="flex md:hidden flex-col pt-5 pb-5 px-4 gap-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <span className="text-[12px] font-mono text-white/40">[{ch.id}]</span>
              <h3 className={`text-[15px] font-bold transition-colors ${isActive ? 'text-[#9b5cff]' : 'text-white'}`}>
                {ch.title}
              </h3>
            </div>
            <ArrowUpRight className={`w-4 h-4 transition-transform duration-300 ${isActive ? 'rotate-45 text-[#9b5cff]' : 'text-white/20'}`} />
          </div>

          <AnimatePresence>
            {isActive && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.22, ease: [0.4, 0, 0.2, 1] }}
                className="overflow-hidden flex flex-col gap-4"
              >
                <div className="relative w-full h-[200px] rounded-sm border border-white/10 overflow-hidden shadow-2xl">
                  <img
                    src={ch.img}
                    alt={`Challenge ${ch.id}`}
                    className="absolute inset-0 h-full w-full object-cover"
                    loading="lazy"
                  />
                </div>
                <p className="text-zinc-400 text-sm leading-relaxed">
                  {ch.desc}
                </p>
                <div className="relative w-fit">
                  <div className="absolute -top-1 -left-1 w-2 h-2 border-t border-l border-white/60" />
                  <div className="absolute -top-1 -right-1 w-2 h-2 border-t border-r border-white/60" />
                  <div className="absolute -bottom-1 -left-1 w-2 h-2 border-b border-l border-white/60" />
                  <div className="absolute -bottom-1 -right-1 w-2 h-2 border-b border-r border-white/60" />
                  <button className="px-8 py-2.5 bg-gradient-to-r from-[#6d28d9] to-[#8b5cf6] text-white text-[13px] font-medium transition-all hover:brightness-110">
                    Learn More
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* ── DESKTOP LAYOUT (md+) ── */}
        <div className="hidden md:flex flex-row items-start pt-8 px-8 gap-12">
          <div className={`flex-shrink-0 w-20 flex items-center justify-start transition-colors duration-300 ${isActive ? 'text-white' : 'text-white/40 group-hover:text-white'}`}>
            <span className="text-[14px] mr-1">[</span>
            <span className="text-[18px] font-bold font-mono tracking-tighter">{ch.id}</span>
            <span className="text-[14px] ml-1">]</span>
          </div>

          <motion.div
            animate={{ height: isActive ? 240 : 64 }}
            transition={{ duration: 0.25, ease: [0.4, 0, 0.2, 1] }}
            className="relative flex-shrink-0 w-[340px] overflow-hidden rounded-sm border border-white/10 shadow-2xl"
          >
            <img
              src={ch.img}
              alt={`Challenge ${ch.id}`}
              className="absolute inset-0 h-full w-full object-cover transition-all duration-700"
              loading="lazy"
            />
          </motion.div>

          <div className="flex-grow pt-1">
            <h3 className={`text-[20px] md:text-[24px] font-bold mb-3 transition-colors duration-300 ${isActive ? 'text-[#9b5cff]' : 'text-white'}`}>
              {ch.title}
            </h3>
            <AnimatePresence>
              {isActive && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  transition={{ duration: 0.2 }}
                  className="flex flex-col items-start gap-6"
                >
                  <p className="text-zinc-400 text-[15px] leading-relaxed max-w-xl">
                    {ch.desc}
                  </p>
                  <motion.div
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="relative mt-2"
                  >
                    <div className="absolute -top-1 -left-1 w-2 h-2 border-t border-l border-white/60" />
                    <div className="absolute -top-1 -right-1 w-2 h-2 border-t border-r border-white/60" />
                    <div className="absolute -bottom-1 -left-1 w-2 h-2 border-b border-l border-white/60" />
                    <div className="absolute -bottom-1 -right-1 w-2 h-2 border-b border-r border-white/60" />
                    <button className="px-8 py-3 bg-gradient-to-r from-[#6d28d9] to-[#8b5cf6] text-white text-[13px] font-bold transition-all hover:brightness-110 shadow-xl shadow-purple-900/20">
                      Learn More
                    </button>
                  </motion.div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <div className="flex-shrink-0 pt-1">
            <motion.div
              animate={{ 
                rotate: isActive ? 45 : 0,
                color: isActive ? "#ffffff" : "rgba(255,255,255,0.2)"
              }}
              className="w-12 h-12 flex items-center justify-center transition-all group-hover:text-white"
            >
              <ArrowUpRight className="w-5 h-5" />
            </motion.div>
          </div>
        </div>

        <motion.div
          animate={{ height: isActive ? 40 : 24 }}
          className="hidden md:block"
        />
      </article>
    </li>
  );
});

ChallengeItem.displayName = "ChallengeItem";

export default function Challenges() {
  const [activeId, setActiveId] = useState(null);

  const handleToggle = useCallback((id) => {
    setActiveId(prev => prev === id ? null : id);
  }, []);

  return (
    <section id="challenges" className="bg-transparent py-24 px-6 relative">
      <div className="container mx-auto max-w-7xl">
        <motion.h2
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-white font-bold uppercase tracking-[0.6em] text-center text-[12px] mb-24"
        >
          Challenges
        </motion.h2>

        <ul className="flex flex-col border-t border-white/10 list-none p-0">
          {CHALLENGES_DATA.map((ch) => (
            <ChallengeItem 
              key={ch.id} 
              ch={ch} 
              isActive={activeId === ch.id} 
              onToggle={handleToggle} 
            />
          ))}
        </ul>
      </div>
    </section>
  );
}
import { motion } from "framer-motion";
import { memo } from "react";
import faqBackground from "../../assets/FAQ.jpg";
import footerDecor from "../../assets/footer.png";

const FAQS_DATA = [
  {
    id: "01",
    question: "Who can participate in the hackathon?",
    answer: "Undergraduate, Graduate/Postgraduate, and PhD students currently enrolled in an Indian institution."
  },
  {
    id: "02",
    question: "What should be the ideal team size?",
    answer: "Each team must consist of 3 to 4 members, possibly from different colleges/universities.",
    isPurple: true
  },
  {
    id: "03",
    question: "What is the cost of participating?",
    answer: "Participation is entirely free. No registration or submission fee is required."
  },
  {
    id: "04",
    question: "Can a recent graduate participate?",
    answer: "Only current students from the 2024-25 academic year are eligible.",
    isPurple: true
  }
];

const FAQItem = memo(({ faq, idx }) => (
  <motion.li
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ delay: idx * 0.1 }}
    className="border-b border-white/10 py-7 md:py-12"
  >
    {/* ── MOBILE LAYOUT (< md) ── */}
    <div className="flex md:hidden flex-col gap-3">
      {/* Top row: number badge + question */}
      <div className="flex items-start gap-3">
        <div className={`flex-shrink-0 w-7 h-7 flex items-center justify-center text-[10px] font-bold rounded-[2px] mt-0.5 ${faq.isPurple ? 'bg-[#7C3AED] text-white' : 'bg-white/10 text-white/40'}`}>
          {faq.id}
        </div>
        <h3 className={`text-[15px] font-medium leading-snug ${faq.isPurple ? 'text-[#7C3AED]' : 'text-white'}`}>
          {faq.question}
        </h3>
      </div>
      {/* Answer */}
      <p className="text-zinc-400 text-sm leading-relaxed pl-10">
        {faq.answer}
      </p>
    </div>

    {/* ── DESKTOP LAYOUT (md+) ── */}
    <div className="hidden md:grid md:grid-cols-[60px_1fr_1.5fr] items-start">
      <div className={`flex-shrink-0 w-8 h-8 flex items-center justify-center text-[10px] font-bold rounded-[2px] transition-colors ${faq.isPurple ? 'bg-[#7C3AED] text-white' : 'bg-white/10 text-white/40'}`}>
        {faq.id}
      </div>

      <div className="px-10">
        <h3 className={`text-[17px] font-medium leading-tight transition-colors ${faq.isPurple ? 'text-[#7C3AED]' : 'text-white'}`}>
          {faq.question}
        </h3>
      </div>

      <div>
        <p className="text-zinc-400 text-[15px] leading-relaxed max-w-lg">
          {faq.answer}
        </p>
      </div>
    </div>
  </motion.li>
));

FAQItem.displayName = "FAQItem";

export default function FAQ() {
  return (
    <section id="faq" className="pt-0 pb-20 md:pb-96 px-5 md:px-7 relative min-h-[100svh] bg-transparent">

      {/* Background Brain Glow */}
      <div className="absolute top-[80px] left-1/2 -translate-x-1/2 -translate-y-1/2 w-[100%] sm:w-[150%] md:w-[150%] h-[1000px] bg-[radial-gradient(ellipse_100%_50%_at_center,#4c1d95_0%,transparent_70%)] opacity-20 z-0 pointer-events-none blur-[90px]" />

      <div
        className="absolute top-[80px] left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-[700px] z-0 opacity-100 pointer-events-none mix-blend-screen"
        style={{
          maskImage: 'radial-gradient(ellipse 200% 30% at center, black 5%, transparent 80%)',
          WebkitMaskImage: 'radial-gradient(ellipse 100% 40% at center, black 5%, transparent 80%)'
        }}
      >
        <img
          src={faqBackground}
          alt="Brain Background"
          className="absolute inset-0 h-full w-full object-cover"
          loading="lazy"
        />
      </div>

      <div className="container mx-auto max-w-5xl relative z-10">

        {/* Heading */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-white font-medium uppercase tracking-[0.4em] text-center text-sm mb-14 md:mb-20"
        >
          FREQUENTLY ASKED QUESTION
        </motion.p>

        <ul className="flex flex-col border-t border-white/10 relative z-10 list-none p-0">
          {FAQS_DATA.map((faq, idx) => (
            <FAQItem key={faq.id} faq={faq} idx={idx} />
          ))}
        </ul>
      </div>

      {/* Footer Decorative Image */}
      <div className="absolute bottom-0 left-0 w-full h-[300px] md:h-[600px] pointer-events-none z-0">
        <img
          src={footerDecor}
          alt="Decorative Base"
          className="absolute inset-0 h-full w-full object-contain object-bottom"
          loading="lazy"
        />
      </div>
    </section>
  );
}
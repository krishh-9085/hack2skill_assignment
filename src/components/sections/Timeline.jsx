
import { motion } from "framer-motion";
import { useRef, memo, useCallback } from "react";

const EVENTS_DATA = [
  { title: "Registrations and Idea Submission Open", date: "Thu, Jul 04, 2025", active: true },
  { title: "Introductory and Problem Statement Explainer Session", date: "Thu, Jul 08, 2025", active: false },
  { title: "Mentor-Mentee Connects - Begins", date: "Thu, Jul 08, 2025", active: false },
  { title: "Mentor-Mentee Connects - Ends", date: "Tue, Jul 16, 2025", active: false },
  { title: "Final Project Submission", date: "Fri, Jul 25, 2025", active: false },
  { title: "Results Declaration", date: "Wed, Jul 30, 2025", active: false },
];

export default function Timeline() {
  const containerRef = useRef(null);
  const isDragging = useRef(false);
  const startX = useRef(0);
  const scrollLeft = useRef(0);

  const onMouseDown = useCallback((e) => {
    isDragging.current = true;
    startX.current = e.pageX - containerRef.current.offsetLeft;
    scrollLeft.current = containerRef.current.scrollLeft;
  }, []);

  const onMouseLeave = useCallback(() => {
    isDragging.current = false;
  }, []);

  const onMouseUp = useCallback(() => {
    isDragging.current = false;
  }, []);

  const onMouseMove = useCallback((e) => {
    if (!isDragging.current) return;
    e.preventDefault();
    const x = e.pageX - containerRef.current.offsetLeft;
    const walk = (x - startX.current) * 2; // scroll speed
    containerRef.current.scrollLeft = scrollLeft.current - walk;
  }, []);

  return (
    <section id="schedules" className="bg-transparent py-24 relative">
      <div className="container mx-auto px-6">
        <motion.h2
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-white font-bold uppercase tracking-[0.4em] text-center text-sm mb-14 md:mb-20"
        >
          Hackathon Schedule
        </motion.h2>

        {/* ── MOBILE LAYOUT (< md) — vertical stacked list ── */}
        <ol className="flex md:hidden flex-col relative list-none p-0">
          {/* Vertical line */}
          <div className="absolute left-[11px] top-2 bottom-2 w-px bg-[#9b5cff]/20" />

          {EVENTS_DATA.map((event, idx) => (
            <motion.li
              key={idx}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.08 }}
              className="flex items-start gap-4 pb-8 last:pb-0 relative"
            >
              {/* Dot */}
              <div className={`flex-shrink-0 mt-1 w-[22px] h-[22px] rounded-full border-2 flex items-center justify-center z-10 ${event.active ? 'border-[#9b5cff] bg-[#9b5cff]' : 'border-[#9b5cff]/40 bg-transparent'}`}>
                {event.active && <div className="w-2 h-2 rounded-full bg-white" />}
              </div>

              {/* Content */}
              <div className="flex flex-col gap-2 pt-0.5">
                <h3 className={`text-[14px] font-bold leading-snug ${event.active ? 'text-[#9b5cff]' : 'text-[#9b5cff]/60'}`}>
                  {event.title}
                </h3>
                {/* Mini progress bar */}
                <div className="w-24 h-[3px] border border-[#9b5cff]/30 relative overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: event.active ? "100%" : "0%" }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="absolute inset-0 bg-[#9b5cff]"
                  />
                </div>
                <p className="text-white/80 font-medium text-[13px]">{event.date}</p>
              </div>
            </motion.li>
          ))}
        </ol>

        {/* ── DESKTOP LAYOUT (md+) — horizontal draggable slider ── */}
        <ol
          ref={containerRef}
          onMouseDown={onMouseDown}
          onMouseLeave={onMouseLeave}
          onMouseUp={onMouseUp}
          onMouseMove={onMouseMove}
          className="hidden md:flex relative overflow-x-auto no-scrollbar gap-8 pb-12 cursor-grab active:cursor-grabbing select-none list-none p-0"
        >
          {EVENTS_DATA.map((event, idx) => (
            <motion.li
              key={idx}
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="flex-shrink-0 w-[300px] flex flex-col items-start pointer-events-none"
            >
              <h3 className={`text-lg font-bold mb-6 h-14 ${event.active ? 'text-[#9b5cff]' : 'text-[#9b5cff]/60'}`}>
                {event.title}
              </h3>

              <div className="w-full h-3 border border-[#9b5cff]/40 relative mb-6 overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: event.active ? "100%" : "0%" }}
                  viewport={{ once: true }}
                  transition={{ duration: 1, ease: "easeOut" }}
                  className="absolute inset-0 bg-[#9b5cff]"
                />
              </div>

              <p className="text-white font-medium text-base">
                {event.date}
              </p>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}
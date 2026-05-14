

import { motion } from "framer-motion";
import footerDecor from "../../assets/footer.png";

export default function Footer() {
  return (
    <footer className="relative pt-40 pb-12 bg-black overflow-hidden">
      {/* 3D Abstract Image from Public Folder */}
      <div className="absolute top-0 left-0 w-full h-[600px] pointer-events-none z-0 opacity-80">
        <img
          src={footerDecor}
          alt="Footer Decorative"
          className="absolute inset-0 h-full w-full object-contain object-bottom scale-150 translate-y-1/4"
          loading="lazy"
        />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-end gap-12 pt-20 border-t border-white/10">
          <div>
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              className="text-4xl font-black tracking-tighter text-white mb-6"
            >
              FIA<span className="text-primary">.</span>
            </motion.div>
            <p className="text-sm text-zinc-500 max-w-xs">
              Future Intelligence Agency - Bridging the gap between theory and futuristic implementation.
            </p>
          </div>

          <div className="flex flex-col items-end text-right">
            <div className="flex gap-8 mb-8">
              <a href="#" className="text-sm text-zinc-400 hover:text-white transition-colors">Privacy Policy</a>
              <a href="#" className="text-sm text-zinc-400 hover:text-white transition-colors">Terms of Service</a>
              <a href="#" className="text-sm text-zinc-400 hover:text-white transition-colors">Contact Us</a>
            </div>
            <p className="text-xs text-zinc-600">
              © 2026 Future Intelligence Agency. All rights reserved. <br />
              Powered by Hack2Skill.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}

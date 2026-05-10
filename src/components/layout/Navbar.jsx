

import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";
import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import navbarLogo from "../../assets/navbar_logo.png";

const navLinks = [
  { name: "About", href: "#about" },
  { name: "How to participate?", href: "#how-to" },
  { name: "Challenges", href: "#challenges" },
  { name: "Schedules", href: "#schedules" },
  { name: "Rewards", href: "#rewards" },
  { name: "FAQs", href: "#faq" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  // Prevent body scroll when menu is open
  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [isOpen]);

  return (
    <nav className="fixed top-4 md:top-6 left-3 right-3 md:left-4 md:right-4 z-50 pointer-events-none flex justify-center">
      <div className="w-full max-w-4xl pointer-events-auto">
        <div className="bg-white rounded-full px-4 py-2 md:pl-8 md:pr-3 md:py-2 flex justify-between items-center shadow-xl shadow-black/20 border border-white/20 transition-all duration-300">

          {/* Logo */}
          <Link to="/" className="flex items-center">
            <img
              src={navbarLogo}
              alt="Logo"
              className="h-6 md:h-5 w-auto object-contain"
            />
          </Link>

          {/* Desktop Links */}
          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-sm font-medium text-zinc-800 hover:text-[#7c3aed] transition-colors"
              >
                {link.name}
              </a>
            ))}
          </div>

          {/* Desktop Sign In */}
          <div className="hidden md:flex items-center">
            <button
              aria-label="Sign In"
              className="px-7 py-2 bg-[#7c3aed] hover:bg-[#6d28d9] text-white rounded-full text-sm font-bold shadow-lg shadow-[#7c3aed]/20 transition-all relative z-50"
            >
              Sign In
            </button>
          </div>

          {/* Mobile: Sign In (compact) + Hamburger */}
          <div className="flex md:hidden items-center gap-1">
            <button
              aria-label="Sign In"
              className="px-4 py-1.5 bg-[#7c3aed] hover:bg-[#6d28d9] text-white rounded-full text-xs font-bold shadow shadow-[#7c3aed]/20 relative z-50"
            >
              Sign In
            </button>
            <button
              className="p-2 text-zinc-900 rounded-full hover:bg-zinc-100 transition-colors"
              aria-label={isOpen ? "Close menu" : "Open menu"}
              onClick={() => setIsOpen(!isOpen)}
            >
              {isOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Dropdown Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            key="mobile-menu"
            initial={{ opacity: 0, y: -8, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.97 }}
            transition={{ duration: 0.18, ease: [0.4, 0, 0.2, 1] }}
            className="lg:hidden absolute top-[60px] left-3 right-3 bg-white rounded-3xl shadow-2xl border border-zinc-100 overflow-hidden pointer-events-auto"
          >
            <div className="flex flex-col p-5 gap-1">
              {navLinks.map((link, idx) => (
                <motion.div
                  key={link.name}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.04 }}
                >
                  <a
                    href={link.href}
                    onClick={() => setIsOpen(false)}
                    className="flex items-center text-[15px] font-semibold text-zinc-800 hover:text-[#7c3aed] py-3 border-b border-zinc-100 last:border-b-0 transition-colors"
                  >
                    {link.name}
                  </a>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
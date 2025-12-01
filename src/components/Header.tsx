import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const navItems = [
  'Accueil',
  'Réservations',
  'Intégration Odoo',
  'Administration',
];

const Header: React.FC = () => {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-30 border-b border-white/10 bg-slate-950/80 backdrop-blur-xl">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 md:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="flex items-center gap-3"
        >
          <div className="flex h-9 w-9 items-center justify-center rounded-2xl bg-gradient-to-tr from-[#00C9FF] via-[#40E0D0] to-[#92FE9D] text-slate-950 shadow-lg shadow-cyan-500/40">
            <span className="text-xs font-black tracking-tight">OB</span>
          </div>
          <div className="flex flex-col">
            <span className="text-sm font-semibold tracking-tight text-white md:text-base">
              Odoo Booking Hub
            </span>
            <span className="text-[11px] font-medium uppercase tracking-[0.24em] text-cyan-300/80">
              Réservation temps réel
            </span>
          </div>
        </motion.div>

        <nav className="hidden items-center gap-8 md:flex">
          {navItems.map((item) => (
            <motion.button
              key={item}
              whileHover={{ y: -2, color: '#92FE9D' }}
              whileTap={{ scale: 0.96 }}
              className="relative text-xs font-medium uppercase tracking-[0.28em] text-slate-200/80"
            >
              <span>{item}</span>
              <motion.span
                layoutId="header-underline"
                className="absolute -bottom-1 left-0 h-px w-full origin-left bg-gradient-to-r from-cyan-400 via-teal-300 to-emerald-300"
                initial={false}
                whileHover={{ scaleX: 1 }}
              />
            </motion.button>
          ))}
          <motion.button
            whileHover={{ scale: 1.02, boxShadow: '0 18px 45px rgba(34,211,238,0.45)' }}
            whileTap={{ scale: 0.97 }}
            className="rounded-full bg-gradient-to-r from-[#00C9FF] via-[#40E0D0] to-[#92FE9D] px-4 py-2 text-xs font-semibold uppercase tracking-[0.22em] text-slate-950 shadow-lg"
          >
            Lancer une démo
          </motion.button>
        </nav>

        <button
          type="button"
          className="relative z-20 flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-slate-900/80 text-slate-100 md:hidden"
          onClick={() => setOpen((prev) => !prev)}
        >
          <span className="sr-only">Basculer la navigation</span>
          <motion.span
            initial={false}
            animate={open ? { rotate: 45, y: 1 } : { rotate: 0, y: -3 }}
            className="absolute h-[1.5px] w-4 rounded-full bg-white"
          />
          <motion.span
            initial={false}
            animate={open ? { opacity: 0 } : { opacity: 1 }}
            className="absolute h-[1.5px] w-4 rounded-full bg-white"
          />
          <motion.span
            initial={false}
            animate={open ? { rotate: -45, y: -1 } : { rotate: 0, y: 3 }}
            className="absolute h-[1.5px] w-4 rounded-full bg-white"
          />
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
            className="border-t border-white/10 bg-slate-950/95 md:hidden"
          >
            <div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 py-4">
              {navItems.map((item) => (
                <button
                  key={item}
                  type="button"
                  className="flex items-center justify-between py-2 text-sm font-medium text-slate-100"
                >
                  <span>{item}</span>
                  <span className="h-px w-10 bg-gradient-to-r from-cyan-400/80 to-emerald-300/80" />
                </button>
              ))}
              <button
                type="button"
                className="mt-2 rounded-full bg-gradient-to-r from-[#00C9FF] via-[#40E0D0] to-[#92FE9D] px-4 py-2 text-xs font-semibold uppercase tracking-[0.22em] text-slate-950"
              >
                Lancer une démo
              </button>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Header;

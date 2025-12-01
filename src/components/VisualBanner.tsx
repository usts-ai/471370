import React from 'react';
import { motion } from 'framer-motion';

const VisualBanner: React.FC = () => {
  return (
    <section className="mt-8 overflow-hidden rounded-3xl border border-white/10 bg-slate-950/90">
      <div className="grid gap-0 md:grid-cols-[1.15fr,0.95fr]">
        <motion.div
          initial={{ opacity: 0, x: -24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.55 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="relative p-5 sm:p-6 lg:p-7"
        >
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(56,189,248,0.25)_0,_transparent_55%),radial-gradient(circle_at_bottom,_rgba(52,211,153,0.25)_0,_transparent_55%)] opacity-70" />
          <div className="relative space-y-3 text-xs">
            <p className="inline-flex items-center gap-2 rounded-full bg-slate-900/80 px-3 py-1 text-[10px] uppercase tracking-[0.24em] text-slate-200">
              <span className="h-1.5 w-1.5 rounded-full bg-cyan-400 shadow-[0_0_0_4px_rgba(34,211,238,0.28)]" />
              <span>Vue inspirée des dashboards contemporains</span>
            </p>
            <h2 className="text-sm font-semibold text-white sm:text-base">
              Expérience de réservation premium, pensée pour les équipes et les clients.
            </h2>
            <p className="max-w-md text-[11px] text-slate-300">
              Une illustration visuelle de l&apos;interface idéale pour réserver des salles, centraliser les créneaux
              et garder une vision claire de la charge, tout en s&apos;appuyant sur la puissance d&apos;Odoo.
            </p>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 28 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.55 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="relative min-h-[200px] overflow-hidden"
        >
          <div className="absolute inset-0 bg-gradient-to-tr from-slate-950 via-slate-900/80 to-slate-950" />
          <motion.img
            src="https://images.pexels.com/photos/1181406/pexels-photo-1181406.jpeg?auto=compress&cs=tinysrgb&w=1200"
            alt="Personnes en train de collaborer dans une salle de réunion moderne"
            className="absolute inset-0 h-full w-full object-cover opacity-80"
            initial={{ scale: 1.08, opacity: 0 }}
            whileInView={{ scale: 1.02, opacity: 1 }}
            viewport={{ once: true, amount: 0.6 }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/60 to-transparent" />
          <div className="relative flex h-full flex-col justify-end p-4 sm:p-5">
            <p className="max-w-xs text-[11px] text-slate-100">
              Image illustrative libre de droit (Pexels) représentant une salle de réunion connectée, idéale pour la
              réservation de créneaux.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default VisualBanner;

import React from 'react';
import type { Variants } from 'framer-motion';
import { motion } from 'framer-motion';

const container: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      staggerChildren: 0.08,
      duration: 0.7,
      ease: [0.22, 1, 0.36, 1] as any,
    },
  },
};

const item: Variants = {
  hidden: { opacity: 0, y: 18 },
  visible: { opacity: 1, y: 0 },
};

const HeroSection: React.FC = () => {
  return (
    <section className="grid gap-10 lg:grid-cols-[1.4fr,1.1fr] lg:items-center">
      <motion.div
        variants={container}
        initial="hidden"
        animate="visible"
        className="space-y-6"
      >
        <motion.div
          variants={item}
          className="inline-flex items-center gap-2 rounded-full border border-cyan-400/30 bg-slate-950/60 px-3 py-1 text-[11px] font-medium uppercase tracking-[0.28em] text-cyan-200"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 shadow-[0_0_0_6px_rgba(52,211,153,0.35)]" />
          <span>Formulaire de réservation connecté à Odoo</span>
        </motion.div>

        <motion.h1
          variants={item}
          className="text-balance text-3xl font-semibold tracking-tight text-white sm:text-4xl md:text-5xl lg:text-6xl"
        >
          <span className="block bg-gradient-to-r from-[#00C9FF] via-[#40E0D0] to-[#92FE9D] bg-clip-text text-transparent">
            Réservez vos salles
          </span>
          <span className="mt-2 block text-slate-100">
            pendant qu&apos;Odoo orchestre tout en coulisse.
          </span>
        </motion.h1>

        <motion.p
          variants={item}
          className="max-w-xl text-sm leading-relaxed text-slate-200/80 sm:text-base"
        >
          Une interface immersive pour simuler un parcours de réservation ultra fluide :
          sélection des salles, créneaux intelligents, synchronisation Odoo en temps réel et
          vision instantanée des réservations à venir.
        </motion.p>

        <motion.div
          variants={item}
          className="flex flex-wrap items-center gap-4"
        >
          <motion.button
            whileHover={{ scale: 1.03, boxShadow: '0 24px 65px rgba(34,211,238,0.55)' }}
            whileTap={{ scale: 0.96 }}
            className="rounded-full bg-gradient-to-r from-[#00C9FF] via-[#40E0D0] to-[#92FE9D] px-6 py-3 text-xs font-semibold uppercase tracking-[0.24em] text-slate-950"
          >
            Explorer le parcours de réservation
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.02, backgroundColor: 'rgba(15,23,42,0.8)' }}
            whileTap={{ scale: 0.97 }}
            className="flex items-center gap-2 rounded-full border border-white/10 bg-slate-900/60 px-5 py-3 text-xs font-semibold uppercase tracking-[0.24em] text-slate-100"
          >
            Voir la vue administrateur
            <span className="h-px w-8 bg-gradient-to-r from-cyan-400 via-sky-400 to-emerald-300" />
          </motion.button>
        </motion.div>

        <motion.div
          variants={item}
          className="flex flex-wrap items-center gap-6 text-[11px] text-slate-300/80"
        >
          <div className="flex items-center gap-2">
            <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-slate-900/80 text-[10px] font-semibold text-emerald-300">
              API
            </span>
            <span>Flux simulé .NET C# &rarr; Odoo Location</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-slate-900/80 text-[10px] font-semibold text-cyan-300">
              UX
            </span>
            <span>Animations fluides, micro-interactions et parallax</span>
          </div>
        </motion.div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, x: 40, scale: 0.96 }}
        animate={{ opacity: 1, x: 0, scale: 1 }}
        transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
        className="relative"
      >
        <div className="absolute -inset-[1px] rounded-3xl bg-[conic-gradient(from_180deg_at_50%_50%,#00C9FF,#40E0D0,#92FE9D,#7B1FA2,#00C9FF)] opacity-70 blur-xl" />
        <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-slate-950/80 shadow-[0_32px_120px_rgba(15,23,42,0.85)]">
          <div className="grid gap-0 md:grid-cols-[1.1fr,0.9fr]">
            <div className="flex flex-col gap-4 p-5 sm:p-6">
              <div className="flex items-center justify-between gap-3">
                <div className="space-y-1">
                  <h2 className="text-xs font-semibold uppercase tracking-[0.26em] text-slate-300">
                    Simulation de réservation
                  </h2>
                  <p className="text-[11px] text-slate-400">
                    Salles, dates et heures illustratives, sans logique réelle.
                  </p>
                </div>
                <span className="rounded-full bg-emerald-500/15 px-3 py-1 text-[11px] font-medium text-emerald-300">
                  Connecté à Odoo
                </span>
              </div>

              <div className="grid gap-3 text-xs text-slate-100">
                <div className="space-y-1">
                  <span className="text-[11px] font-medium text-slate-400">Salle</span>
                  <div className="flex items-center justify-between rounded-2xl border border-white/10 bg-slate-900/80 px-3 py-2.5">
                    <span>Studio Skyline A</span>
                    <span className="rounded-full bg-slate-800 px-2 py-1 text-[10px] text-emerald-300">
                      Disponibilité forte
                    </span>
                  </div>
                </div>

                <div className="grid gap-3 sm:grid-cols-2">
                  <div className="space-y-1">
                    <span className="text-[11px] font-medium text-slate-400">Date</span>
                    <div className="rounded-2xl border border-white/10 bg-slate-900/80 px-3 py-2.5">
                      18 mars 2025
                    </div>
                  </div>
                  <div className="space-y-1">
                    <span className="text-[11px] font-medium text-slate-400">Créneau</span>
                    <div className="flex items-center justify-between rounded-2xl border border-white/10 bg-slate-900/80 px-3 py-2.5">
                      <span>09:00 &ndash; 12:30</span>
                      <span className="h-1.5 w-16 rounded-full bg-gradient-to-r from-emerald-400 via-cyan-400 to-sky-400" />
                    </div>
                  </div>
                </div>

                <div className="space-y-1">
                  <span className="text-[11px] font-medium text-slate-400">Résumé estimatif</span>
                  <div className="grid gap-2 rounded-2xl border border-white/5 bg-slate-900/90 px-3 py-2.5 text-[11px]">
                    <div className="flex items-center justify-between">
                      <span className="text-slate-300">Durée</span>
                      <span className="text-slate-100">3 h 30</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-slate-300">Capacité</span>
                      <span className="text-slate-100">12 personnes</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-slate-300">Statut Odoo</span>
                      <span className="rounded-full bg-emerald-500/15 px-2 py-1 text-[10px] font-medium text-emerald-300">
                        Événement prêt à être créé
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-2 flex items-center justify-between text-[11px] text-slate-400">
                <span>Validation simulée en &lt; 400 ms</span>
                <span className="flex items-center gap-1">
                  <span className="h-1 w-1 rounded-full bg-emerald-400" />
                  Flux interne .NET C#
                </span>
              </div>
            </div>

            <div className="relative flex flex-col justify-between border-t border-white/10 bg-gradient-to-b from-slate-900/40 via-slate-900/80 to-slate-950/95 p-5 sm:p-6 md:border-l md:border-t-0">
              <div className="space-y-3">
                <p className="text-[11px] font-medium uppercase tracking-[0.26em] text-cyan-300">
                  Vue Odoo instantanée
                </p>
                <p className="text-xs text-slate-200/90">
                  Aperçu visuel d&apos;un tableau Odoo remanié pour suivre les réservations créées par le formulaire.
                  Données illustratives uniquement.
                </p>

                <div className="space-y-2 rounded-2xl border border-cyan-500/30 bg-slate-900/80 p-3 text-[11px]">
                  <div className="flex items-center justify-between text-slate-200">
                    <span>Studio Skyline A</span>
                    <span className="rounded-full bg-emerald-500/20 px-2 py-0.5 text-[10px] text-emerald-300">
                      Confirmé
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-slate-400">
                    <span>18 mars · 09:00 &ndash; 12:30</span>
                    <span>ID Odoo #R-2084</span>
                  </div>
                  <div className="mt-2 flex items-center gap-2">
                    <span className="h-1 w-10 rounded-full bg-gradient-to-r from-emerald-400 via-cyan-400 to-sky-400" />
                    <span className="text-[10px] text-cyan-200/90">Flux API interne .NET &rarr; Odoo</span>
                  </div>
                </div>

                <div className="grid gap-2 text-[11px] text-slate-300">
                  <div className="flex items-center justify-between">
                    <span>Taux d&apos;occupation midi</span>
                    <span className="font-semibold text-emerald-300">87 %</span>
                  </div>
                  <div className="flex h-1.5 w-full overflow-hidden rounded-full bg-slate-800">
                    <span className="h-full w-3/4 bg-gradient-to-r from-emerald-400 via-cyan-400 to-sky-400" />
                    <span className="h-full w-1/4 bg-slate-700" />
                  </div>
                </div>
              </div>

              <div className="mt-4 flex items-center justify-between text-[11px] text-slate-400">
                <span>Synchronisation unidirectionnelle illustrée, sans logique réelle.</span>
                <span className="rounded-full border border-white/10 px-2 py-1 text-[10px] text-slate-200">
                  Démo front uniquement
                </span>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
};

export default HeroSection;

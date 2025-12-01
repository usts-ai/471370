import React from 'react';
import { motion } from 'framer-motion';

const steps = [
  {
    id: '01',
    title: 'Sélection de la salle',
    description:
      'L&apos;utilisateur choisit une salle et un créneau dans une interface fluide, adaptée au mobile.',
  },
  {
    id: '02',
    title: 'Validation de la disponibilité',
    description:
      'Le front simule une vérification en temps réel auprès d&apos;Odoo via une API interne .NET C#.',
  },
  {
    id: '03',
    title: 'Création de l&apos;événement Odoo',
    description:
      'Une réservation validée se transforme en événement Odoo côté backoffice, ici simplement illustré.',
  },
];

const FlowSection: React.FC = () => {
  return (
    <section className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-sm font-semibold uppercase tracking-[0.26em] text-slate-300">
          Parcours de réservation illustré
        </h2>
        <p className="max-w-md text-[11px] text-slate-400">
          Un flux visuel pour comprendre comment le formulaire de réservation peut piloter automatiquement la
          création d&apos;événements dans Odoo.
        </p>
      </div>

      <div className="relative rounded-3xl border border-white/10 bg-gradient-to-br from-slate-950 via-slate-950/90 to-slate-950/60 p-5 sm:p-6">
        <div className="pointer-events-none absolute inset-0 opacity-40">
          <div className="absolute left-0 top-1/2 h-px w-full -translate-y-1/2 bg-gradient-to-r from-transparent via-cyan-400/60 to-transparent" />
          <div className="absolute left-[16%] top-4 h-[calc(100%-2rem)] w-px bg-gradient-to-b from-transparent via-sky-500/40 to-transparent" />
          <div className="absolute left-[50%] top-6 h-[calc(100%-3rem)] w-px bg-gradient-to-b from-transparent via-teal-400/40 to-transparent" />
          <div className="absolute left-[84%] top-4 h-[calc(100%-2.4rem)] w-px bg-gradient-to-b from-transparent via-emerald-400/40 to-transparent" />
        </div>

        <div className="relative grid gap-6 md:grid-cols-3">
          {steps.map((step, index) => (
            <motion.div
              key={step.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.5, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="space-y-3 rounded-2xl border border-white/10 bg-slate-950/80 p-4 text-xs backdrop-blur"
            >
              <div className="flex items-center justify-between">
                <span className="inline-flex h-7 items-center rounded-full bg-slate-900/90 px-3 text-[10px] font-semibold uppercase tracking-[0.24em] text-slate-200">
                  Étape {step.id}
                </span>
                <span className="h-1.5 w-14 rounded-full bg-gradient-to-r from-[#00C9FF] via-[#40E0D0] to-[#92FE9D]" />
              </div>
              <h3 className="text-[13px] font-semibold text-white" dangerouslySetInnerHTML={{ __html: step.title }} />
              <p className="text-[11px] text-slate-400" dangerouslySetInnerHTML={{ __html: step.description }} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FlowSection;

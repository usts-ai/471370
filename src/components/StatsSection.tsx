import React from 'react';
import { motion } from 'framer-motion';

const stats = [
  {
    label: 'Taux moyen d&apos;occupation',
    value: '86 %',
    accent: 'from-emerald-400 via-cyan-400 to-sky-400',
    description: 'Projection visuelle sur 30 jours de réservations.',
  },
  {
    label: 'Créneaux validés en &lt; 500 ms',
    value: '94 %',
    accent: 'from-sky-400 via-cyan-300 to-emerald-300',
    description: 'Simulation de réponses rapides depuis l&apos;API interne.',
  },
  {
    label: 'Salles synchronisées avec Odoo',
    value: '24',
    accent: 'from-[#00C9FF] via-[#40E0D0] to-[#92FE9D]',
    description: 'Chaque salle est gérée comme un produit Odoo Location.',
  },
];

const StatsSection: React.FC = () => {
  return (
    <section className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-sm font-semibold uppercase tracking-[0.26em] text-slate-300">
          Indicateurs de réservation simulés
        </h2>
        <p className="max-w-md text-[11px] text-slate-400">
          Données fictives pour illustrer la manière dont un backoffice Odoo peut suivre les performances et
          l&apos;utilisation des espaces.
        </p>
      </div>
      <div className="grid gap-4 md:grid-cols-3">
        {stats.map((stat) => (
          <motion.div
            key={stat.label}
            whileHover={{ y: -6, scale: 1.01 }}
            className="relative overflow-hidden rounded-3xl border border-white/10 bg-slate-950/80 p-4 text-xs sm:p-5"
          >
            <div className={`absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r ${stat.accent}`} />
            <div className="mt-2 flex items-baseline justify-between gap-2">
              <p className="text-[11px] font-medium text-slate-300" dangerouslySetInnerHTML={{ __html: stat.label }} />
              <p className="text-lg font-semibold text-white sm:text-xl">{stat.value}</p>
            </div>
            <p
              className="mt-3 text-[11px] text-slate-400"
              dangerouslySetInnerHTML={{ __html: stat.description }}
            />
            <div className="mt-4 flex h-9 items-center gap-2 text-[10px] text-slate-300">
              <div className="flex h-1.5 flex-1 overflow-hidden rounded-full bg-slate-800">
                <span className={`h-full w-3/5 bg-gradient-to-r ${stat.accent}`} />
                <span className="h-full flex-1 bg-slate-700" />
              </div>
              <span className="whitespace-nowrap rounded-full border border-white/10 px-2 py-1">
                Données mockées
              </span>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default StatsSection;

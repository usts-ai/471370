import React from 'react';
import { motion } from 'framer-motion';

const Footer: React.FC = () => {
  return (
    <footer className="mt-10 border-t border-white/10 bg-slate-950/90">
      <div className="mx-auto max-w-6xl px-4 py-8 md:px-6 lg:px-8">
        <div className="grid gap-6 md:grid-cols-[1.4fr,1fr,1fr] md:items-start">
          <div className="space-y-3 text-xs text-slate-300">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-slate-900/80 px-3 py-1 text-[10px] uppercase tracking-[0.24em] text-slate-200">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 shadow-[0_0_0_4px_rgba(74,222,128,0.28)]" />
              <span>Prototype visuel</span>
            </div>
            <h2 className="text-sm font-semibold text-white">
              Formulaire de réservation &amp; intégration Odoo, en version démo front.
            </h2>
            <p className="text-[11px] text-slate-400">
              Interface conçue pour mettre en scène l&apos;expérience utilisateur, les transitions et la vision
              d&apos;un backoffice connecté, sans aucune logique métier réelle.
            </p>
          </div>

          <div className="space-y-3 text-xs">
            <h3 className="text-[12px] font-semibold uppercase tracking-[0.2em] text-slate-300">
              Navigation
            </h3>
            <div className="flex flex-col gap-1.5 text-slate-300/90">
              {['Parcours utilisateur', 'Tableau de bord admin', 'Intégration Odoo', 'Accessibilité mobile'].map(
                (item) => (
                  <motion.button
                    key={item}
                    whileHover={{ x: 4, color: '#92FE9D' }}
                    className="flex items-center justify-between text-left"
                    type="button"
                  >
                    <span>{item}</span>
                    <span className="h-px w-8 bg-gradient-to-r from-cyan-400 via-sky-400 to-emerald-300" />
                  </motion.button>
                ),
              )}
            </div>
          </div>

          <div className="space-y-3 text-xs">
            <h3 className="text-[12px] font-semibold uppercase tracking-[0.2em] text-slate-300">
              Connexions
            </h3>
            <p className="text-[11px] text-slate-400">
              Les éléments affichés illustrent uniquement un futur dialogue entre React, une API interne .NET C# et
              Odoo Location.
            </p>
            <div className="flex flex-wrap items-center gap-3 text-[11px] text-slate-300">
              <span className="rounded-full border border-white/10 bg-slate-900/80 px-3 py-1">
                Frontend React + TypeScript
              </span>
              <span className="rounded-full border border-white/10 bg-slate-900/80 px-3 py-1">
                Intégration Odoo simulée
              </span>
            </div>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-2 border-t border-white/5 pt-4 text-[10px] text-slate-500">
          <span>
            Démo purement visuelle, sans trafic réel ni collecte de données.
          </span>
          <div className="flex flex-wrap items-center gap-3">
            <button type="button" className="underline-offset-2 hover:underline">
              Mentions légales (exemple)
            </button>
            <button type="button" className="underline-offset-2 hover:underline">
              Politique de confidentialité (exemple)
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

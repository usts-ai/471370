import React from 'react';
import { motion } from 'framer-motion';

const days = ['Lun', 'Mar', 'Mer', 'Jeu', 'Ven'];
const slots = ['08:00', '10:00', '12:00', '14:00', '16:00'];

const heatLevels: number[][] = [
  [0.1, 0.4, 0.7, 0.2, 0.1],
  [0.2, 0.5, 0.8, 0.6, 0.2],
  [0.3, 0.7, 0.9, 0.7, 0.3],
  [0.15, 0.4, 0.6, 0.3, 0.2],
  [0.05, 0.25, 0.4, 0.2, 0.1],
];

const SchedulePreview: React.FC = () => {
  return (
    <section className="space-y-4 rounded-3xl border border-white/10 bg-slate-950/80 p-4 text-xs sm:p-5">
      <div className="flex items-center justify-between gap-2">
        <div>
          <h2 className="text-[12px] font-semibold uppercase tracking-[0.26em] text-slate-300">
            Aperçu des créneaux
          </h2>
          <p className="mt-1 text-[11px] text-slate-400">
            Vue calendrier fictive pour visualiser la pression sur les salles.
          </p>
        </div>
        <span className="rounded-full bg-slate-900/80 px-3 py-1 text-[10px] text-slate-200">
          Semaine simulée
        </span>
      </div>

      <div className="overflow-x-auto">
        <div className="inline-block min-w-full align-middle">
          <div className="rounded-2xl border border-white/5 bg-slate-950/90 p-3">
            <div className="grid grid-cols-[auto,repeat(5,1fr)] gap-1.5 text-[10px] text-slate-400">
              <div />
              {days.map((day) => (
                <div
                  key={day}
                  className="flex items-center justify-center rounded-full bg-slate-900/80 px-2 py-1 text-[10px] text-slate-200"
                >
                  {day}
                </div>
              ))}

              {slots.map((slot, rowIndex) => (
                <React.Fragment key={slot}>
                  <div className="flex items-center pr-2 text-[10px] text-slate-400">{slot}</div>
                  {days.map((day, colIndex) => {
                    const level = heatLevels[rowIndex][colIndex];
                    const intensity = 0.35 + level * 0.65;
                    const bgOpacity = 0.15 + level * 0.6;

                    return (
                      <motion.button
                        key={`${day}-${slot}`}
                        whileHover={{ scale: 1.08, borderColor: 'rgba(56,189,248,0.9)' }}
                        className="flex h-10 items-center justify-center rounded-xl border border-white/5 bg-slate-900/80"
                        style={{
                          boxShadow: `0 0 0 1px rgba(15,23,42,0.9), 0 12px 45px rgba(12,74,110,${intensity})`,
                          backgroundImage:
                            'linear-gradient(135deg, rgba(34,211,238,' +
                            bgOpacity.toString() +
                            '), rgba(16,185,129,' +
                            (bgOpacity * 0.9).toString() +
                            '))',
                        }}
                        type="button"
                      >
                        <span className="text-[9px] font-medium text-slate-950/90">
                          {level > 0.6 ? 'Très demandé' : level > 0.3 ? 'Actif' : 'Libre'}
                        </span>
                      </motion.button>
                    );
                  })}
                </React.Fragment>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between gap-3 text-[10px] text-slate-400">
        <div className="flex items-center gap-2">
          <span className="h-2 w-6 rounded-full bg-gradient-to-r from-emerald-300 via-cyan-300 to-sky-300" />
          <span>Intensité simulée par créneau</span>
        </div>
        <span>Illustration responsive, sans logique de réservation réelle.</span>
      </div>
    </section>
  );
};

export default SchedulePreview;

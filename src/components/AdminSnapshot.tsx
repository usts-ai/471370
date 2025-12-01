import React from 'react';
import { motion } from 'framer-motion';

const reservations = [
  {
    room: 'Studio Skyline A',
    date: '18 mars 2025',
    time: '09:00 &ndash; 12:30',
    status: 'Confirmée',
    odooId: '#R-2084',
  },
  {
    room: 'Salle Horizon B',
    date: '18 mars 2025',
    time: '14:00 &ndash; 17:00',
    status: 'En validation',
    odooId: '#R-2089',
  },
  {
    room: 'Boardroom Azure',
    date: '19 mars 2025',
    time: '10:00 &ndash; 12:00',
    status: 'Prébloquée',
    odooId: '#R-2091',
  },
];

const AdminSnapshot: React.FC = () => {
  return (
    <section className="space-y-4 rounded-3xl border border-white/10 bg-slate-950/80 p-4 text-xs sm:p-5">
      <div className="flex items-center justify-between gap-2">
        <div>
          <h2 className="text-[12px] font-semibold uppercase tracking-[0.26em] text-slate-300">
            Instantané backoffice
          </h2>
          <p className="mt-1 text-[11px] text-slate-400">
            Exemple de tableau de bord pour suivre les réservations générées par le formulaire.
          </p>
        </div>
        <span className="rounded-full bg-emerald-500/10 px-3 py-1 text-[10px] text-emerald-300">
          Vue Odoo réinventée
        </span>
      </div>

      <div className="space-y-3">
        {reservations.map((reservation, index) => (
          <motion.div
            key={reservation.odooId}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.4, delay: index * 0.05 }}
            className="rounded-2xl border border-white/10 bg-slate-900/80 p-3 text-[11px]"
          >
            <div className="flex items-center justify-between gap-2">
              <div className="flex flex-col gap-0.5">
                <span className="font-semibold text-slate-100">{reservation.room}</span>
                <span className="text-slate-400">
                  <span dangerouslySetInnerHTML={{ __html: reservation.time }} />
                  <span className="mx-1">·</span>
                  {reservation.date}
                </span>
              </div>
              <div className="flex flex-col items-end gap-1">
                <span className="rounded-full bg-slate-950/90 px-2 py-0.5 text-[10px] text-slate-300">
                  {reservation.odooId}
                </span>
                <span
                  className="rounded-full px-2 py-0.5 text-[10px] font-medium"
                  style={{
                    backgroundColor:
                      reservation.status === 'Confirmée'
                        ? 'rgba(34,197,94,0.12)'
                        : reservation.status === 'En validation'
                        ? 'rgba(56,189,248,0.12)'
                        : 'rgba(251,191,36,0.12)',
                    color:
                      reservation.status === 'Confirmée'
                        ? 'rgb(74,222,128)'
                        : reservation.status === 'En validation'
                        ? 'rgb(56,189,248)'
                        : 'rgb(250,204,21)',
                  }}
                >
                  {reservation.status}
                </span>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="mt-3 space-y-3 rounded-2xl border border-cyan-500/25 bg-slate-950/90 p-3">
        <div className="flex items-center justify-between text-[11px] text-slate-200">
          <span>Latence moyenne API interne</span>
          <span className="font-semibold text-emerald-300">420 ms</span>
        </div>
        <div className="flex h-2.5 w-full overflow-hidden rounded-full bg-slate-800">
          <span className="h-full w-2/3 bg-gradient-to-r from-emerald-400 via-cyan-400 to-sky-400" />
          <span className="h-full flex-1 bg-slate-700" />
        </div>
        <p className="text-[10px] text-slate-400">
          Courbe fictive pour symboliser la rapidité des échanges entre le formulaire et Odoo.
        </p>
      </div>
    </section>
  );
};

export default AdminSnapshot;

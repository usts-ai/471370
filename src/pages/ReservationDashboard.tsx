import React from 'react';
import type { Variants } from 'framer-motion';
import { motion } from 'framer-motion';
import Header from '../components/Header';
import HeroSection from '../components/HeroSection';
import StatsSection from '../components/StatsSection';
import FlowSection from '../components/FlowSection';
import SchedulePreview from '../components/SchedulePreview';
import AdminSnapshot from '../components/AdminSnapshot';
import Footer from '../components/Footer';

const pageVariants: Variants = {
  initial: { opacity: 0, y: 24 },
  animate: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      ease: [0.22, 1, 0.36, 1] as any,
    },
  },
};

const ReservationDashboard: React.FC = () => {
  return (
    <div className="min-h-screen bg-slate-950 text-white flex flex-col">
      <Header />
      <motion.main
        variants={pageVariants}
        initial="initial"
        animate="animate"
        className="flex-1"
      >
        <div className="relative overflow-hidden">
          <div className="pointer-events-none absolute inset-0 opacity-60">
            <div className="absolute -top-40 -left-32 h-80 w-80 rounded-full bg-[radial-gradient(circle_at_top,_#00C9FF_0,_transparent_60%)] blur-3xl" />
            <div className="absolute top-40 -right-10 h-80 w-80 rounded-full bg-[radial-gradient(circle_at_top,_#92FE9D_0,_transparent_60%)] blur-3xl" />
            <div className="absolute bottom-0 left-1/2 h-72 w-[36rem] -translate-x-1/2 bg-[radial-gradient(circle_at_top,_rgba(124,58,237,0.7)_0,_transparent_60%)] blur-3xl" />
          </div>

          <div className="relative z-10 mx-auto flex max-w-6xl flex-col gap-16 px-4 pb-16 pt-24 md:px-6 lg:px-8 lg:pt-28">
            <HeroSection />
            <StatsSection />
            <FlowSection />
            <div className="grid gap-10 lg:grid-cols-[1.6fr,1.2fr] xl:gap-14">
              <SchedulePreview />
              <AdminSnapshot />
            </div>
          </div>
        </div>
      </motion.main>
      <Footer />
    </div>
  );
};

export default ReservationDashboard;

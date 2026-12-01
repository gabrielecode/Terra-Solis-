import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { STATS } from '../data/estateData';

export const StatsRow: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section className="w-full bg-[#fffffa] pb-12 sm:pb-16">
      <div className="w-full max-w-[1200px] mx-auto px-4 sm:px-8">
        {/* Griglia a 4 colonne (o 2x2 su mobile) con filetti da 1px */}
        <div className="grid grid-cols-2 sm:grid-cols-4 border border-[#ded1c1]/80 rounded-[4px] overflow-hidden bg-white/40">
          {STATS.map((stat, idx) => (
            <motion.div
              key={stat.label}
              initial={{
                opacity: 0,
                y: shouldReduceMotion ? 0 : 15,
              }}
              whileInView={{
                opacity: 1,
                y: 0,
              }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: shouldReduceMotion ? 0.3 : 0.45,
                delay: shouldReduceMotion ? 0 : idx * 0.08, // Stagger di 80ms tra gli elementi, azzerato se reduced motion
                ease: [0.4, 0, 0.2, 1],
              }}
              className={`p-4 flex flex-col justify-between text-left ${
                idx % 2 === 1 ? 'border-l border-[#ded1c1]/80' : ''
              } ${
                idx >= 2 ? 'border-t sm:border-t-0 border-[#ded1c1]/80' : ''
              } ${
                idx === 2 ? 'sm:border-l sm:border-[#ded1c1]/80' : ''
              }`}
            >
              <span className="text-[11.5px] uppercase tracking-[0.14em] font-sans text-[#706441] mb-2 font-medium">
                {stat.label}
              </span>
              <span className="text-[22px] sm:text-[26px] font-sans font-medium text-[#2a2713] tabular-nums tracking-tight">
                {stat.value}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

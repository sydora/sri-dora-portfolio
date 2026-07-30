'use client';

import { motion } from 'framer-motion';
import {
  GraduationCap,
  Lightbulb,
  Briefcase,
  Rocket,
  Sparkles,
} from 'lucide-react';
import { timeline } from '@/data/portfolio';
import SpotlightCard from '@/components/SpotlightCard';
import type { ComponentType } from 'react';

const iconMap: Record<string, ComponentType<{ className?: string }>> = {
  GraduationCap,
  Lightbulb,
  Briefcase,
  Rocket,
  Sparkles,
};

export default function Timeline() {
  return (
    <section id="journey" className="py-24 px-6 overflow-hidden">
      <div className="max-w-4xl mx-auto">
        {/* Section heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-white">
            My Journey
          </h2>
          <div className="section-underline" />
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Center line — left on mobile, center on desktop */}
          <div className="absolute left-5 md:left-1/2 md:-translate-x-px top-0 bottom-0 w-[2px] bg-gradient-to-b from-purple-500/80 via-purple-500/30 to-transparent" />

          {timeline.map((item, i) => {
            const IconComponent = iconMap[item.icon];
            const isEven = i % 2 === 0;

            return (
              <motion.div
                key={item.year}
                initial={{
                  opacity: 0,
                  x: isEven ? -40 : 40,
                }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                viewport={{ once: true, margin: '-50px' }}
                className="relative mb-12 last:mb-0"
              >
                {/* Desktop layout */}
                <div className="hidden md:flex items-center">
                  {/* Left content */}
                  <div className={`w-[calc(50%-32px)] ${isEven ? '' : 'order-3'}`}>
                    {isEven && (
                      <SpotlightCard
                        spotlightColor="rgba(255, 79, 216, 0.15)"
                        className="w-full rounded-2xl border-none"
                      >
                        <div className="glass glass-hover p-5 transition-all duration-300 text-right w-full border-none">
                          <span className="text-purple-400 font-mono text-sm font-semibold">
                            {item.year}
                          </span>
                          <h3 className="text-lg font-semibold text-white mt-1">
                            {item.title}
                          </h3>
                          <p className="text-gray-400 text-sm mt-2 leading-relaxed">
                            {item.description}
                          </p>
                        </div>
                      </SpotlightCard>
                    )}
                  </div>

                  {/* Center node */}
                  <div className="w-16 flex justify-center order-2 z-10">
                    <div className="w-10 h-10 rounded-full bg-purple-500/15 border-2 border-purple-500/50 flex items-center justify-center shadow-[0_0_15px_rgba(168,85,247,0.3)]">
                      {IconComponent && (
                        <IconComponent className="w-4 h-4 text-purple-300" />
                      )}
                    </div>
                  </div>

                  {/* Right content */}
                  <div className={`w-[calc(50%-32px)] ${isEven ? 'order-3' : ''}`}>
                    {!isEven && (
                      <SpotlightCard
                        spotlightColor="rgba(255, 79, 216, 0.15)"
                        className="w-full rounded-2xl border-none"
                      >
                        <div className="glass glass-hover p-5 transition-all duration-300 w-full border-none">
                          <span className="text-purple-400 font-mono text-sm font-semibold">
                            {item.year}
                          </span>
                          <h3 className="text-lg font-semibold text-white mt-1">
                            {item.title}
                          </h3>
                          <p className="text-gray-400 text-sm mt-2 leading-relaxed">
                            {item.description}
                          </p>
                        </div>
                      </SpotlightCard>
                    )}
                  </div>
                </div>

                {/* Mobile layout */}
                <div className="md:hidden flex items-start gap-4">
                  {/* Node */}
                  <div className="relative z-10 flex-shrink-0">
                    <div className="w-10 h-10 rounded-full bg-purple-500/15 border-2 border-purple-500/50 flex items-center justify-center shadow-[0_0_15px_rgba(168,85,247,0.3)]">
                      {IconComponent && (
                        <IconComponent className="w-4 h-4 text-purple-300" />
                      )}
                    </div>
                  </div>

                  {/* Content */}
                  <SpotlightCard
                    spotlightColor="rgba(255, 79, 216, 0.15)"
                    className="flex-1 rounded-2xl border-none"
                  >
                    <div className="glass glass-hover p-5 transition-all duration-300 w-full h-full border-none">
                      <span className="text-purple-400 font-mono text-sm font-semibold">
                        {item.year}
                      </span>
                      <h3 className="text-lg font-semibold text-white mt-1">
                        {item.title}
                      </h3>
                      <p className="text-gray-400 text-sm mt-2 leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </SpotlightCard>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

'use client';

import { motion } from 'framer-motion';
import { Brain, Code, BarChart3, Globe } from 'lucide-react';
import { skills } from '@/data/portfolio';
import SpotlightCard from '@/components/SpotlightCard';
import type { ComponentType } from 'react';

const iconMap: Record<string, ComponentType<{ className?: string }>> = {
  Brain,
  Code,
  BarChart3,
  Globe,
};

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.12 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export default function Skills() {
  return (
    <section id="skills" className="py-24 px-6">
      <div className="max-w-5xl mx-auto">
        {/* Section heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-white">
            Skills & Expertise
          </h2>
          <div className="section-underline" />
        </motion.div>

        {/* Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
          className="grid grid-cols-1 md:grid-cols-2 gap-6"
        >
          {skills.map((skill) => {
            const IconComponent = iconMap[skill.icon];
            return (
              <motion.div
                key={skill.category}
                variants={cardVariants}
                className="h-full"
              >
                <SpotlightCard
                  spotlightColor="rgba(255, 79, 216, 0.15)"
                  className="w-full h-full rounded-2xl border-none"
                >
                  <div className="glass glass-hover p-7 transition-all duration-300 group cursor-default w-full h-full border-none">
                {/* Icon */}
                {IconComponent && (
                  <div className="w-12 h-12 rounded-xl bg-purple-500/15 flex items-center justify-center mb-5 group-hover:bg-purple-500/25 transition-colors duration-300">
                    <IconComponent className="w-6 h-6 text-purple-400" />
                  </div>
                )}

                {/* Category */}
                <h3 className="text-xl font-semibold text-white mb-4">
                  {skill.category}
                </h3>

                {/* Skill tags */}
                <div className="flex flex-wrap gap-2">
                  {skill.items.map((item) => (
                    <span
                      key={item}
                      className="bg-purple-500/10 text-purple-300 px-3 py-1.5 rounded-full text-sm border border-purple-500/15 hover:border-purple-500/40 hover:bg-purple-500/20 transition-all duration-200"
                    >
                      {item}
                    </span>
                  ))}
                </div>
                </div>
              </SpotlightCard>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}

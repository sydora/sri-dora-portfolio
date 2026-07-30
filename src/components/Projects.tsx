'use client';

import { motion } from 'framer-motion';
import { Factory, BrainCircuit, ExternalLink, Github, Terminal, Bot } from 'lucide-react';
import { projects } from '@/data/portfolio';
import SpotlightCard from '@/components/SpotlightCard';
import type { ComponentType } from 'react';

const iconMap: Record<string, ComponentType<{ className?: string }>> = {
  Factory,
  BrainCircuit,
};

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

export default function Projects() {
  return (
    <section id="projects" className="py-24 px-6">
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
            Featured Projects
          </h2>
          <div className="section-underline" />
        </motion.div>

        {/* Project cards */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
          className="grid grid-cols-1 md:grid-cols-2 gap-8"
        >
          {projects.map((project) => {
            const IconComponent = iconMap[project.icon];
            return (
              <motion.div
                key={project.title}
                variants={cardVariants}
                whileHover={{ scale: 1.02, y: -6 }}
                transition={{ type: 'spring', stiffness: 300, damping: 25 }}
                className="h-full"
              >
                <SpotlightCard
                  spotlightColor="rgba(255, 79, 216, 0.15)"
                  className="w-full h-full rounded-2xl border-none"
                >
                  <div className="glass p-8 transition-all duration-300 group cursor-default w-full h-full border-none">
                {/* Top row: icon + status */}
                <div className="flex items-center justify-between mb-5">
                  {IconComponent && (
                    <div className="w-12 h-12 rounded-xl bg-purple-500/15 flex items-center justify-center group-hover:bg-purple-500/25 transition-colors duration-300">
                      <IconComponent className="w-6 h-6 text-purple-400" />
                    </div>
                  )}
                  <span
                    className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium"
                    style={{
                      color: project.statusColor,
                      backgroundColor: `${project.statusColor}15`,
                      border: `1px solid ${project.statusColor}30`,
                    }}
                  >
                    <span
                      className="w-2 h-2 rounded-full"
                      style={{ backgroundColor: project.statusColor }}
                    />
                    {project.status}
                  </span>
                </div>

                {/* Title */}
                <h3 className="text-2xl font-bold text-white mb-3">
                  {project.title}
                </h3>

                {/* Description */}
                <p className="text-gray-400 leading-relaxed mb-5 text-sm">
                  {project.description}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="bg-purple-500/10 text-purple-300 px-3 py-1 rounded-full text-xs border border-purple-500/15"
                    >
                      {tag}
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

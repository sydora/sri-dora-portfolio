'use client';

import { motion } from 'framer-motion';
import { personalInfo } from '@/data/portfolio';
import SpotlightCard from '@/components/SpotlightCard';

const stats = [
  { value: '2', label: 'Active AI Projects' },
  { value: '1', label: 'Industry Internship' },
  { value: 'B.Tech', label: 'AI Student' },
];

export default function About() {
  return (
    <section id="about" className="py-24 px-6">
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
            About Me
          </h2>
          <div className="section-underline" />
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-5 gap-12 items-center">
          {/* Bio */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="md:col-span-3"
          >
            <p className="text-gray-300 text-lg leading-relaxed mb-6">
              {personalInfo.bio}
            </p>
            <p className="text-gray-400 leading-relaxed">
              Currently pursuing my{' '}
              <span className="text-purple-400 font-medium">
                {personalInfo.subtitle}
              </span>{' '}
              at{' '}
              <span className="text-purple-400 font-medium">
                {personalInfo.university}
              </span>
              , I focus on building real-world AI solutions through hands-on
              projects and continuous learning.
            </p>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            viewport={{ once: true }}
            className="md:col-span-2 flex flex-col gap-4"
          >
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.5 + i * 0.1 }}
                viewport={{ once: true }}
              >
                <SpotlightCard
                  spotlightColor="rgba(255, 79, 216, 0.15)"
                  className="w-full h-full rounded-2xl border-none"
                >
                  <div className="glass glass-hover p-6 text-center transition-all duration-300 w-full h-full border-none">
                    <div className="text-3xl font-bold text-purple-400 mb-1">
                      {stat.value}
                    </div>
                    <div className="text-sm text-gray-400">{stat.label}</div>
                  </div>
                </SpotlightCard>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

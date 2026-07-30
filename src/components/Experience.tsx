'use client';

import { motion } from 'framer-motion';
import { experience, certifications } from '@/data/portfolio';
import SpotlightCard from '@/components/SpotlightCard';
import { Award, CheckCircle2, Building2, Calendar, FileText } from 'lucide-react';

export default function Experience() {
  return (
    <section id="experience" className="py-24 px-6">
      <div className="max-w-3xl mx-auto">
        {/* Section heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-white">
            Experience & Certifications
          </h2>
          <div className="section-underline" />
        </motion.div>

        {/* Timeline Experience */}
        <div className="relative mb-16">
          <div className="absolute left-[7px] top-0 bottom-0 w-[2px] bg-gradient-to-b from-purple-500 via-purple-500/40 to-transparent" />

          {experience.map((exp, i) => (
            <motion.div
              key={`${exp.company}-${i}`}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              viewport={{ once: true }}
              className="relative pl-10 mb-10 last:mb-0"
            >
              {/* Timeline dot */}
              <div className="absolute left-0 top-7 w-4 h-4 rounded-full bg-purple-500 border-[3px] border-black shadow-[0_0_12px_rgba(168,85,247,0.5)]" />

              {/* Card */}
              <SpotlightCard
                spotlightColor="rgba(255, 79, 216, 0.15)"
                className="w-full rounded-2xl border-none"
              >
                <div className="glass glass-hover p-7 transition-all duration-300 w-full border-none">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-3">
                    <h3 className="text-xl font-semibold text-white">
                      {exp.role}
                    </h3>
                    <span className="text-xs text-purple-400 font-mono bg-purple-500/10 px-3 py-1 rounded-full w-fit border border-purple-500/20">
                      {exp.period}
                    </span>
                  </div>
                  <p className="text-purple-400/90 text-sm mb-3 font-medium flex items-center gap-1.5">
                    <Building2 className="w-4 h-4 text-purple-400" />
                    {exp.company}
                  </p>
                  <p className="text-gray-400 leading-relaxed mb-4 text-sm">
                    {exp.description}
                  </p>

                  {/* Skills */}
                  <div className="flex flex-wrap gap-2">
                    {exp.skills.map((skill) => (
                      <span
                        key={skill}
                        className="bg-purple-500/10 text-purple-300 px-3 py-1 rounded-full text-xs border border-purple-500/15"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </SpotlightCard>
            </motion.div>
          ))}
        </div>

        {/* Certifications Sub-section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mt-20"
        >
          <div className="flex items-center gap-3 mb-8 justify-center">
            <Award className="w-6 h-6 text-[#ff4fd8]" />
            <h3 className="text-2xl font-bold text-white">
              Official Industrial Certification
            </h3>
          </div>

          {certifications.map((cert) => (
            <SpotlightCard
              key={cert.regNo}
              spotlightColor="rgba(255, 79, 216, 0.2)"
              className="w-full rounded-2xl border border-purple-500/30 bg-gradient-to-br from-purple-950/20 via-black to-purple-900/10"
            >
              <div className="p-8 relative overflow-hidden">
                {/* Verified Badge Header */}
                <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-500/15 text-emerald-400 border border-emerald-500/30">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    Verified Government Enterprise Certificate
                  </span>
                  <span className="text-xs font-mono text-gray-400 bg-white/5 px-2.5 py-1 rounded border border-white/10 flex items-center gap-1">
                    <FileText className="w-3.5 h-3.5 text-purple-400" />
                    Reg No: {cert.regNo}
                  </span>
                </div>

                {/* Title */}
                <h4 className="text-2xl font-bold text-white mb-2">
                  {cert.title}
                </h4>

                {/* Organization */}
                <p className="text-purple-300 font-semibold text-base mb-1">
                  {cert.organization}
                </p>
                <p className="text-gray-400 text-xs mb-4">
                  {cert.issuer} • {cert.department}
                </p>

                {/* Period & Conduct */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-5 p-3.5 rounded-xl bg-purple-900/10 border border-purple-500/15 text-xs text-gray-300">
                  <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4 text-purple-400" />
                    <span><strong className="text-white">Duration:</strong> {cert.period}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                    <span><strong className="text-white">Performance:</strong> {cert.conduct}</span>
                  </div>
                </div>

                {/* Tags */}
                <div className="flex flex-wrap gap-2">
                  {cert.skills.map((skill) => (
                    <span
                      key={skill}
                      className="bg-purple-500/15 text-purple-200 px-3 py-1 rounded-full text-xs border border-purple-500/25 font-medium"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </SpotlightCard>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

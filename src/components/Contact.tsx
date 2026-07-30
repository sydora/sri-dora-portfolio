'use client';

import { motion } from 'framer-motion';
import { Mail } from 'lucide-react';
import SpotlightCard from '@/components/SpotlightCard';
import { FaGithub, FaLinkedin, FaInstagram } from 'react-icons/fa';
import { personalInfo } from '@/data/portfolio';

const contacts = [
  {
    label: 'Email',
    value: personalInfo.email,
    href: `mailto:${personalInfo.email}`,
    icon: Mail,
    displayValue: personalInfo.email,
  },
  {
    label: 'GitHub',
    value: 'sydora',
    href: personalInfo.github,
    icon: FaGithub,
    displayValue: 'github.com/sydora',
  },
  {
    label: 'LinkedIn',
    value: 'Sri Yenumula Dora',
    href: personalInfo.linkedin,
    icon: FaLinkedin,
    displayValue: 'Sri Yenumula Dora',
  },
  {
    label: 'Instagram',
    value: 'star._.boy.__',
    href: personalInfo.instagram,
    icon: FaInstagram,
    displayValue: '@star._.boy.__',
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export default function Contact() {
  return (
    <section id="contact" className="py-24 px-6">
      <div className="max-w-4xl mx-auto">
        {/* Section heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-6"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-white">
            Get In Touch
          </h2>
          <div className="section-underline" />
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
          className="text-gray-400 text-center max-w-lg mx-auto mb-14 leading-relaxed"
        >
          Interested in collaborating or want to learn more about my projects?
          Feel free to reach out — I&apos;d love to connect.
        </motion.p>

        {/* Contact cards */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 gap-6"
        >
          {contacts.map((contact) => {
            const IconComponent = contact.icon;
            return (
              <motion.a
                key={contact.label}
                href={contact.href}
                target={contact.label !== 'Email' ? '_blank' : undefined}
                rel={contact.label !== 'Email' ? 'noopener noreferrer' : undefined}
                variants={cardVariants}
                whileHover={{ scale: 1.03, y: -4 }}
                transition={{ type: 'spring', stiffness: 300, damping: 25 }}
                className="h-full block group"
              >
                <SpotlightCard
                  spotlightColor="rgba(255, 79, 216, 0.15)"
                  className="w-full h-full rounded-2xl border-none"
                >
                <div className="glass glass-hover p-8 text-center transition-all duration-300 w-full h-full border-none">
                <div className="w-14 h-14 rounded-xl bg-purple-500/15 flex items-center justify-center mx-auto mb-5 group-hover:bg-purple-500/25 transition-colors duration-300">
                  <IconComponent className="w-6 h-6 text-purple-400" />
                </div>
                <h3 className="text-white font-semibold mb-2">
                  {contact.label}
                </h3>
                <p className="text-gray-400 text-sm group-hover:text-purple-300 transition-colors duration-300 break-all">
                  {contact.displayValue}
                </p>
                </div>
                </SpotlightCard>
              </motion.a>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}

'use client';

import { motion } from 'framer-motion';
import SkillProgress from './SkillProgress';

const skills = [
  {
    name: 'React',
    level: 95,
    color: 'text-blue-500',
    icon: '⚛️',
  },
  {
    name: 'TypeScript',
    level: 90,
    color: 'text-blue-600',
    icon: '📘',
  },
  {
    name: 'Node.js',
    level: 85,
    color: 'text-green-500',
    icon: '🟢',
  },
  {
    name: 'Next.js',
    level: 92,
    color: 'text-gray-200',
    icon: '▲',
  },
  {
    name: 'GraphQL',
    level: 80,
    color: 'text-pink-500',
    icon: '◈',
  },
  {
    name: 'UI/UX',
    level: 88,
    color: 'text-purple-500',
    icon: '🎨',
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
  },
};

export default function SkillsSection() {
  return (
    <section className="py-20 bg-slate-900/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Technical Skills
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Here are some of the technologies I work with and my proficiency level in each.
            I&apos;m constantly learning and improving my skills.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8"
        >
          {skills.map((skill, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className="flex justify-center"
            >
              <SkillProgress {...skill} />
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-16 text-center"
        >
          <p className="text-gray-400 italic">
            &ldquo;The only way to do great work is to love what you do.&rdquo; - Steve Jobs
          </p>
        </motion.div>
      </div>
    </section>
  );
}
'use client';

import { motion } from 'framer-motion';
import ProjectCard from './ProjectCard';

const projects = [
  {
    title: 'E-commerce Platform',
    description: 'A modern e-commerce platform built with Next.js and Stripe integration',
    image: '/projects/ecommerce.svg',
    tags: ['Next.js', 'TypeScript', 'Stripe', 'Tailwind'],
    link: '#',
  },
  {
    title: 'AI Chat Application',
    description: 'Real-time chat application powered by OpenAI\'s GPT-4',
    image: '/projects/chat.svg',
    tags: ['React', 'WebSocket', 'OpenAI', 'Node.js'],
    link: '#',
  },
  {
    title: 'Portfolio Generator',
    description: 'Dynamic portfolio generator with customizable themes',
    image: '/projects/portfolio.svg',
    tags: ['Vue.js', 'GraphQL', 'Netlify', 'SCSS'],
    link: '#',
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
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

export default function ProjectsGallery() {
  return (
    <section className="py-20 bg-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Featured Projects
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Check out some of my recent work that showcases my passion for building
            innovative and user-friendly web applications.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {projects.map((project, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className="flex"
            >
              <ProjectCard {...project} />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
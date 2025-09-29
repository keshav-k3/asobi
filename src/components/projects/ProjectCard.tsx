'use client';

import { useState, useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import Image from 'next/image';

interface ProjectCardProps {
  title: string;
  description: string;
  image: string;
  tags: string[];
  link: string;
}

export default function ProjectCard({ title, description, image, tags, link }: ProjectCardProps) {
  const [isHovered, setIsHovered] = useState(false);
  
  // Mouse position for 3D effect
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  // Smooth spring animation config
  const springConfig = { damping: 20, stiffness: 300 };
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [10, -10]), springConfig);
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-10, 10]), springConfig);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseXFromCenter = e.clientX - rect.left;
    const mouseYFromCenter = e.clientY - rect.top;
    const xPct = (mouseXFromCenter / width - 0.5);
    const yPct = (mouseYFromCenter / height - 0.5);
    mouseX.set(xPct);
    mouseY.set(yPct);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
    setIsHovered(false);
  };

  return (
    <motion.div
      className="relative group cursor-pointer"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onMouseEnter={() => setIsHovered(true)}
      style={{
        transformStyle: "preserve-3d",
        rotateX,
        rotateY,
      }}
      whileHover={{ scale: 1.05, y: -10 }}
      whileTap={{ scale: 0.98 }}
      transition={{ duration: 0.3, type: "spring", bounce: 0.4 }}
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
    >
      {/* Multiple glowing layers for depth */}
      <motion.div
        className="absolute -inset-4 rounded-2xl bg-gradient-to-r from-purple-600 via-pink-600 to-cyan-600 opacity-0 blur-2xl transition-all duration-700"
        style={{
          opacity: isHovered ? 0.3 : 0,
          scale: isHovered ? 1.1 : 1,
          zIndex: -2,
        }}
      />
      <motion.div
        className="absolute -inset-2 rounded-xl bg-gradient-to-r from-purple-500 to-pink-500 opacity-0 blur-xl transition-all duration-500"
        style={{
          opacity: isHovered ? 0.4 : 0,
          scale: isHovered ? 1.05 : 1,
          zIndex: -1,
        }}
      />
      
      <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-xl overflow-hidden shadow-2xl transform-gpu transition-all duration-300 ease-out border border-slate-700/50 group-hover:border-purple-500/50">
        <div className="relative h-48 overflow-hidden">
          <motion.div
            className="absolute inset-0 bg-gradient-to-br from-purple-600/20 to-pink-600/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-10"
          />
          <Image
            src={image}
            alt={title}
            fill
            className="object-cover transform transition-all duration-700 group-hover:scale-110 group-hover:rotate-1"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-slate-900/50 to-transparent" />
          
          {/* Animated overlay particles */}
          <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
            <div className="absolute top-4 left-4 w-2 h-2 bg-purple-400 rounded-full animate-ping" />
            <div className="absolute top-8 right-6 w-1 h-1 bg-pink-400 rounded-full animate-pulse" />
            <div className="absolute bottom-6 left-8 w-1.5 h-1.5 bg-cyan-400 rounded-full animate-bounce" />
          </div>
        </div>
        
        <div className="p-6 relative">
          <motion.h3 
            className="text-xl font-bold text-white mb-2 group-hover:text-purple-300 transition-colors duration-300"
            whileHover={{ scale: 1.02 }}
          >
            {title}
          </motion.h3>
          <motion.p 
            className="text-gray-300 text-sm mb-4 group-hover:text-gray-200 transition-colors duration-300"
            initial={{ opacity: 0.8 }}
            whileHover={{ opacity: 1 }}
          >
            {description}
          </motion.p>
          
          <div className="flex flex-wrap gap-2 mb-4">
            {tags.map((tag, index) => (
              <motion.span
                key={index}
                className="px-3 py-1 text-xs font-medium bg-gradient-to-r from-purple-600/20 to-pink-600/20 text-purple-300 rounded-full border border-purple-500/30 hover:border-purple-400/50 transition-all duration-300"
                whileHover={{ scale: 1.05, y: -2 }}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.1 }}
              >
                {tag}
              </motion.span>
            ))}
          </div>

          <motion.a
            href={link}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center text-purple-400 hover:text-purple-300 transition-all duration-300 font-medium group/link"
            whileHover={{ x: 8, scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <span className="relative">
              View Project
              <motion.div
                className="absolute -bottom-1 left-0 h-0.5 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full"
                initial={{ width: 0 }}
                whileHover={{ width: "100%" }}
                transition={{ duration: 0.3 }}
              />
            </span>
            <motion.svg
              className="w-4 h-4 ml-2 group-hover/link:translate-x-1 transition-transform duration-300"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              whileHover={{ rotate: 45 }}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 5l7 7-7 7"
              />
            </motion.svg>
          </motion.a>
          
          {/* Animated corner accent */}
          <motion.div
            className="absolute top-0 right-0 w-16 h-16 bg-gradient-to-bl from-purple-500/20 to-transparent rounded-bl-full opacity-0 group-hover:opacity-100 transition-opacity duration-500"
          />
        </div>
      </div>
    </motion.div>
  );
}
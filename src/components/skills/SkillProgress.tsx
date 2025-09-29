'use client';

import { useEffect, useRef } from 'react';
import { motion, useInView, useMotionValue, useSpring, useTransform } from 'framer-motion';

interface SkillProgressProps {
  name: string;
  level: number; // 0 to 100
  color: string;
  icon: string;
}

export default function SkillProgress({ name, level, color, icon }: SkillProgressProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  
  const progress = useMotionValue(0);
  const smoothProgress = useSpring(progress, {
    damping: 30,
    stiffness: 300,
  });

  useEffect(() => {
    if (isInView) {
      progress.set(level);
    }
  }, [isInView, level, progress]);

  const radius = 40;
  const circumference = 2 * Math.PI * radius;
  
  return (
    <motion.div 
      ref={ref} 
      className="flex flex-col items-center p-4 group"
      initial={{ opacity: 0, scale: 0.8, y: 50 }}
      animate={isInView ? { opacity: 1, scale: 1, y: 0 } : {}}
      transition={{ duration: 0.6, type: "spring", bounce: 0.4 }}
      whileHover={{ scale: 1.05, y: -5 }}
    >
      <motion.div 
        className="relative w-32 h-32"
        whileHover={{ rotate: 5 }}
        transition={{ type: "spring", stiffness: 300 }}
      >
        {/* Glowing background */}
        <div className={`absolute inset-0 rounded-full bg-gradient-to-r ${color.replace('text-', 'from-')} to-purple-600 opacity-20 blur-xl group-hover:opacity-40 transition-opacity duration-300`} />
        
        {/* Background circle */}
        <svg
          className="w-full h-full -rotate-90 transform relative z-10"
          viewBox="0 0 100 100"
        >
          <circle
            cx="50"
            cy="50"
            r={radius}
            className="stroke-slate-700/50"
            fill="none"
            strokeWidth="6"
          />
          <motion.circle
            cx="50"
            cy="50"
            r={radius}
            fill="none"
            strokeWidth="6"
            className={`stroke-current ${color} drop-shadow-lg`}
            strokeDasharray={circumference}
            strokeLinecap="round"
            style={{
              strokeDashoffset: useSpring(
                useTransform(smoothProgress, [0, 100], [circumference, 0]),
                {
                  damping: 30,
                  stiffness: 300,
                }
              ),
              filter: "drop-shadow(0 0 8px currentColor)",
            }}
          />
        </svg>
        
        {/* Icon in the center */}
        <motion.div 
          className="absolute inset-0 flex items-center justify-center z-20"
          initial={{ scale: 0 }}
          animate={isInView ? { scale: 1 } : {}}
          transition={{ duration: 0.4, delay: 0.3, type: "spring", bounce: 0.6 }}
          whileHover={{ scale: 1.2, rotate: 10 }}
        >
          <span className="text-3xl filter drop-shadow-lg animate-pulse" dangerouslySetInnerHTML={{ __html: icon }} />
        </motion.div>
        
        {/* Progress percentage in center */}
        <motion.div 
          className="absolute inset-0 flex items-center justify-center z-10"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.5, delay: 0.5 }}
        >
          <span className={`text-xs font-bold ${color} opacity-60 mt-8`}>
            {Math.round(smoothProgress.get())}%
          </span>
        </motion.div>
      </motion.div>
      
      <motion.div 
        className="mt-4 text-center"
        initial={{ opacity: 0, y: 20 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.5, delay: 0.4 }}
      >
        <h3 className="text-lg font-semibold text-white mb-1 group-hover:text-purple-300 transition-colors duration-300">{name}</h3>
        <motion.div 
          className="h-1 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full overflow-hidden"
          initial={{ width: 0 }}
          animate={isInView ? { width: "100%" } : {}}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          <motion.div
            className="h-full bg-white/20 rounded-full"
            initial={{ x: "-100%" }}
            animate={isInView ? { x: "100%" } : {}}
            transition={{ duration: 1.5, delay: 0.8, repeat: Infinity, repeatType: "loop" }}
          />
        </motion.div>
      </motion.div>
    </motion.div>
  );
}
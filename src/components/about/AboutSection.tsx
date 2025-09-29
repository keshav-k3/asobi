'use client';

import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import Image from 'next/image';

export default function AboutSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const y1 = useTransform(scrollYProgress, [0, 1], [0, -100]);
  const y2 = useTransform(scrollYProgress, [0, 1], [0, 100]);
  const rotate = useTransform(scrollYProgress, [0, 1], [0, 360]);

  return (
    <section
      ref={containerRef}
      className="relative min-h-screen bg-gradient-to-br from-slate-900 via-purple-900/10 to-slate-800 py-20 overflow-hidden"
    >
      {/* Enhanced Background Shapes */}
      <motion.div
        className="absolute top-20 left-10 w-64 h-64 bg-gradient-to-r from-purple-600/30 to-pink-600/20 rounded-full blur-3xl animate-pulse"
        style={{ y: y1 }}
      />
      <motion.div
        className="absolute bottom-20 right-10 w-64 h-64 bg-gradient-to-r from-pink-600/30 to-cyan-600/20 rounded-full blur-3xl animate-pulse"
        style={{ y: y2 }}
      />
      <motion.div
        className="absolute top-1/2 left-1/2 w-96 h-96 bg-gradient-to-r from-blue-600/10 to-purple-600/10 rounded-full blur-3xl animate-bounce"
        style={{ y: useTransform(scrollYProgress, [0, 1], [0, -50]), x: useTransform(scrollYProgress, [0, 1], [0, 50]) }}
      />
      
      {/* Floating particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div 
          className="absolute top-1/4 left-1/4 w-2 h-2 bg-purple-400 rounded-full animate-ping"
          animate={{ y: [-20, 20, -20], x: [-10, 10, -10] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div 
          className="absolute top-3/4 right-1/4 w-1 h-1 bg-pink-400 rounded-full animate-pulse"
          animate={{ y: [20, -20, 20], x: [10, -10, 10] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div 
          className="absolute top-1/2 right-1/3 w-1.5 h-1.5 bg-cyan-400 rounded-full animate-bounce"
          animate={{ y: [-15, 15, -15], x: [-5, 5, -5] }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <motion.h2 
            className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-purple-400 via-pink-400 to-cyan-400 bg-clip-text text-transparent mb-4 animate-fadeInUp"
            whileHover={{ scale: 1.05 }}
            transition={{ type: "spring", stiffness: 300 }}
          >
            About Me
          </motion.h2>
          <motion.p 
            className="text-gray-400 max-w-2xl mx-auto animate-fadeInUp animate-delay-200"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            A passionate web developer who loves creating beautiful and functional digital experiences.
          </motion.p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          {/* Left Column - Interactive Card */}
          <motion.div
            className="relative perspective-1000"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            whileHover={{ rotateY: 5, rotateX: 5 }}
          >
            <motion.div 
              className="relative bg-gradient-to-br from-slate-800/60 to-slate-700/40 backdrop-blur-sm rounded-2xl p-8 shadow-2xl border border-purple-500/20 overflow-hidden group"
              whileHover={{ 
                scale: 1.02,
                boxShadow: "0 25px 50px -12px rgba(147, 51, 234, 0.25)"
              }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
            >
              {/* Animated background gradient */}
              <div className="absolute inset-0 bg-gradient-to-r from-purple-600/10 via-pink-600/10 to-cyan-600/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              
              {/* Glowing border effect */}
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-purple-500/20 via-pink-500/20 to-cyan-500/20 opacity-0 group-hover:opacity-100 blur-sm transition-opacity duration-500" />
              
              <motion.div
                className="absolute -top-6 -right-6 w-12 h-12 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center shadow-lg"
                style={{ rotate }}
                whileHover={{ scale: 1.2 }}
                transition={{ type: "spring", stiffness: 400 }}
              >
                <span className="text-2xl animate-bounce">🚀</span>
              </motion.div>

              <motion.h3 
                className="relative text-2xl font-bold text-white mb-4 z-10"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.1 }}
              >
                My Journey
              </motion.h3>
              <motion.p 
                className="relative text-gray-300 mb-6 z-10"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 }}
              >
                With over 5 years of experience in web development, I&apos;ve worked on
                projects ranging from small business websites to large-scale enterprise
                applications. My passion lies in creating intuitive user experiences
                and solving complex problems through clean, efficient code.
              </motion.p>

              <motion.div 
                className="space-y-4 relative z-10"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.3 }}
              >
                {[
                  { icon: "🎓", text: "Computer Science Graduate" },
                  { icon: "💼", text: "Full Stack Developer" },
                  { icon: "🌟", text: "Open Source Contributor" }
                ].map((item, index) => (
                  <motion.div 
                    key={index}
                    className="flex items-center space-x-3 group cursor-pointer"
                    whileHover={{ x: 10, scale: 1.02 }}
                    transition={{ type: "spring", stiffness: 400 }}
                  >
                    <motion.span 
                      className="text-purple-400 text-xl group-hover:scale-125 transition-transform duration-200"
                      whileHover={{ rotate: 360 }}
                      transition={{ duration: 0.5 }}
                    >
                      {item.icon}
                    </motion.span>
                    <span className="text-gray-300 group-hover:text-white transition-colors duration-200">{item.text}</span>
                  </motion.div>
                ))}
              </motion.div>
            </motion.div>
          </motion.div>

          {/* Right Column - Stats and Achievements */}
          <motion.div
            className="space-y-8"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="grid grid-cols-2 gap-6">
              {[
                { label: "Projects", value: "50+", color: "from-purple-400 to-pink-400", bgColor: "from-purple-600/20 to-pink-600/10" },
                { label: "Clients", value: "30+", color: "from-pink-400 to-cyan-400", bgColor: "from-pink-600/20 to-cyan-600/10" },
                { label: "Countries", value: "10+", color: "from-cyan-400 to-blue-400", bgColor: "from-cyan-600/20 to-blue-600/10" },
                { label: "Experience", value: "5+ Years", color: "from-blue-400 to-purple-400", bgColor: "from-blue-600/20 to-purple-600/10" },
              ].map((stat, index) => (
                <motion.div
                  key={index}
                  className={`relative bg-gradient-to-br ${stat.bgColor} backdrop-blur-sm rounded-lg p-6 text-center border border-white/10 overflow-hidden group cursor-pointer`}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  whileHover={{ 
                    scale: 1.05,
                    rotateY: 5,
                    boxShadow: "0 20px 40px -12px rgba(147, 51, 234, 0.3)"
                  }}
                >
                  {/* Animated background */}
                  <div className={`absolute inset-0 bg-gradient-to-r ${stat.bgColor} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
                  
                  {/* Glowing border */}
                  <div className="absolute inset-0 rounded-lg bg-gradient-to-r from-white/20 via-transparent to-white/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  
                  <motion.h4 
                    className={`relative text-3xl font-bold bg-gradient-to-r ${stat.color} bg-clip-text text-transparent mb-2 z-10`}
                    whileHover={{ scale: 1.1 }}
                    transition={{ type: "spring", stiffness: 400 }}
                  >
                    {stat.value}
                  </motion.h4>
                  <p className="relative text-gray-400 group-hover:text-gray-300 transition-colors duration-300 z-10">{stat.label}</p>
                  
                  {/* Floating particles */}
                  <motion.div
                    className="absolute top-2 right-2 w-1 h-1 bg-white/40 rounded-full"
                    animate={{ 
                      scale: [1, 1.5, 1],
                      opacity: [0.4, 1, 0.4]
                    }}
                    transition={{ 
                      duration: 2,
                      repeat: Infinity,
                      delay: index * 0.5
                    }}
                  />
                </motion.div>
              ))}
            </div>

            <motion.div 
              className="relative bg-gradient-to-br from-slate-800/40 to-slate-700/30 backdrop-blur-sm rounded-lg p-6 border border-purple-500/20 overflow-hidden group"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.4 }}
              whileHover={{ 
                boxShadow: "0 20px 40px -12px rgba(147, 51, 234, 0.2)"
              }}
            >
              {/* Animated background */}
              <div className="absolute inset-0 bg-gradient-to-r from-purple-600/5 via-pink-600/5 to-cyan-600/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              
              <motion.h4 
                className="relative text-xl font-semibold bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent mb-4 z-10"
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.5 }}
              >
                Interests
              </motion.h4>
              <div className="relative flex flex-wrap gap-3 z-10">
                {[
                  { text: "Web Development 💻", color: "from-purple-400 to-pink-400", bg: "from-purple-600/20 to-pink-600/10" },
                  { text: "UI/UX Design 🎨", color: "from-pink-400 to-rose-400", bg: "from-pink-600/20 to-rose-600/10" },
                  { text: "Cloud Computing ☁️", color: "from-cyan-400 to-blue-400", bg: "from-cyan-600/20 to-blue-600/10" },
                  { text: "AI & ML 🤖", color: "from-green-400 to-emerald-400", bg: "from-green-600/20 to-emerald-600/10" },
                  { text: "Open Source 🌐", color: "from-blue-400 to-indigo-400", bg: "from-blue-600/20 to-indigo-600/10" },
                  { text: "Tech Writing ✍️", color: "from-orange-400 to-red-400", bg: "from-orange-600/20 to-red-600/10" },
                ].map((interest, index) => (
                  <motion.span
                    key={index}
                    className={`relative px-4 py-2 bg-gradient-to-r ${interest.bg} border border-white/10 rounded-full text-sm cursor-pointer overflow-hidden group/tag`}
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ 
                      duration: 0.4, 
                      delay: 0.6 + index * 0.1,
                      type: "spring",
                      stiffness: 400
                    }}
                    whileHover={{ 
                      scale: 1.05,
                      y: -2,
                      boxShadow: "0 10px 20px -5px rgba(147, 51, 234, 0.3)"
                    }}
                  >
                    {/* Glowing background on hover */}
                    <div className={`absolute inset-0 bg-gradient-to-r ${interest.bg} opacity-0 group-hover/tag:opacity-100 transition-opacity duration-300`} />
                    
                    <span className={`relative bg-gradient-to-r ${interest.color} bg-clip-text text-transparent font-medium z-10`}>
                      {interest.text}
                    </span>
                    
                    {/* Sparkle effect */}
                    <motion.div
                      className="absolute top-1 right-1 w-1 h-1 bg-white/60 rounded-full"
                      animate={{ 
                        scale: [0, 1, 0],
                        opacity: [0, 1, 0]
                      }}
                      transition={{ 
                        duration: 1.5,
                        repeat: Infinity,
                        delay: index * 0.3
                      }}
                    />
                  </motion.span>
                ))}
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
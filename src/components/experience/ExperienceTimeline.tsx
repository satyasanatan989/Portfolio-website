import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Briefcase, Calendar, MapPin, CheckCircle2, ShieldCheck, ChevronDown, ChevronUp } from 'lucide-react';
import { experiences } from '../../data/profile';
import CanvasContainer from '../3d/CanvasContainer';
import CommandLab3D from '../3d/CommandLab3D';

const ExperienceTimeline: React.FC = () => {
  const [expandedIndex, setExpandedIndex] = useState<number | null>(0);

  return (
    <section id="experience" className="py-24 relative overflow-hidden bg-[#040711]">
      {/* 3D Background Backdrop */}
      <div className="absolute inset-0 opacity-20 pointer-events-none">
        <CanvasContainer fallbackType="lab">
          <CommandLab3D />
        </CanvasContainer>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-xs font-mono">
            <Briefcase className="w-3.5 h-3.5" />
            <span>INDUSTRIAL EXPERIENCE TIMELINE</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white font-heading tracking-tight">
            PROFESSIONAL EXPERIENCE
          </h2>
          <p className="text-sm font-mono text-cyan-400">
            Verified Internship Experience — Bikanervala Foods Pvt. Ltd., Hyderabad
          </p>
        </div>

        {/* Timeline Container */}
        <div className="max-w-4xl mx-auto relative">
          {/* Vertical Glowing Timeline Bar */}
          <div className="absolute left-4 sm:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-cyan-500 via-blue-500 to-amber-500 -translate-x-1/2 hidden sm:block" />

          {experiences.map((exp, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative mb-12"
            >
              {/* Timeline Node Icon */}
              <div className="absolute left-4 sm:left-1/2 top-0 -translate-x-1/2 w-10 h-10 rounded-full bg-[#040711] border-2 border-cyan-400 flex items-center justify-center text-cyan-400 shadow-lg shadow-cyan-500/30 z-10 hidden sm:flex">
                <ShieldCheck className="w-5 h-5" />
              </div>

              {/* Experience Card */}
              <div className="sm:w-[calc(50%-2.5rem)] ml-0 sm:ml-auto rounded-2xl bg-[#0a1024]/90 border border-cyan-500/30 p-6 backdrop-blur-xl shadow-xl shadow-cyan-950/40 hover:border-cyan-400/60 transition-all">
                
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className="px-2.5 py-1 rounded-md bg-cyan-500/10 border border-cyan-500/30 text-[11px] font-mono font-bold text-cyan-300">
                    {exp.type}
                  </span>
                  <div className="flex items-center space-x-1 text-xs font-mono text-gray-400">
                    <Calendar className="w-3.5 h-3.5 text-cyan-400" />
                    <span>{exp.period}</span>
                  </div>
                </div>

                {/* Plant Industrial Image Visual */}
                {exp.imageUrl && (
                  <div className="h-36 rounded-xl overflow-hidden border border-white/10 mb-4 relative group/plant bg-black/80">
                    <img
                      src={exp.imageUrl}
                      alt={exp.company}
                      className="w-full h-full object-cover object-center group-hover/plant:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />
                    <div className="absolute bottom-2 left-3 text-[10px] font-mono text-cyan-300 font-semibold flex items-center space-x-1.5">
                      <ShieldCheck className="w-3.5 h-3.5 text-cyan-400" />
                      <span>Bikanervala Processing Line & QA Floor</span>
                    </div>
                  </div>
                )}

                <h3 className="text-xl font-bold text-white font-heading">{exp.title}</h3>
                <div className="text-sm font-semibold text-cyan-400 font-mono mt-0.5">{exp.role}</div>
                
                <div className="flex items-center space-x-2 text-xs text-gray-300 mt-2 font-mono">
                  <span className="font-bold text-white">{exp.company}</span>
                  <span>•</span>
                  <span className="flex items-center text-gray-400">
                    <MapPin className="w-3 h-3 mr-1 text-cyan-400" />
                    {exp.location}
                  </span>
                </div>

                {/* Highlights List */}
                <div className="mt-4 pt-4 border-t border-white/10 space-y-2">
                  <div className="text-xs font-mono font-bold text-cyan-300 tracking-wider">
                    VERIFIED RESPONSIBILITIES & ACHIEVEMENTS:
                  </div>
                  <ul className="space-y-2 text-xs text-gray-300">
                    {exp.highlights.map((highlight, hIdx) => (
                      <li key={hIdx} className="flex items-start space-x-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400 shrink-0 mt-0.5" />
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Expandable Responsibility Breakdown */}
                <button
                  onClick={() => setExpandedIndex(expandedIndex === index ? null : index)}
                  className="w-full mt-4 py-2 border-t border-white/10 flex items-center justify-between text-xs font-mono text-cyan-400 hover:text-cyan-300 transition-colors"
                >
                  <span>{expandedIndex === index ? 'HIDE SYSTEM BREAKDOWN' : 'VIEW SYSTEM BREAKDOWN'}</span>
                  {expandedIndex === index ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                </button>

                {expandedIndex === index && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="mt-3 pt-3 border-t border-white/5 space-y-3"
                  >
                    {exp.responsibilities.map((cat, cIdx) => (
                      <div key={cIdx} className="p-3 rounded-xl bg-white/5 border border-white/10">
                        <div className="text-xs font-bold text-amber-300 font-mono mb-1">{cat.category}</div>
                        <ul className="space-y-1 text-[11px] text-gray-300">
                          {cat.details.map((d, dIdx) => (
                            <li key={dIdx} className="flex items-center space-x-1.5">
                              <span className="w-1 h-1 rounded-full bg-cyan-400" />
                              <span>{d}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </motion.div>
                )}

                {/* Tools & Tech Chips */}
                <div className="mt-4 pt-4 border-t border-white/10 flex flex-wrap gap-1.5">
                  {exp.toolsAndTech.map((tool, tIdx) => (
                    <span
                      key={tIdx}
                      className="px-2 py-0.5 rounded-md bg-cyan-500/10 border border-cyan-500/20 text-[10px] font-mono text-cyan-300"
                    >
                      {tool}
                    </span>
                  ))}
                </div>

              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ExperienceTimeline;

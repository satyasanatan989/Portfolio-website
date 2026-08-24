import React from 'react';
import { motion } from 'framer-motion';
import { Compass, ShieldCheck, CheckCircle2, Award, Briefcase } from 'lucide-react';
import { careerTargets } from '../../data/profile';

const CareerDirection: React.FC = () => {
  return (
    <section className="py-24 relative overflow-hidden bg-[#040711]/90">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-xs font-mono">
            <Compass className="w-3.5 h-3.5" />
            <span>FUTURE TRAJECTORY</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white font-heading tracking-tight">
            WHAT I'M BUILDING TOWARD
          </h2>
          <p className="text-sm font-mono text-cyan-400">
            Target Industry Roles & Professional Alignment
          </p>
        </div>

        {/* 3 Futuristic Career Target Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {careerTargets.map((target, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.15 }}
              className="p-6 rounded-2xl bg-[#0a1024] border border-cyan-500/30 hover:border-cyan-400/60 transition-all flex flex-col justify-between group shadow-xl shadow-cyan-950/20"
            >
              <div>
                {/* Header */}
                <div className="flex items-center justify-between mb-4">
                  <div className="p-2.5 rounded-xl bg-cyan-500/10 text-cyan-400 border border-cyan-500/30">
                    <Briefcase className="w-5 h-5" />
                  </div>
                  <div className="flex items-center space-x-1">
                    {target.workModes.map((mode, mIdx) => (
                      <span key={mIdx} className="px-2 py-0.5 rounded bg-white/5 border border-white/10 text-[9px] font-mono text-cyan-300">
                        {mode}
                      </span>
                    ))}
                  </div>
                </div>

                <h3 className="text-xl font-bold text-white font-heading group-hover:text-cyan-300 transition-colors">
                  {target.role}
                </h3>
                <p className="text-xs text-gray-300 mt-2 leading-relaxed">
                  {target.focus}
                </p>

                {/* Why It Fits */}
                <div className="mt-4 p-3 rounded-xl bg-white/5 border border-white/10 space-y-1">
                  <div className="text-[10px] font-mono text-amber-300 font-bold">WHY IT FITS:</div>
                  <p className="text-[11px] text-gray-300 leading-normal">
                    {target.whyItFits}
                  </p>
                </div>
              </div>

              {/* Skills Applied Chips */}
              <div className="mt-6 pt-4 border-t border-white/10">
                <div className="text-[10px] font-mono text-gray-400 mb-2">APPLIED SKILLS:</div>
                <div className="flex flex-wrap gap-1.5">
                  {target.skillsApplied.map((skill, sIdx) => (
                    <span
                      key={sIdx}
                      className="px-2 py-0.5 rounded bg-cyan-500/10 border border-cyan-500/20 text-[10px] font-mono text-cyan-300"
                    >
                      {skill}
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

export default CareerDirection;

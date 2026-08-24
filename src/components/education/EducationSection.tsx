import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Calendar, MapPin, BookOpen, CheckCircle2, Award } from 'lucide-react';
import { education } from '../../data/profile';

const EducationSection: React.FC = () => {
  return (
    <section className="py-24 relative overflow-hidden bg-[#040711]/70">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/30 text-blue-400 text-xs font-mono">
            <GraduationCap className="w-3.5 h-3.5" />
            <span>ACADEMIC FOUNDATION</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white font-heading tracking-tight">
            EDUCATION & RESEARCH
          </h2>
          <p className="text-sm font-mono text-cyan-400">
            Dr. NTR College of Food Science and Technology (ANGRAU)
          </p>
        </div>

        {/* Education Display Card */}
        <div className="max-w-4xl mx-auto">
          {education.map((edu, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="rounded-2xl bg-gradient-to-br from-[#0a1024] to-[#060b18] border border-cyan-500/30 p-8 backdrop-blur-xl space-y-6 shadow-2xl shadow-cyan-950/40 relative overflow-hidden"
            >
              {/* Header Info */}
              <div className="flex flex-wrap items-start justify-between gap-4 border-b border-white/10 pb-6">
                <div>
                  <div className="flex items-center space-x-2">
                    <GraduationCap className="w-6 h-6 text-cyan-400" />
                    <h3 className="text-2xl font-extrabold text-white font-heading">{edu.degree}</h3>
                  </div>
                  <div className="text-base font-bold text-cyan-300 font-mono mt-1">{edu.institution}</div>
                  <div className="text-sm text-gray-400 font-mono">{edu.university}</div>
                </div>

                <div className="space-y-1 text-right font-mono text-xs text-gray-400">
                  <div className="flex items-center justify-end space-x-1 text-cyan-400 font-bold">
                    <Calendar className="w-3.5 h-3.5" />
                    <span>{edu.period}</span>
                  </div>
                  <div className="flex items-center justify-end space-x-1">
                    <MapPin className="w-3.5 h-3.5" />
                    <span>{edu.location}</span>
                  </div>
                </div>
              </div>

              {/* Curriculum Overview */}
              <div className="space-y-3">
                <div className="text-xs font-mono font-bold text-cyan-300 tracking-wider flex items-center space-x-2">
                  <BookOpen className="w-4 h-4 text-cyan-400" />
                  <span>CURRICULUM & LABORATORY HIGHLIGHTS:</span>
                </div>
                <ul className="space-y-2 text-xs text-gray-300">
                  {edu.details.map((detail, dIdx) => (
                    <li key={dIdx} className="flex items-start space-x-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400 shrink-0 mt-0.5" />
                      <span>{detail}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Academic Projects */}
              <div className="pt-4 border-t border-white/10 space-y-3">
                <div className="text-xs font-mono font-bold text-amber-300 tracking-wider flex items-center space-x-2">
                  <Award className="w-4 h-4 text-amber-400" />
                  <span>ACADEMIC RESEARCH & PROJECT WORK:</span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {edu.projects.map((proj, pIdx) => (
                    <div key={pIdx} className="p-3.5 rounded-xl bg-white/5 border border-white/10 text-xs font-mono text-cyan-300">
                      • {proj}
                    </div>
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

export default EducationSection;

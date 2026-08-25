import React from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, Award, GraduationCap, MapPin, Mail, Linkedin, Cpu, Database, Microscope } from 'lucide-react';
import { personalProfile } from '../../data/profile';

const AboutSection: React.FC = () => {
  return (
    <section id="about" className="py-24 relative overflow-hidden bg-[#040711]/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-xs font-mono">
            <Microscope className="w-3.5 h-3.5" />
            <span>PERSONAL BRAND & SUMMARY</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white font-heading tracking-tight">
            WHO AM I?
          </h2>
          <p className="text-sm font-mono text-cyan-400">
            {personalProfile.subTagline}
          </p>
        </div>

        {/* Profile Card & Story Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Identity Info Card */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-4 rounded-2xl bg-gradient-to-b from-[#0a1024] to-[#060b18] border border-cyan-500/30 p-6 space-y-6 relative overflow-hidden"
          >
            {/* Profile Photo Avatar */}
            <div className="relative group mb-4">
              <div className="w-24 h-24 rounded-2xl overflow-hidden border-2 border-cyan-400/50 shadow-xl shadow-cyan-500/20 relative z-10">
                <img
                  src={personalProfile.profileImageUrl || '/images/profile-portrait.png'}
                  alt={personalProfile.name}
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="absolute -inset-1 rounded-2xl bg-gradient-to-r from-cyan-500 to-blue-500 blur opacity-40 group-hover:opacity-75 transition-opacity" />
            </div>

            <div>
              <h3 className="text-xl font-bold text-white font-heading">{personalProfile.name}</h3>
              <p className="text-xs font-mono text-cyan-300 mt-1 font-semibold">B.Tech Food Technology × QA Executive</p>
              <p className="text-xs font-mono text-gray-400 mt-1">{personalProfile.headline}</p>
            </div>

            <div className="space-y-3 pt-4 border-t border-white/10 text-xs font-mono text-gray-300">
              <div className="flex items-center space-x-2">
                <MapPin className="w-4 h-4 text-cyan-400 shrink-0" />
                <span>{personalProfile.location}</span>
              </div>
              <div className="flex items-center space-x-2">
                <Mail className="w-4 h-4 text-cyan-400 shrink-0" />
                <a href={`mailto:${personalProfile.email}`} className="hover:text-cyan-400 transition-colors">
                  {personalProfile.email}
                </a>
              </div>
              <div className="flex items-center space-x-2">
                <Linkedin className="w-4 h-4 text-cyan-400 shrink-0" />
                <a href={personalProfile.linkedIn} target="_blank" rel="noopener noreferrer" className="hover:text-cyan-400 transition-colors">
                  linkedin.com/in/prabhash7
                </a>
              </div>
            </div>

            <div className="pt-4 border-t border-white/10">
              <div className="text-[11px] font-mono text-cyan-400 mb-2">VERIFIED EDUCATION</div>
              <div className="text-xs font-bold text-white">B.Tech in Food Technology (2022–2026)</div>
              <div className="text-[11px] text-gray-400 mt-1">
                Dr. NTR College of Food Science and Technology (ANGRAU)
              </div>
            </div>
          </motion.div>

          {/* Profile Details & 7 Pillars */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-8 space-y-6"
          >
            {/* Summary Points */}
            <div className="rounded-2xl bg-white/5 border border-white/10 p-6 space-y-4 backdrop-blur-md">
              <h4 className="text-lg font-bold text-white font-heading flex items-center space-x-2">
                <ShieldCheck className="w-5 h-5 text-cyan-400" />
                <span>PROFESSIONAL SUMMARY</span>
              </h4>
              <ul className="space-y-3 text-sm text-gray-300 leading-relaxed">
                {personalProfile.summary.map((point, index) => (
                  <li key={index} className="flex items-start space-x-3">
                    <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 mt-2 shrink-0" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* 7 Integrated Core Competencies */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {[
                { title: 'Food Safety', desc: 'HACCP & FSSAI', icon: ShieldCheck, color: 'text-cyan-400' },
                { title: 'QA / QC', desc: '7 QC Tools & RCA', icon: Award, color: 'text-amber-400' },
                { title: 'Auditing', desc: 'ISO & FSSC 22000', icon: GraduationCap, color: 'text-emerald-400' },
                { title: 'Food Science', desc: 'Milk Quality Testing', icon: Microscope, color: 'text-blue-400' },
                { title: 'Data Analytics', desc: 'Excel & Visualization', icon: Database, color: 'text-purple-400' },
                { title: 'AI Workflows', desc: 'QA Documentation', icon: Cpu, color: 'text-cyan-300' },
                { title: 'Web Development', desc: 'Interactive Dashboards', icon: Cpu, color: 'text-yellow-300' }
              ].map((pillar, idx) => (
                <div
                  key={idx}
                  className="p-4 rounded-xl bg-white/5 border border-white/10 hover:border-cyan-500/40 transition-all group"
                >
                  <pillar.icon className={`w-5 h-5 ${pillar.color} mb-2 group-hover:scale-110 transition-transform`} />
                  <div className="text-xs font-bold text-white">{pillar.title}</div>
                  <div className="text-[10px] font-mono text-gray-400">{pillar.desc}</div>
                </div>
              ))}
            </div>

          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Award, CheckCircle2, ShieldCheck, Filter, FileText } from 'lucide-react';
import { certifications } from '../../data/profile';
import { CertificationItem } from '../../types';

const categories = [
  'All',
  'Food Safety & Quality',
  'FSSAI & Packaging',
  'AI & Productivity',
  'Data Analytics',
  'Professional & Industry'
];

const CertificationsWall: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredCertifications = activeCategory === 'All'
    ? certifications
    : certifications.filter((c) => c.category === activeCategory);

  return (
    <section id="certifications" className="py-24 relative overflow-hidden bg-[#040711]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-mono">
            <Award className="w-3.5 h-3.5" />
            <span>VERIFIED QUALIFICATIONS WALL</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white font-heading tracking-tight">
            CERTIFICATIONS & TRAINING
          </h2>
          <p className="text-sm font-mono text-cyan-400">
            22 Verified Certifications Across Food Safety, FSSAI, Data Analytics & AI
          </p>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-mono transition-all duration-200 ${
                activeCategory === cat
                  ? 'bg-emerald-500 text-black font-bold shadow-lg shadow-emerald-500/20'
                  : 'bg-white/5 text-gray-300 hover:bg-white/10 hover:text-white border border-white/10'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Certificate Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredCertifications.map((cert: CertificationItem, idx: number) => (
            <motion.div
              key={idx}
              layout
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3 }}
              className="p-5 rounded-2xl bg-[#0a1024] border border-cyan-500/20 hover:border-emerald-400/50 transition-all flex flex-col justify-between group shadow-lg shadow-cyan-950/20"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="px-2.5 py-0.5 rounded bg-emerald-500/10 border border-emerald-500/30 text-[10px] font-mono text-emerald-300 font-bold">
                    {cert.category}
                  </span>
                  {cert.badgeUrl ? (
                    <img
                      src={cert.badgeUrl}
                      alt={cert.title}
                      className="w-8 h-8 object-contain rounded-lg border border-emerald-500/30 p-0.5 bg-black/40 group-hover:scale-110 transition-transform"
                    />
                  ) : (
                    <Award className="w-4 h-4 text-emerald-400 opacity-60 group-hover:opacity-100 transition-opacity" />
                  )}
                </div>

                <h3 className="text-sm font-bold text-white font-heading group-hover:text-emerald-300 transition-colors leading-snug">
                  {cert.title}
                </h3>
                <div className="text-xs font-mono text-cyan-400 mt-1">
                  Issued by: {cert.issuer}
                </div>
              </div>

              <div className="mt-4 pt-3 border-t border-white/10 flex items-center justify-between text-[10px] font-mono text-gray-400">
                <span className="flex items-center space-x-1 text-emerald-400 font-semibold">
                  <CheckCircle2 className="w-3 h-3" />
                  <span>{cert.verificationStatus}</span>
                </span>
                <span className="text-gray-500">Details on request</span>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default CertificationsWall;

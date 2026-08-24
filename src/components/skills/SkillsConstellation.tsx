import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, ShieldCheck, CheckCircle2, Award, Info } from 'lucide-react';
import { skills } from '../../data/profile';
import { SkillItem } from '../../types';
import CanvasContainer from '../3d/CanvasContainer';
import SkillsConstellation3D from '../3d/SkillsConstellation3D';

const skillCategories = [
  'All',
  'Food Safety & QA',
  'Food Science',
  'Data Analytics',
  'AI & Technology',
  'Documentation & Auditing'
];

const SkillsConstellation: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [hoveredSkill, setHoveredSkill] = useState<SkillItem | null>(skills[0]);

  const filteredSkills = selectedCategory === 'All'
    ? skills
    : skills.filter((s) => s.category === selectedCategory);

  return (
    <section id="skills" className="py-24 relative overflow-hidden bg-[#040711]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-xs font-mono">
            <Sparkles className="w-3.5 h-3.5" />
            <span>INTERACTIVE COMPETENCY CLUSTER</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white font-heading tracking-tight">
            SKILLS CONSTELLATION
          </h2>
          <p className="text-sm font-mono text-cyan-400">
            Categorized evidence-based competencies without arbitrary percentages
          </p>
        </div>

        {/* Category Selector Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {skillCategories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-mono transition-all duration-200 ${
                selectedCategory === cat
                  ? 'bg-cyan-500 text-black font-bold shadow-lg shadow-cyan-500/20'
                  : 'bg-white/5 text-gray-300 hover:bg-white/10 hover:text-white border border-white/10'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          {/* Left Column: 3D Constellation Scene */}
          <div className="lg:col-span-5 h-[360px] rounded-2xl bg-[#0a1024]/80 border border-cyan-500/30 p-4 relative overflow-hidden backdrop-blur-xl">
            <div className="absolute top-4 left-4 p-2 rounded-lg bg-black/60 border border-white/10 text-[10px] font-mono text-cyan-400 z-10">
              3D COMPETENCY NODE ORBIT
            </div>
            <CanvasContainer fallbackType="hero">
              <SkillsConstellation3D />
            </CanvasContainer>
          </div>

          {/* Right Column: Interactive Skill Nodes & Inspector */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* Skill Nodes Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {filteredSkills.map((skill, idx) => {
                const isHovered = hoveredSkill?.name === skill.name;
                return (
                  <motion.div
                    key={idx}
                    onMouseEnter={() => setHoveredSkill(skill)}
                    whileHover={{ scale: 1.03 }}
                    className={`p-3.5 rounded-xl border cursor-pointer transition-all duration-200 ${
                      isHovered
                        ? 'bg-gradient-to-r from-cyan-950/90 to-[#0a1024] border-cyan-400 shadow-lg shadow-cyan-500/20'
                        : 'bg-white/5 border-white/10 hover:border-cyan-500/40 hover:bg-white/10'
                    }`}
                  >
                    <div className="flex items-center space-x-2">
                      <span className={`w-2 h-2 rounded-full ${isHovered ? 'bg-cyan-400 animate-pulse' : 'bg-cyan-500/50'}`} />
                      <span className="text-xs font-mono font-bold text-white truncate">{skill.name}</span>
                    </div>
                    <div className="text-[9px] font-mono text-cyan-400 mt-1">{skill.category}</div>
                  </motion.div>
                );
              })}
            </div>

            {/* Hover Inspector Card */}
            {hoveredSkill && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="p-5 rounded-2xl bg-[#0a1024] border border-cyan-500/40 backdrop-blur-xl space-y-3"
              >
                <div className="flex items-center justify-between border-b border-white/10 pb-3">
                  <div className="flex items-center space-x-2">
                    <ShieldCheck className="w-5 h-5 text-cyan-400" />
                    <h3 className="text-base font-bold text-white font-heading">{hoveredSkill.name}</h3>
                  </div>
                  <span className="px-2 py-0.5 rounded bg-cyan-500/20 text-[10px] font-mono text-cyan-300">
                    {hoveredSkill.category}
                  </span>
                </div>

                <p className="text-xs text-gray-300 leading-relaxed">
                  {hoveredSkill.description}
                </p>

                <div className="flex flex-wrap gap-1.5 pt-2">
                  {hoveredSkill.tags.map((tag, tIdx) => (
                    <span
                      key={tIdx}
                      className="px-2 py-0.5 rounded bg-white/5 border border-white/10 text-[10px] font-mono text-cyan-400"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
              </motion.div>
            )}

          </div>

        </div>
      </div>
    </section>
  );
};

export default SkillsConstellation;

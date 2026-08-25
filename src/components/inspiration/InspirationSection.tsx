import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Compass, Flame, ShieldAlert, CheckCircle2, Sparkles } from 'lucide-react';
import { inspirations } from '../../data/profile';
import { InspirationItem } from '../../types';

const InspirationSection: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'krishna' | 'shiva' | 'hanuman'>('krishna');

  const activeInspiration = inspirations.find((i) => i.id === activeTab) || inspirations[0];

  return (
    <section id="inspiration" className="py-24 relative overflow-hidden bg-[#040711]/95 border-t border-b border-white/5">
      {/* Ambient Radial Gradient Background */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(0,240,255,0.06)_0,transparent_70%)] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Cinematic Narrative Transition */}
        <div className="text-center max-w-4xl mx-auto mb-16 space-y-4">
          <div className="text-xs font-mono text-cyan-400 tracking-widest uppercase">
            PHILOSOPHICAL PILLARS OF EXCELLENCE
          </div>
          <blockquote className="text-xl sm:text-3xl font-extrabold text-white font-heading tracking-tight leading-snug">
            "SCIENCE BUILDS KNOWLEDGE. <br />
            DISCIPLINE BUILDS MASTERY. <br />
            PURPOSE BUILDS IMPACT."
          </blockquote>
          <p className="text-xs text-gray-400 max-w-2xl mx-auto font-mono">
            Three divine guiding pillars on our Food Tech & Quality Platform — Lord Krishna, Lord Shiva, and Lord Hanuman.
          </p>
        </div>

        {/* Divine Guide Tabs */}
        <div className="flex justify-center gap-3 mb-12">
          {[
            { id: 'krishna', label: 'LORD KRISHNA — STRATEGY PLATFORM', icon: Compass, color: 'text-cyan-400 border-cyan-500/40' },
            { id: 'shiva', label: 'LORD SHIVA — TRANSFORMATION PLATFORM', icon: Flame, color: 'text-blue-400 border-blue-500/40' },
            { id: 'hanuman', label: 'LORD HANUMAN — EXECUTION PLATFORM', icon: ShieldAlert, color: 'text-amber-400 border-amber-500/40' },
          ].map((tab) => {
            const isSelected = activeTab === tab.id;
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as 'krishna' | 'shiva' | 'hanuman')}
                className={`px-5 py-3 rounded-2xl border text-xs font-mono font-bold tracking-wider transition-all duration-300 flex items-center space-x-2 ${
                  isSelected
                    ? 'bg-white/10 text-white border-cyan-400 shadow-lg shadow-cyan-500/20 scale-105'
                    : 'bg-white/5 text-gray-400 hover:text-white border-white/10 hover:border-white/20'
                }`}
              >
                <Icon className={`w-4 h-4 ${tab.color}`} />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Selected Divine Food Tech Platform Showcase */}
        <motion.div
          key={activeInspiration.id}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center rounded-3xl bg-[#0a1024]/90 border border-cyan-500/30 p-8 backdrop-blur-2xl shadow-2xl shadow-cyan-950/40"
        >
          {/* Divine Food Tech Laboratory Platform Display */}
          <div className="lg:col-span-6 h-[400px] rounded-2xl bg-black/80 border border-cyan-500/40 relative overflow-hidden flex flex-col justify-between p-4 shadow-2xl group">
            {/* Header Platform HUD Banner */}
            <div className="flex items-center justify-between z-10 bg-black/70 p-2.5 rounded-xl border border-white/10 backdrop-blur-md">
              <div className="flex items-center space-x-2 text-[11px] font-mono text-cyan-300 font-bold">
                <Sparkles className="w-3.5 h-3.5 text-cyan-400 animate-pulse" />
                <span>FOOD TECH COMMAND PLATFORM :: {activeInspiration.name}</span>
              </div>
              <span className="text-[10px] font-mono text-emerald-400 bg-emerald-950/80 border border-emerald-500/30 px-2 py-0.5 rounded font-semibold">
                SYSTEM ACTIVE
              </span>
            </div>

            {/* Central High-Resolution Divine Image on Food Tech Platform */}
            <div className="absolute inset-0 z-0">
              <img
                src={activeInspiration.artUrl}
                alt={activeInspiration.name}
                className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 opacity-90"
              />
              {/* Radial Cyan/Amber Platform Glow Overlay */}
              <div
                className="absolute inset-0 opacity-40 pointer-events-none transition-all duration-500"
                style={{
                  background: `radial-gradient(circle at center, ${activeInspiration.colors.glow} 0%, rgba(4,7,17,0.85) 75%)`
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0a1024] via-transparent to-black/40" />
            </div>

            {/* Bottom Food Tech HUD Indicators */}
            <div className="relative z-10 grid grid-cols-2 gap-2 text-[10px] font-mono">
              <div className="p-2 rounded-lg bg-black/75 border border-cyan-500/30 backdrop-blur-md text-cyan-300">
                <div className="text-gray-400 text-[9px]">STRATEGIC FOCUS</div>
                <div className="font-bold truncate">{activeInspiration.principle}</div>
              </div>
              <div className="p-2 rounded-lg bg-black/75 border border-amber-500/30 backdrop-blur-md text-amber-300">
                <div className="text-gray-400 text-[9px]">QUALITY METRIC</div>
                <div className="font-bold truncate">CCP & ISO 22000 Ready</div>
              </div>
            </div>
          </div>

          {/* Philosophy & Connection to Food QA */}
          <div className="lg:col-span-6 space-y-6">
            <div>
              <span className="text-xs font-mono font-bold tracking-widest text-cyan-400 block mb-1">
                {activeInspiration.subtitle}
              </span>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-white font-heading">
                {activeInspiration.title}
              </h3>
            </div>

            {/* Core Message Callout */}
            <div className="p-4 rounded-xl bg-gradient-to-r from-cyan-950/60 to-blue-950/60 border border-cyan-500/40">
              <div className="text-xs font-mono text-gray-400 mb-1">CORE PRINCIPLE:</div>
              <div className="text-lg font-bold text-cyan-300 font-heading">"{activeInspiration.message}"</div>
            </div>

            {/* Connection to Food Safety & Quality */}
            <div className="space-y-3">
              <div className="text-xs font-mono font-bold text-amber-300 tracking-wider flex items-center space-x-2">
                <Sparkles className="w-4 h-4 text-amber-400" />
                <span>APPLICATION TO FOOD SAFETY & QUALITY ASSURANCE:</span>
              </div>
              <ul className="space-y-2.5 text-xs text-gray-200">
                {activeInspiration.connectionToQA.map((point, idx) => (
                  <li key={idx} className="flex items-start space-x-2.5">
                    <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-2 text-[10px] font-mono text-gray-400">
              Visual Motif: {activeInspiration.visualMotif}
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
};

export default InspirationSection;

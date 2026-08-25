import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Compass, Flame, ShieldAlert, CheckCircle2, Sparkles, Box, Image as ImageIcon } from 'lucide-react';
import { inspirations } from '../../data/profile';
import { InspirationItem } from '../../types';
import CanvasContainer from '../3d/CanvasContainer';
import KrishnaMotif3D from '../3d/KrishnaMotif3D';
import ShivaMotif3D from '../3d/ShivaMotif3D';
import HanumanMotif3D from '../3d/HanumanMotif3D';

const InspirationSection: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'krishna' | 'shiva' | 'hanuman'>('krishna');
  const [visualMode, setVisualMode] = useState<'3d' | 'art'>('3d');

  const activeInspiration = inspirations.find((i) => i.id === activeTab) || inspirations[0];

  const render3DMotif = (id: string) => {
    switch (id) {
      case 'krishna':
        return <KrishnaMotif3D />;
      case 'shiva':
        return <ShivaMotif3D />;
      case 'hanuman':
        return <HanumanMotif3D />;
      default:
        return <KrishnaMotif3D />;
    }
  };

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
            Three symbolic sources of inspiration guiding professional rigor, decision-making, and quality execution.
          </p>
        </div>

        {/* Avatar Selection Tabs & Visual Mode Toggle */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-12">
          <div className="flex flex-wrap justify-center gap-3">
            {[
              { id: 'krishna', label: 'KRISHNA — STRATEGY', icon: Compass, color: 'text-cyan-400 border-cyan-500/40' },
              { id: 'shiva', label: 'SHIVA — TRANSFORMATION', icon: Flame, color: 'text-blue-400 border-blue-500/40' },
              { id: 'hanuman', label: 'HANUMAN — EXECUTION', icon: ShieldAlert, color: 'text-amber-400 border-amber-500/40' },
            ].map((tab) => {
              const isSelected = activeTab === tab.id;
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as 'krishna' | 'shiva' | 'hanuman')}
                  className={`px-4 py-2.5 rounded-2xl border text-xs font-mono font-bold tracking-wider transition-all duration-300 flex items-center space-x-2 ${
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

          {/* Mode Switcher: 3D Canvas vs Art Image */}
          <div className="inline-flex rounded-xl bg-white/5 p-1 border border-white/10 text-xs font-mono">
            <button
              onClick={() => setVisualMode('3d')}
              className={`px-3 py-1.5 rounded-lg flex items-center space-x-1.5 transition-all ${
                visualMode === '3d'
                  ? 'bg-cyan-500 text-black font-bold'
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              <Box className="w-3.5 h-3.5" />
              <span>3D WebGL</span>
            </button>
            <button
              onClick={() => setVisualMode('art')}
              className={`px-3 py-1.5 rounded-lg flex items-center space-x-1.5 transition-all ${
                visualMode === 'art'
                  ? 'bg-cyan-500 text-black font-bold'
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              <ImageIcon className="w-3.5 h-3.5" />
              <span>Real Artwork</span>
            </button>
          </div>
        </div>

        {/* Selected Avatar Showcase */}
        <motion.div
          key={`${activeInspiration.id}-${visualMode}`}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center rounded-3xl bg-[#0a1024]/90 border border-cyan-500/30 p-8 backdrop-blur-2xl shadow-2xl shadow-cyan-950/40"
        >
          {/* Visual Canvas or Real Artwork */}
          <div className="lg:col-span-6 h-[380px] rounded-2xl bg-black/60 border border-white/10 relative overflow-hidden flex items-center justify-center">
            <div className="absolute top-4 left-4 p-2 rounded-lg bg-black/70 border border-white/10 text-[10px] font-mono text-cyan-300 z-10 backdrop-blur-md">
              MOTIF :: {activeInspiration.name} ({visualMode.toUpperCase()})
            </div>

            {visualMode === '3d' ? (
              <CanvasContainer fallbackType={activeInspiration.id}>
                {render3DMotif(activeInspiration.id)}
              </CanvasContainer>
            ) : (
              <div className="w-full h-full relative">
                <img
                  src={activeInspiration.artUrl}
                  alt={activeInspiration.name}
                  className="w-full h-full object-cover object-center animate-fade-in"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
              </div>
            )}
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

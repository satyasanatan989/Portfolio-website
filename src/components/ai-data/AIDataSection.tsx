import React from 'react';
import { motion } from 'framer-motion';
import { Cpu, Database, Network, Sparkles, Code, FileCode, CheckCircle2 } from 'lucide-react';
import CanvasContainer from '../3d/CanvasContainer';
import DataNetwork3D from '../3d/DataNetwork3D';

const AIDataSection: React.FC = () => {
  return (
    <section className="py-24 relative overflow-hidden bg-[#040711]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/30 text-purple-400 text-xs font-mono">
            <Cpu className="w-3.5 h-3.5" />
            <span>AI × DATA INTELLIGENCE</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white font-heading tracking-tight">
            WHERE FOOD SCIENCE MEETS AI
          </h2>
          <p className="text-sm font-mono text-cyan-400">
            Augmenting quality assurance, risk prediction, and compliance documentation with modern data & AI tools
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          {/* Left Column: 3D Data Network Interactive Viewport */}
          <div className="lg:col-span-6 h-[400px] rounded-2xl bg-[#0a1024]/80 border border-cyan-500/30 p-4 relative overflow-hidden backdrop-blur-xl shadow-2xl shadow-purple-950/30">
            <div className="absolute top-4 left-4 p-2.5 rounded-xl bg-black/60 border border-white/10 text-[10px] font-mono text-cyan-400 z-10 backdrop-blur-md">
              NEURAL DATA MESH :: FOOD TECH × AI
            </div>

            <CanvasContainer fallbackType="network">
              <DataNetwork3D />
            </CanvasContainer>
          </div>

          {/* Right Column: Resume-Backed AI & Data Stack */}
          <div className="lg:col-span-6 space-y-6">
            <div className="p-6 rounded-2xl bg-white/5 border border-white/10 space-y-4 backdrop-blur-md">
              <h3 className="text-xl font-bold text-white font-heading flex items-center space-x-2">
                <Sparkles className="w-5 h-5 text-purple-400" />
                <span>AI-Assisted QA Workflows</span>
              </h3>
              <p className="text-xs text-gray-300 leading-relaxed font-sans">
                Accelerating food safety management documentation (SOPs, HACCP plans, audit prep, RCA summaries) using structured LLM prompt architectures and automated workflow agents.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                {[
                  { name: 'Data Analytics & Cleaning', desc: 'Transforming shop-floor log metrics into structured insights.' },
                  { name: 'Data Storytelling & Viz', desc: 'Executive dashbaords via MS Excel, Tata & Accenture frameworks.' },
                  { name: 'AI Workplace Proficiency', desc: 'Anthropic Claude 101, Google AI & Superhuman AI certified.' },
                  { name: 'AI Agents Fundamentals', desc: 'Hugging Face AI Agents & autonomous documentation tools.' },
                  { name: 'Web Development', desc: 'Building responsive interactive QA command applications.' }
                ].map((skill, idx) => (
                  <div key={idx} className="p-3 rounded-xl bg-white/5 border border-white/10 hover:border-purple-500/40 transition-all">
                    <div className="flex items-center space-x-1.5 text-xs font-bold text-cyan-300">
                      <CheckCircle2 className="w-3.5 h-3.5 text-purple-400 shrink-0" />
                      <span>{skill.name}</span>
                    </div>
                    <div className="text-[10px] text-gray-400 font-mono mt-1">{skill.desc}</div>
                  </div>
                ))}
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
};

export default AIDataSection;

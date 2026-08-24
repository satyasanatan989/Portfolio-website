import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { BarChart3, PieChart, Activity, Layers, CheckSquare, GitPullRequest, TrendingUp, Info } from 'lucide-react';
import { qcTools } from '../../data/profile';
import { QCTool } from '../../types';

const QCToolsInteractive: React.FC = () => {
  const [selectedTool, setSelectedTool] = useState<QCTool>(qcTools[1]); // Default Pareto Chart

  const renderToolVisualization = (tool: QCTool) => {
    switch (tool.demoType) {
      case 'pareto':
        return (
          <div className="space-y-3">
            <div className="flex items-end justify-between h-40 pt-6 px-4 border-b border-white/10 gap-2">
              {[
                { label: 'Sealing Temp', val: 78, color: 'bg-cyan-500' },
                { label: 'Labeling', val: 52, color: 'bg-blue-500' },
                { label: 'Weight Var', val: 24, color: 'bg-purple-500' },
                { label: 'Cap Torque', val: 12, color: 'bg-amber-500' },
                { label: 'Foreign Particle', val: 6, color: 'bg-emerald-500' },
              ].map((item, idx) => (
                <div key={idx} className="flex-1 flex flex-col items-center gap-1 group">
                  <div className="text-[10px] font-mono text-cyan-300 opacity-0 group-hover:opacity-100 transition-opacity">
                    {item.val}%
                  </div>
                  <motion.div
                    initial={{ height: 0 }}
                    animate={{ height: `${item.val * 1.3}px` }}
                    transition={{ duration: 0.5, delay: idx * 0.1 }}
                    className={`w-full rounded-t-md ${item.color} shadow-lg shadow-cyan-500/20`}
                  />
                  <span className="text-[9px] font-mono text-gray-400 truncate w-full text-center">{item.label}</span>
                </div>
              ))}
            </div>
            <div className="text-[10px] font-mono text-amber-300 text-center">
              Cumulative Priority Line: 80% of defects originate from top 2 causes (Sealing Temp & Labeling)
            </div>
          </div>
        );

      case 'fishbone':
        return (
          <div className="p-4 space-y-4 font-mono text-xs">
            <div className="text-center font-bold text-cyan-400 pb-2 border-b border-white/10">
              EFFECT: High Pasteurization Temperature Variation
            </div>
            <div className="grid grid-cols-2 gap-3 text-[10px]">
              <div className="p-2.5 rounded-lg bg-white/5 border border-white/10">
                <div className="text-cyan-300 font-bold">MAN</div>
                <div className="text-gray-400">• Operator shift fatigue</div>
                <div className="text-gray-400">• Manual valve calibration delay</div>
              </div>
              <div className="p-2.5 rounded-lg bg-white/5 border border-white/10">
                <div className="text-cyan-300 font-bold">MACHINE</div>
                <div className="text-gray-400">• Steam valve scaling</div>
                <div className="text-gray-400">• Thermocouple sensor drift</div>
              </div>
              <div className="p-2.5 rounded-lg bg-white/5 border border-white/10">
                <div className="text-cyan-300 font-bold">MATERIAL</div>
                <div className="text-gray-400">• Raw milk inlet temp shift</div>
                <div className="text-gray-400">• Viscosity variation</div>
              </div>
              <div className="p-2.5 rounded-lg bg-white/5 border border-white/10">
                <div className="text-cyan-300 font-bold">METHOD</div>
                <div className="text-gray-400">• Non-standard hold time</div>
                <div className="text-gray-400">• CIP flush timing</div>
              </div>
            </div>
          </div>
        );

      case 'controlchart':
        return (
          <div className="h-44 p-4 flex flex-col justify-between font-mono text-[10px]">
            <div className="flex justify-between text-rose-400 border-b border-dashed border-rose-500/40 pb-1">
              <span>UCL (Upper Control Limit): 88.5°C</span>
              <span>88.5</span>
            </div>
            <div className="flex justify-between text-cyan-400 border-b border-cyan-500/40 py-1">
              <span>MEAN (Target): 85.0°C</span>
              <span>85.0</span>
            </div>
            <div className="flex justify-between text-rose-400 border-t border-dashed border-rose-500/40 pt-1">
              <span>LCL (Lower Control Limit): 81.5°C</span>
              <span>81.5</span>
            </div>
            {/* Simulated Data Points */}
            <div className="flex justify-between items-center px-4 pt-2">
              {[84.8, 85.2, 85.0, 86.1, 84.9, 87.8, 85.1].map((val, i) => (
                <div key={i} className="flex flex-col items-center">
                  <span className={`w-2.5 h-2.5 rounded-full ${val > 87 ? 'bg-rose-500 animate-ping' : 'bg-cyan-400'}`} />
                  <span className="text-[9px] text-gray-400 mt-1">{val}</span>
                </div>
              ))}
            </div>
          </div>
        );

      case 'checksheet':
        return (
          <div className="p-3 space-y-2 font-mono text-xs">
            <div className="grid grid-cols-3 font-bold text-cyan-400 border-b border-white/10 pb-1 text-[10px]">
              <span>DEFECT TYPE</span>
              <span>SHIFT 1</span>
              <span>SHIFT 2</span>
            </div>
            {[
              { type: 'Seal Misalignment', s1: '|||| |', s2: '|||| ||||' },
              { type: 'Underweight Net Volume', s1: '||', s2: '|||' },
              { type: 'Scuffed Container', s1: '||||', s2: '|||| |' },
            ].map((row, i) => (
              <div key={i} className="grid grid-cols-3 text-gray-300 text-[10px] border-b border-white/5 py-1">
                <span>{row.type}</span>
                <span className="text-amber-300 font-bold">{row.s1}</span>
                <span className="text-cyan-300 font-bold">{row.s2}</span>
              </div>
            ))}
          </div>
        );

      case 'histogram':
        return (
          <div className="h-40 flex items-end justify-between px-6 pt-6 border-b border-white/10 gap-1.5">
            {[10, 25, 45, 80, 50, 20, 8].map((height, i) => (
              <div key={i} className="flex-1 bg-gradient-to-t from-cyan-600 to-blue-400 rounded-t-sm" style={{ height: `${height}%` }} />
            ))}
          </div>
        );

      case 'scatter':
        return (
          <div className="h-40 relative border-l border-b border-white/20 p-4">
            {[
              { x: '20%', y: '80%' }, { x: '35%', y: '65%' }, { x: '50%', y: '50%' },
              { x: '65%', y: '35%' }, { x: '80%', y: '20%' }, { x: '40%', y: '60%' }
            ].map((pt, i) => (
              <div key={i} className="absolute w-2.5 h-2.5 rounded-full bg-cyan-400 shadow-md shadow-cyan-400/50" style={{ left: pt.x, bottom: pt.y }} />
            ))}
            <div className="absolute bottom-2 right-2 text-[9px] font-mono text-gray-400">
              Negative Correlation (Temp vs Shelf Life)
            </div>
          </div>
        );

      case 'stratification':
      default:
        return (
          <div className="p-4 space-y-3 font-mono text-xs">
            <div className="text-cyan-400 font-bold border-b border-white/10 pb-1">DATAPOOL STRATIFICATION BY LINE</div>
            <div className="space-y-2 text-[10px]">
              <div className="p-2 rounded bg-cyan-950/40 border border-cyan-500/30 flex justify-between">
                <span>LINE A (Automated Packaging)</span>
                <span className="text-emerald-400 font-bold">0.12% Defect Rate</span>
              </div>
              <div className="p-2 rounded bg-amber-950/40 border border-amber-500/30 flex justify-between">
                <span>LINE B (Legacy Sealing Unit)</span>
                <span className="text-amber-400 font-bold">1.84% Defect Rate</span>
              </div>
            </div>
          </div>
        );
    }
  };

  return (
    <section id="qc-tools" className="py-24 relative overflow-hidden bg-[#040711]/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-mono">
            <BarChart3 className="w-3.5 h-3.5" />
            <span>STATISTICAL QUALITY CONTROL</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white font-heading tracking-tight">
            THE 7 QC TOOLKIT
          </h2>
          <p className="text-sm font-mono text-cyan-400">
            Interactive statistical tools applied for root cause analysis & continuous quality improvement
          </p>
        </div>

        {/* 7 QC Tools Interactive Suite */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Tool Selection Tabs */}
          <div className="lg:col-span-5 space-y-2">
            {qcTools.map((tool) => {
              const isSelected = selectedTool.id === tool.id;
              return (
                <button
                  key={tool.id}
                  onClick={() => setSelectedTool(tool)}
                  className={`w-full p-3.5 rounded-xl border text-left transition-all duration-200 flex items-center justify-between ${
                    isSelected
                      ? 'bg-gradient-to-r from-cyan-950/80 to-[#0a1024] border-cyan-400 text-white shadow-lg shadow-cyan-500/20'
                      : 'bg-white/5 border-white/10 text-gray-300 hover:bg-white/10 hover:border-cyan-500/30'
                  }`}
                >
                  <div className="flex items-center space-x-3">
                    <span className={`w-2 h-2 rounded-full ${isSelected ? 'bg-cyan-400' : 'bg-gray-600'}`} />
                    <span className="text-xs font-mono font-bold">{tool.name}</span>
                  </div>
                  <span className="text-[10px] font-mono text-cyan-400">&rarr;</span>
                </button>
              );
            })}
          </div>

          {/* Interactive Tool Playground */}
          <div className="lg:col-span-7 rounded-2xl bg-[#0a1024] border border-cyan-500/30 p-6 backdrop-blur-xl space-y-6 shadow-2xl shadow-cyan-950/40">
            
            {/* Header */}
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <div>
                <h3 className="text-xl font-bold text-white font-heading">{selectedTool.name}</h3>
                <p className="text-xs font-mono text-cyan-400 mt-0.5">{selectedTool.purpose}</p>
              </div>
              <span className="px-2.5 py-1 rounded bg-amber-500/10 border border-amber-500/30 text-[10px] font-mono text-amber-300">
                7 QC TOOL
              </span>
            </div>

            {/* Simulated Interactive Visualization */}
            <div className="rounded-xl bg-black/70 border border-white/10 p-4 relative overflow-hidden">
              <div className="flex items-center justify-between mb-3 text-[10px] font-mono text-gray-400">
                <span>SIMULATED STATISTICAL OUTPUT</span>
                <span className="text-amber-400 flex items-center gap-1">
                  <Info className="w-3 h-3" /> Illustrative visualization
                </span>
              </div>
              
              {renderToolVisualization(selectedTool)}
            </div>

            {/* QA Application Description */}
            <div className="p-4 rounded-xl bg-white/5 border border-white/10 space-y-2">
              <div className="text-xs font-mono font-bold text-cyan-300">APPLICATION IN FOOD QA:</div>
              <p className="text-xs text-gray-300 leading-relaxed font-sans">
                {selectedTool.applicationInQA}
              </p>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
};

export default QCToolsInteractive;

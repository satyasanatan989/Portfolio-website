import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, AlertTriangle, FileText, CheckSquare, Search, Award, Activity, Lock, RefreshCw, Layers } from 'lucide-react';
import CanvasContainer from '../3d/CanvasContainer';
import CommandLab3D from '../3d/CommandLab3D';

interface CommandSystem {
  id: string;
  name: string;
  code: string;
  status: 'ACTIVE' | 'MONITORED' | 'VERIFIED' | 'COMPLIANT';
  category: string;
  shortDesc: string;
  detailedDesc: string;
  icon: React.ElementType;
  metrics: { label: string; value: string }[];
}

const commandSystems: CommandSystem[] = [
  {
    id: 'ccp',
    name: 'Critical Control Point (CCP)',
    code: 'CCP-MONITOR-01',
    status: 'ACTIVE',
    category: 'Hazard Prevention',
    shortDesc: 'Critical Control Point monitoring and HACCP-based documentation.',
    detailedDesc: 'Real-time monitoring of essential process steps (temperature hold times, pasteurization thresholds, metal detection) where hazard prevention or elimination is critical.',
    icon: Activity,
    metrics: [
      { label: 'Control Status', value: '100% Monitored' },
      { label: 'Log Verification', value: 'HACCP Compliant' }
    ]
  },
  {
    id: 'haccp',
    name: 'HACCP Framework',
    code: 'HACCP-PLAN-V7',
    status: 'VERIFIED',
    category: 'Systemic Food Safety',
    shortDesc: 'Systematic hazard analysis and risk assessment across processing lines.',
    detailedDesc: '7-Principle HACCP system covering hazard analysis, CCP determination, critical limits, monitoring procedures, corrective actions, verification, and record keeping.',
    icon: ShieldCheck,
    metrics: [
      { label: 'Hazard Analysis', value: 'Biological / Chemical / Physical' },
      { label: 'System Standard', value: 'Codex Alimentarius' }
    ]
  },
  {
    id: 'gmp-ghp',
    name: 'GMP & GHP Audit Suite',
    code: 'GMP-GHP-AUDIT',
    status: 'COMPLIANT',
    category: 'Hygiene & Sanitation',
    shortDesc: 'Good Manufacturing Practices & Good Hygiene Practices floor auditing.',
    detailedDesc: 'Daily plant floor inspection checklists evaluating personal hygiene, equipment sanitation, pest control, zoning, water safety, and cross-contamination prevention.',
    icon: CheckSquare,
    metrics: [
      { label: 'Sanitation Check', value: 'Daily Verified' },
      { label: 'Floor Standard', value: 'FSSAI GMP Compliant' }
    ]
  },
  {
    id: 'fssai',
    name: 'FSSAI Compliance Engine',
    code: 'FSSAI-REG-2026',
    status: 'COMPLIANT',
    category: 'Regulatory Standards',
    shortDesc: 'Indian food safety authority regulatory compliance and packaging display.',
    detailedDesc: 'Comprehensive alignment with FSSAI Food Safety and Standards Regulations, FBO responsibilities, statutory labeling mandates, allergen declarations, and license compliance.',
    icon: Lock,
    metrics: [
      { label: 'Regulatory Scope', value: 'FSSAI Regulations' },
      { label: 'Labeling Norms', value: '100% Compliant' }
    ]
  },
  {
    id: 'iso22000',
    name: 'ISO 22000 FSMS',
    code: 'ISO-22000-FSMS',
    status: 'VERIFIED',
    category: 'Management Systems',
    shortDesc: 'Food Safety Management System implementation and internal audit prep.',
    detailedDesc: 'Integration of interactive communication, system management, prerequisite programs (PRPs), and HACCP principles for ISO 22000 certification readiness.',
    icon: Award,
    metrics: [
      { label: 'FSMS Structure', value: 'Plan-Do-Check-Act' },
      { label: 'Auditing Prep', value: 'Internal Auditor Ready' }
    ]
  },
  {
    id: 'fssc22000',
    name: 'FSSC 22000 V7',
    code: 'FSSC-V7-STAND',
    status: 'VERIFIED',
    category: 'GFSI Standard',
    shortDesc: 'GFSI-recognized global food safety scheme audit documentation.',
    detailedDesc: 'FSSC 22000 V7 readiness encompassing ISO 22000 requirements, sector-specific PRPs (ISO/TS 22002-1), food defense, food fraud prevention, and quality control.',
    icon: Layers,
    metrics: [
      { label: 'GFSI Benchmark', value: 'FSSC 22000 V7' },
      { label: 'Defense & Fraud', value: 'Risk-Assessed' }
    ]
  },
  {
    id: 'capa',
    name: 'CAPA System',
    code: 'CAPA-RESOLVE-09',
    status: 'ACTIVE',
    category: 'Corrective Action',
    shortDesc: 'Corrective and preventive action for non-conformities.',
    detailedDesc: 'Closed-loop non-conformity management: immediate containment, root cause identification, corrective action deployment, and effectiveness verification.',
    icon: RefreshCw,
    metrics: [
      { label: 'Closure Rate', value: 'Systematic Tracking' },
      { label: 'Preventive Action', value: 'Standard Operating' }
    ]
  },
  {
    id: 'rca',
    name: 'Root Cause Analysis (RCA)',
    code: 'RCA-DIAG-5W',
    status: 'MONITORED',
    category: 'Problem Solving',
    shortDesc: 'Structured root cause analysis using tools such as 5-Whys and Fishbone.',
    detailedDesc: 'Methodical investigation of operational deviations to identify underlying systemic causes rather than superficial symptoms.',
    icon: Search,
    metrics: [
      { label: 'Primary Tool', value: '5-Whys & Fishbone' },
      { label: 'Focus', value: 'Preventing Recurrence' }
    ]
  },
  {
    id: 'qc7tools',
    name: '7 QC Tools Engine',
    code: '7QC-ANALYTICS',
    status: 'ACTIVE',
    category: 'Statistical Control',
    shortDesc: 'Statistical Quality Control suite for shop floor process optimization.',
    detailedDesc: 'Full deployment of Pareto charts, Fishbone diagrams, Control charts, Check sheets, Histograms, Scatter plots, and Stratification to maintain statistical control.',
    icon: FileText,
    metrics: [
      { label: 'Toolkit Size', value: '7 Core QC Tools' },
      { label: 'Data Source', value: 'Shop Floor Analytics' }
    ]
  }
];

const FoodSafetyCommandCenter: React.FC = () => {
  const [selectedSystem, setSelectedSystem] = useState<CommandSystem>(commandSystems[0]);

  return (
    <section id="command-center" className="py-24 relative overflow-hidden bg-[#040711]">
      {/* Background Radial Glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(0,240,255,0.08)_0,transparent_70%)] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-xs font-mono">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>FUTURISTIC INDUSTRIAL CONTROL ROOM</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white font-heading tracking-tight">
            FOOD SAFETY COMMAND CENTER
          </h2>
          <p className="text-sm font-mono text-cyan-400">
            Real-time quality assurance matrix & compliance surveillance interface
          </p>
        </div>

        {/* Command Center Dashboard Container */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Side: 3D Holographic Monitoring Portal & Active Inspector */}
          <div className="lg:col-span-5 space-y-6">
            <div className="rounded-2xl bg-[#0a1024] border border-cyan-500/30 p-6 backdrop-blur-xl relative overflow-hidden shadow-2xl shadow-cyan-950/50">
              
              {/* Header Status Bar */}
              <div className="flex items-center justify-between border-b border-white/10 pb-4 mb-4">
                <div className="flex items-center space-x-2">
                  <span className="w-3 h-3 rounded-full bg-cyan-400 animate-ping" />
                  <span className="text-xs font-mono font-bold text-cyan-300">LIVE CONTROL ROOM</span>
                </div>
                <span className="px-2 py-0.5 rounded bg-cyan-500/20 text-[10px] font-mono text-cyan-300">
                  {selectedSystem.code}
                </span>
              </div>

              {/* 3D Scene Viewport */}
              <div className="h-64 rounded-xl bg-black/60 border border-white/10 relative overflow-hidden mb-6">
                <CanvasContainer fallbackType="lab">
                  <CommandLab3D />
                </CanvasContainer>
                <div className="absolute bottom-3 left-3 p-2 rounded-lg bg-black/70 border border-white/10 backdrop-blur-md text-[10px] font-mono text-cyan-400">
                  SYSTEM: {selectedSystem.name}
                </div>
              </div>

              {/* Selected System In-Depth View */}
              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <div className="p-3 rounded-xl bg-cyan-500/10 border border-cyan-500/30 text-cyan-400">
                    <selectedSystem.icon className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-white font-heading">{selectedSystem.name}</h3>
                    <span className="text-xs font-mono text-cyan-400">{selectedSystem.category}</span>
                  </div>
                </div>

                <p className="text-xs text-gray-300 leading-relaxed font-sans">
                  {selectedSystem.detailedDesc}
                </p>

                {/* System Metrics Grid */}
                <div className="grid grid-cols-2 gap-3 pt-3 border-t border-white/10">
                  {selectedSystem.metrics.map((metric, idx) => (
                    <div key={idx} className="p-3 rounded-xl bg-white/5 border border-white/10">
                      <div className="text-[10px] font-mono text-gray-400">{metric.label}</div>
                      <div className="text-xs font-bold text-cyan-300 font-mono mt-0.5">{metric.value}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Right Side: Interactive System Matrix Cards */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
            {commandSystems.map((sys) => {
              const isSelected = selectedSystem.id === sys.id;
              const Icon = sys.icon;
              return (
                <motion.div
                  key={sys.id}
                  onClick={() => setSelectedSystem(sys)}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className={`cursor-pointer p-4 rounded-xl border transition-all duration-300 relative overflow-hidden ${
                    isSelected
                      ? 'bg-gradient-to-br from-cyan-950/80 to-[#0a1024] border-cyan-400 shadow-lg shadow-cyan-500/20'
                      : 'bg-white/5 border-white/10 hover:border-cyan-500/40 hover:bg-white/10'
                  }`}
                >
                  <div className="flex items-center justify-between mb-3">
                    <div className={`p-2 rounded-lg ${isSelected ? 'bg-cyan-400 text-black' : 'bg-white/5 text-cyan-400'}`}>
                      <Icon className="w-4 h-4" />
                    </div>
                    <span className={`px-2 py-0.5 rounded text-[9px] font-mono font-bold ${
                      sys.status === 'ACTIVE' ? 'bg-emerald-500/20 text-emerald-300' :
                      sys.status === 'VERIFIED' ? 'bg-cyan-500/20 text-cyan-300' : 'bg-amber-500/20 text-amber-300'
                    }`}>
                      {sys.status}
                    </span>
                  </div>

                  <div className="text-xs font-bold text-white font-heading mb-1">{sys.name}</div>
                  <p className="text-[11px] text-gray-400 line-clamp-2 leading-relaxed">
                    {sys.shortDesc}
                  </p>

                  <div className="mt-3 pt-2 border-t border-white/5 flex items-center justify-between text-[10px] font-mono text-cyan-400">
                    <span>{sys.code}</span>
                    <span>SELECT &rarr;</span>
                  </div>
                </motion.div>
              );
            })}
          </div>

        </div>
      </div>
    </section>
  );
};

export default FoodSafetyCommandCenter;

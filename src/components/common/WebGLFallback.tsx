import React from 'react';
import { ShieldCheck, Cpu, Dna, Compass, Flame, ShieldAlert } from 'lucide-react';

interface WebGLFallbackProps {
  type: 'hero' | 'lab' | 'network' | 'krishna' | 'shiva' | 'hanuman';
}

const WebGLFallback: React.FC<WebGLFallbackProps> = ({ type }) => {
  const getFallbackContent = () => {
    switch (type) {
      case 'hero':
        return {
          icon: <Dna className="w-16 h-16 text-cyan-400 animate-pulse" />,
          title: 'FOOD SCIENCE × MOLECULAR CORE',
          subtitle: 'Interactive Quality Sphere Active (2D High-Performance Mode)',
          glow: 'from-cyan-500/20 to-blue-600/20'
        };
      case 'lab':
        return {
          icon: <ShieldCheck className="w-16 h-16 text-emerald-400 animate-pulse" />,
          title: 'FOOD SAFETY COMMAND CENTER',
          subtitle: 'Real-Time Operational Surveillance Active',
          glow: 'from-emerald-500/20 to-cyan-600/20'
        };
      case 'network':
        return {
          icon: <Cpu className="w-16 h-16 text-purple-400 animate-pulse" />,
          title: 'FOOD SCIENCE × AI NETWORK',
          subtitle: 'Data Flow Protocols Initialized',
          glow: 'from-purple-500/20 to-blue-600/20'
        };
      case 'krishna':
        return {
          icon: <Compass className="w-16 h-16 text-amber-300 animate-pulse" />,
          title: 'STRATEGIC DECISION MATRIX',
          subtitle: 'Krishna — The Strategist (Wisdom & Balance)',
          glow: 'from-blue-600/30 to-amber-500/20'
        };
      case 'shiva':
        return {
          icon: <Flame className="w-16 h-16 text-blue-400 animate-pulse" />,
          title: 'CONTINUOUS IMPROVEMENT CORE',
          subtitle: 'Shiva — The Transformer (Renewal & CAPA)',
          glow: 'from-blue-700/30 to-cyan-500/20'
        };
      case 'hanuman':
        return {
          icon: <ShieldAlert className="w-16 h-16 text-amber-500 animate-pulse" />,
          title: 'RELENTLESS SHOP-FLOOR AUDITING',
          subtitle: 'Hanuman — The Executor (Flawless Execution)',
          glow: 'from-amber-600/30 to-yellow-500/20'
        };
    }
  };

  const content = getFallbackContent();

  return (
    <div className={`w-full h-full min-h-[280px] rounded-2xl bg-gradient-to-br ${content.glow} border border-white/10 backdrop-blur-md flex flex-col items-center justify-center p-6 text-center relative overflow-hidden group`}>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(0,240,255,0.1)_0,transparent_70%)] pointer-events-none" />
      <div className="p-4 rounded-full bg-white/5 border border-white/10 mb-4 group-hover:scale-110 transition-transform duration-300">
        {content.icon}
      </div>
      <h3 className="text-xl font-bold tracking-wider text-white font-heading mb-1">{content.title}</h3>
      <p className="text-xs text-gray-400 font-mono">{content.subtitle}</p>
    </div>
  );
};

export default WebGLFallback;

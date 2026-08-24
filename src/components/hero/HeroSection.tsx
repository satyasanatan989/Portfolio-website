import React from 'react';
import { motion } from 'framer-motion';
import { Download, ChevronRight, MessageSquare, ShieldCheck, Sparkles, Database } from 'lucide-react';
import { personalProfile } from '../../data/profile';
import CanvasContainer from '../3d/CanvasContainer';
import HeroQualitySphere from '../3d/HeroQualitySphere';

const HeroSection: React.FC = () => {
  return (
    <section id="hero" className="relative min-h-screen pt-28 pb-16 flex items-center justify-center overflow-hidden">
      {/* Dark Futuristic Laboratory Background Overlay */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(0,240,255,0.15)_0,rgba(4,7,17,0.95)_70%)] pointer-events-none" />
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#0a1024_1px,transparent_1px),linear-gradient(to_bottom,#0a1024_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-20 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left Column: Text & Personal Brand */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="lg:col-span-7 text-left space-y-6"
        >
          {/* Status Badge */}
          <div className="inline-flex items-center space-x-2 px-3 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-xs font-mono tracking-wider">
            <ShieldCheck className="w-4 h-4 animate-pulse" />
            <span>FOOD SAFETY & QA × AI × DATA ANALYTICS</span>
          </div>

          {/* Primary Name */}
          <h1 className="text-4xl sm:text-6xl xl:text-7xl font-extrabold tracking-tight text-white font-heading leading-none">
            PRABHASH <br />
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 via-blue-500 to-amber-300">
              KUMAR
            </span>
          </h1>

          {/* Professional Headline */}
          <p className="text-lg sm:text-xl font-semibold text-gray-200 font-sans tracking-wide">
            Food Technology Graduate{' '}
            <span className="text-cyan-400 mx-1 font-mono">|</span> Food Safety & QA{' '}
            <span className="text-cyan-400 mx-1 font-mono">×</span> AI{' '}
            <span className="text-cyan-400 mx-1 font-mono">×</span> Data Analytics
          </p>

          {/* Core Philosophy Statement */}
          <p className="text-sm sm:text-base text-gray-400 max-w-2xl leading-relaxed">
            "Building safer food systems through science, quality, data and technology."
          </p>

          {/* Position Tagline */}
          <div className="p-4 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-md max-w-xl">
            <p className="text-xs font-mono text-cyan-300">
              {personalProfile.positioningStatement}
            </p>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-wrap gap-4 pt-2">
            <a
              href="#projects"
              className="px-6 py-3.5 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-black font-mono font-bold text-xs tracking-wider flex items-center space-x-2 shadow-lg shadow-cyan-500/25 transition-all hover:scale-105"
            >
              <span>EXPLORE MY WORK</span>
              <ChevronRight className="w-4 h-4" />
            </a>

            <a
              href={personalProfile.resumePath}
              download="Prabhash-Kumar-Resume.pdf"
              className="px-6 py-3.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/15 text-white font-mono font-semibold text-xs tracking-wider flex items-center space-x-2 transition-all hover:border-cyan-400/50"
            >
              <Download className="w-4 h-4 text-cyan-400" />
              <span>DOWNLOAD RESUME</span>
            </a>

            <a
              href="#contact"
              className="px-5 py-3.5 rounded-xl border border-cyan-500/30 text-cyan-400 hover:bg-cyan-500/10 font-mono text-xs tracking-wider flex items-center space-x-2 transition-all"
            >
              <MessageSquare className="w-4 h-4" />
              <span>LET'S CONNECT</span>
            </a>
          </div>

          {/* Micro Evidence Pills */}
          <div className="pt-4 grid grid-cols-3 gap-3 max-w-lg border-t border-white/10">
            <div className="text-left">
              <div className="text-xs font-mono text-gray-400">Internship</div>
              <div className="text-xs font-bold text-cyan-300">Bikanervala Hyderabad</div>
            </div>
            <div className="text-left">
              <div className="text-xs font-mono text-gray-400">Specialization</div>
              <div className="text-xs font-bold text-amber-300">CCP & 7 QC Tools</div>
            </div>
            <div className="text-left">
              <div className="text-xs font-mono text-gray-400">Education</div>
              <div className="text-xs font-bold text-blue-300">B.Tech Food Tech</div>
            </div>
          </div>
        </motion.div>

        {/* Right Column: Interactive 3D Transparent Quality Sphere */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="lg:col-span-5 h-[420px] sm:h-[480px] relative flex items-center justify-center"
        >
          <div className="w-full h-full relative">
            <CanvasContainer fallbackType="hero">
              <HeroQualitySphere />
            </CanvasContainer>

            {/* Floating Quality Indicator Cards around 3D Sphere */}
            <div className="absolute top-4 right-2 p-2.5 rounded-xl bg-black/60 border border-cyan-500/30 backdrop-blur-md text-[10px] font-mono text-cyan-300 flex items-center space-x-2 pointer-events-none animate-float">
              <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
              <span>Optek-17 Milk Analyzer</span>
            </div>

            <div className="absolute bottom-6 left-2 p-2.5 rounded-xl bg-black/60 border border-amber-500/30 backdrop-blur-md text-[10px] font-mono text-amber-300 flex items-center space-x-2 pointer-events-none">
              <Database className="w-3.5 h-3.5 text-amber-400" />
              <span>HACCP & FSSAI Standards</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;

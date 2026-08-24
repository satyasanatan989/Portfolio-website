import React from 'react';
import { ShieldCheck, Linkedin, Mail, ArrowUp } from 'lucide-react';
import { personalProfile } from '../../data/profile';

const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#02040a] border-t border-white/10 py-12 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 flex flex-col md:flex-row items-center justify-between gap-6">
        
        {/* Brand & Headline */}
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <div>
            <span className="text-sm font-extrabold text-white font-heading block">
              PRABHASH KUMAR
            </span>
            <span className="text-[10px] font-mono text-cyan-400 block">
              Food Technology × Food Safety × AI × Data
            </span>
          </div>
        </div>

        {/* Verified Social & Email Links */}
        <div className="flex items-center space-x-4">
          <a
            href={personalProfile.linkedIn}
            target="_blank"
            rel="noopener noreferrer"
            className="p-2.5 rounded-xl bg-white/5 hover:bg-cyan-500/20 border border-white/10 hover:border-cyan-400 text-gray-300 hover:text-cyan-300 transition-all"
            title="LinkedIn Profile"
          >
            <Linkedin className="w-4 h-4" />
          </a>
          <a
            href={`mailto:${personalProfile.email}`}
            className="p-2.5 rounded-xl bg-white/5 hover:bg-cyan-500/20 border border-white/10 hover:border-cyan-400 text-gray-300 hover:text-cyan-300 transition-all"
            title="Send Email"
          >
            <Mail className="w-4 h-4" />
          </a>
          <button
            onClick={scrollToTop}
            className="p-2.5 rounded-xl bg-white/5 hover:bg-cyan-500/20 border border-white/10 hover:border-cyan-400 text-gray-300 hover:text-cyan-300 transition-all flex items-center space-x-1 text-xs font-mono"
            title="Back to top"
          >
            <ArrowUp className="w-4 h-4" />
            <span className="hidden sm:inline">TOP</span>
          </button>
        </div>

      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8 pt-6 border-t border-white/5 text-center text-xs font-mono text-gray-500">
        © {new Date().getFullYear()} Prabhash Kumar. All Rights Reserved. Traditional Food Science Meets Modern Technology.
      </div>
    </footer>
  );
};

export default Footer;

import React, { useState, useEffect } from 'react';
import { Download, Menu, X, ShieldCheck } from 'lucide-react';
import { personalProfile } from '../../data/profile';
import AudioToggle from './AudioToggle';

interface NavbarProps {
  isPlayingAudio: boolean;
  onToggleAudio: () => void;
}

const navItems = [
  { label: 'HOME', href: '#hero' },
  { label: 'ABOUT', href: '#about' },
  { label: 'EXPERIENCE', href: '#experience' },
  { label: 'COMMAND CENTER', href: '#command-center' },
  { label: 'QC TOOLS', href: '#qc-tools' },
  { label: 'SKILLS', href: '#skills' },
  { label: 'PROJECTS', href: '#projects' },
  { label: 'INSPIRATION', href: '#inspiration' },
  { label: 'CONTACT', href: '#contact' },
];

const Navbar: React.FC<NavbarProps> = ({ isPlayingAudio, onToggleAudio }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        isScrolled
          ? 'bg-[#040711]/85 backdrop-blur-md border-b border-cyan-500/20 py-3 shadow-lg shadow-cyan-950/20'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Brand Logo */}
        <a href="#hero" className="flex items-center space-x-3 group">
          <div className="w-10 h-10 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400 group-hover:border-cyan-400 group-hover:bg-cyan-500/20 transition-all">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <div>
            <span className="text-sm font-extrabold tracking-wider text-white font-heading block">
              PRABHASH KUMAR
            </span>
            <span className="text-[10px] font-mono text-cyan-400 tracking-wider block">
              FOOD TECH × QA × AI
            </span>
          </div>
        </a>

        {/* Desktop Navigation Links */}
        <nav className="hidden lg:flex items-center space-x-1 xl:space-x-2">
          {navItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="px-3 py-1.5 text-xs font-mono tracking-wider text-gray-300 hover:text-cyan-400 hover:bg-white/5 rounded-lg transition-all"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Actions & Resume Button */}
        <div className="hidden sm:flex items-center space-x-3">
          <AudioToggle isPlaying={isPlayingAudio} onToggle={onToggleAudio} />
          <a
            href={personalProfile.resumePath}
            download="Prabhash-Kumar-Resume.pdf"
            className="flex items-center space-x-2 px-4 py-2 text-xs font-mono font-bold tracking-wider text-black bg-cyan-400 hover:bg-cyan-300 rounded-xl transition-all shadow-md shadow-cyan-500/20 hover:shadow-cyan-400/40"
          >
            <Download className="w-3.5 h-3.5" />
            <span>RESUME</span>
          </a>
        </div>

        {/* Mobile Menu Controls */}
        <div className="flex lg:hidden items-center space-x-2">
          <AudioToggle isPlaying={isPlayingAudio} onToggle={onToggleAudio} />
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 text-gray-300 hover:text-white rounded-lg bg-white/5 border border-white/10"
            aria-label="Toggle Navigation Menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6 text-cyan-400" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#040711]/95 backdrop-blur-xl border-b border-cyan-500/30 px-4 pt-4 pb-6 space-y-3">
          {navItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-2 text-sm font-mono text-gray-200 hover:text-cyan-400 hover:bg-white/5 rounded-lg"
            >
              {item.label}
            </a>
          ))}
          <a
            href={personalProfile.resumePath}
            download="Prabhash-Kumar-Resume.pdf"
            className="flex items-center justify-center space-x-2 w-full px-4 py-2.5 text-xs font-mono font-bold text-black bg-cyan-400 hover:bg-cyan-300 rounded-xl mt-4"
          >
            <Download className="w-4 h-4" />
            <span>DOWNLOAD RESUME</span>
          </a>
        </div>
      )}
    </header>
  );
};

export default Navbar;

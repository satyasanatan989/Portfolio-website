import React from 'react';
import { Volume2, VolumeX } from 'lucide-react';

interface AudioToggleProps {
  isPlaying: boolean;
  onToggle: () => void;
}

const AudioToggle: React.FC<AudioToggleProps> = ({ isPlaying, onToggle }) => {
  return (
    <button
      onClick={onToggle}
      className={`p-2 rounded-xl border transition-all flex items-center space-x-1.5 ${
        isPlaying
          ? 'bg-cyan-500/20 border-cyan-400 text-cyan-300 shadow-md shadow-cyan-500/20'
          : 'bg-white/5 border-white/10 text-gray-400 hover:text-white'
      }`}
      title={isPlaying ? 'Mute Ambient Sound' : 'Play Subtle Ambient Ambiance'}
    >
      {isPlaying ? (
        <>
          <Volume2 className="w-4 h-4 text-cyan-400 animate-pulse" />
          <span className="text-[10px] font-mono tracking-wider text-cyan-400 hidden md:inline">AUDIO ON</span>
        </>
      ) : (
        <>
          <VolumeX className="w-4 h-4" />
          <span className="text-[10px] font-mono tracking-wider text-gray-400 hidden md:inline">MUTED</span>
        </>
      )}
    </button>
  );
};

export default AudioToggle;

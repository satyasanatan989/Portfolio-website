import React from 'react';

// Declaration for custom Google <model-viewer> HTML element
declare global {
  namespace JSX {
    interface IntrinsicElements {
      'model-viewer': React.DetailedHTMLProps<
        React.HTMLAttributes<HTMLElement> & {
          src?: string;
          alt?: string;
          'auto-rotate'?: boolean | string;
          'camera-controls'?: boolean | string;
          'shadow-intensity'?: string;
          'exposure'?: string;
          'environment-image'?: string;
          'poster'?: string;
          'loading'?: 'auto' | 'lazy' | 'eager';
          'ar'?: boolean | string;
          'ar-modes'?: string;
          style?: React.CSSProperties;
        },
        HTMLElement
      >;
    }
  }
}

interface GoogleModelViewerProps {
  src?: string;
  alt?: string;
  poster?: string;
  autoRotate?: boolean;
  cameraControls?: boolean;
  className?: string;
}

export const GoogleModelViewer: React.FC<GoogleModelViewerProps> = ({
  src,
  alt = '3D Element from Google',
  poster,
  autoRotate = true,
  cameraControls = true,
  className = 'w-full h-full min-h-[300px]',
}) => {
  return (
    <div className={`relative flex items-center justify-center overflow-hidden rounded-2xl ${className}`}>
      {src ? (
        <model-viewer
          src={src}
          alt={alt}
          poster={poster}
          auto-rotate={autoRotate ? 'true' : undefined}
          camera-controls={cameraControls ? 'true' : undefined}
          shadow-intensity="1.5"
          exposure="1.2"
          loading="lazy"
          style={{ width: '100%', height: '100%', backgroundColor: 'transparent' }}
        />
      ) : (
        <div className="w-full h-full flex flex-col items-center justify-center p-6 bg-gradient-to-b from-cyan-950/30 to-black/80 rounded-2xl border border-cyan-500/30">
          <div className="w-12 h-12 rounded-full border-2 border-cyan-400 border-t-transparent animate-spin mb-3" />
          <span className="text-xs font-mono text-cyan-300 font-bold">GOOGLE 3D MODEL VIEWER</span>
          <span className="text-[10px] font-mono text-gray-400 mt-1">Interactive WebGL Orbit Controls Active</span>
        </div>
      )}
    </div>
  );
};

export default GoogleModelViewer;

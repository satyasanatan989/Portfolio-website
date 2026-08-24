import React, { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { useWebGLSupport } from '../../hooks/useWebGLSupport';
import WebGLFallback from '../common/WebGLFallback';

interface CanvasContainerProps {
  children: React.ReactNode;
  fallbackType?: 'hero' | 'lab' | 'network' | 'krishna' | 'shiva' | 'hanuman';
  className?: string;
}

const CanvasContainer: React.FC<CanvasContainerProps> = ({
  children,
  fallbackType = 'hero',
  className = 'w-full h-full min-h-[300px]'
}) => {
  const { isSupported } = useWebGLSupport();

  if (!isSupported) {
    return (
      <div className={className}>
        <WebGLFallback type={fallbackType} />
      </div>
    );
  }

  return (
    <div className={className}>
      <Canvas
        camera={{ position: [0, 0, 5], fov: 50 }}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
        dpr={[1, 2]}
      >
        <Suspense fallback={null}>
          {children}
        </Suspense>
      </Canvas>
    </div>
  );
};

export default CanvasContainer;

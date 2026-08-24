import { useState, useEffect } from 'react';

export const useWebGLSupport = () => {
  const [isSupported, setIsSupported] = useState<boolean>(true);
  const [isLowPerformance, setIsLowPerformance] = useState<boolean>(false);

  useEffect(() => {
    try {
      const canvas = document.createElement('canvas');
      const gl = canvas.getContext('webgl') || canvas.getContext('experimental-webgl');
      
      if (!gl) {
        setIsSupported(false);
        return;
      }

      // Check mobile / low performance specs
      const isMobileDevice = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
      const hardwareConcurrency = navigator.hardwareConcurrency || 4;

      if (isMobileDevice || hardwareConcurrency <= 2) {
        setIsLowPerformance(true);
      } else {
        setIsLowPerformance(false);
      }
    } catch {
      setIsSupported(false);
    }
  }, []);

  return { isSupported, isLowPerformance };
};

"use client";

import { useEffect, useState, useRef } from "react";
import Image from "next/image";

interface LoaderProps {
  isLoading: boolean;
  onLoadingComplete: () => void;
}

const Loader = ({ isLoading, onLoadingComplete }: LoaderProps) => {
  const [animateToNav, setAnimateToNav] = useState(false);
  const [navPosition, setNavPosition] = useState({ x: 0, y: 0, scale: 0.5 });
  const [logoSize, setLogoSize] = useState({ width: 300, height: 80 });
  const loaderRef = useRef<HTMLDivElement>(null);
  
  // Detect screen size and adjust logo dimensions
  useEffect(() => {
    const updateDimensions = () => {
      // Responsive logo sizing
      if (window.innerWidth < 640) { // mobile
        setLogoSize({ width: 200, height: 53 });
      } else if (window.innerWidth < 1024) { // tablet
        setLogoSize({ width: 250, height: 67 });
      } else { // desktop
        setLogoSize({ width: 300, height: 80 });
      }
    };
    
    updateDimensions();
    window.addEventListener('resize', updateDimensions);
    
    return () => {
      window.removeEventListener('resize', updateDimensions);
    };
  }, []);
  
  // Calculate exact position for navbar logo
  useEffect(() => {
    const calculateExactPosition = () => {
      // Get the navbar logo element
      const navbarLogo = document.querySelector('header img') as HTMLImageElement;
      const loaderElement = loaderRef.current;
      
      if (navbarLogo && loaderElement) {
        // Get positions and dimensions
        const navRect = navbarLogo.getBoundingClientRect();
        const loaderRect = loaderElement.getBoundingClientRect();
        
        // Calculate center points
        const navCenterX = navRect.left + navRect.width / 2;
        const navCenterY = navRect.top + navRect.height / 2;
        const loaderCenterX = loaderRect.left + loaderRect.width / 2;
        const loaderCenterY = loaderRect.top + loaderRect.height / 2;
        
        // Calculate translation needed (in pixels)
        const translateX = navCenterX - loaderCenterX;
        const translateY = navCenterY - loaderCenterY;
        
        // Calculate scale factor (navbar logo width / loader logo width)
        const scaleFactor = navRect.width / loaderRect.width;
        
        setNavPosition({
          x: translateX,
          y: translateY,
          scale: scaleFactor
        });
      }
    };
    
    // Calculate position after a short delay to ensure all elements are rendered
    const timer = setTimeout(calculateExactPosition, 100);
    
    window.addEventListener('resize', calculateExactPosition);
    
    return () => {
      clearTimeout(timer);
      window.removeEventListener('resize', calculateExactPosition);
    };
  }, []);
  
  useEffect(() => {
    if (!isLoading) {
      // Start animation to navbar position
      setAnimateToNav(true);
      
      // After animation completes, call onLoadingComplete
      const timer = setTimeout(() => {
        onLoadingComplete();
      }, 1200);
      
      return () => clearTimeout(timer);
    }
  }, [isLoading, onLoadingComplete]);

  return (
    <div className={`fixed inset-0 z-50 flex items-center justify-center bg-black transition-opacity duration-1000 ${
      animateToNav ? 'opacity-0' : 'opacity-100'
    }`}>
      <div 
        ref={loaderRef}
        className="transition-all duration-1000 ease-in-out"
        style={{
          transform: animateToNav 
            ? `translate(${navPosition.x}px, ${navPosition.y}px) scale(${navPosition.scale})` 
            : 'scale(1)'
        }}
      >
        <Image
          src="/footerLogo.svg"
          alt="Eagle Marketing Logo"
          width={logoSize.width}
          height={logoSize.height}
          className="object-contain"
          priority
        />
      </div>
    </div>
  );
};

export default Loader;

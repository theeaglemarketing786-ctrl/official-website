"use client";

import { useState, useEffect } from "react";
import Loader from "./Loader";

interface LoaderWrapperProps {
  children: React.ReactNode;
}

export default function LoaderWrapper({ children }: LoaderWrapperProps) {
  const [loading, setLoading] = useState(true);
  const [showLoader, setShowLoader] = useState(true);
  
  useEffect(() => {
    // Check if document is already complete
    if (document.readyState === 'complete') {
      setLoading(false);
      return;
    }
    
    // Function to handle when the page is fully loaded
    const handleLoad = () => {
      // Small delay to ensure all resources and images are rendered
      setTimeout(() => {
        setLoading(false);
      }, 300);
    };

    // Add event listener for page load completion
    window.addEventListener('load', handleLoad);
    
    // Fallback timer in case load event doesn't fire properly
    const fallbackTimer = setTimeout(() => {
      setLoading(false);
    }, 5000); // Maximum wait time: 5 seconds
    
    // Cleanup function
    return () => {
      window.removeEventListener('load', handleLoad);
      clearTimeout(fallbackTimer);
    };
  }, []);
  
  const handleLoadingComplete = () => {
    setShowLoader(false);
  };
  
  return (
    <>
      {showLoader && (
        <Loader isLoading={loading} onLoadingComplete={handleLoadingComplete} />
      )}
      {children}
    </>
  );
}

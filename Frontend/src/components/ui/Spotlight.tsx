import React from "react";

interface SpotlightProps {
  position?: "top-left" | "top-right" | "bottom-left" | "bottom-right" | "center";
  intensity?: "low" | "medium" | "high";
  color?: string;
  className?: string;
}

export default function Spotlight({
  position = "top-left",
  intensity = "medium",
  color = "white",
  className = "",
}: SpotlightProps) {
  // Position classes
  const positionClasses = {
    "top-left": {
      main: "top-20 -left-20",
      secondary: "top-10 -left-10",
      accent: "top-10 left-0"
    },
    "top-right": {
      main: "top-20 -right-20",
      secondary: "top-10 -right-10",
      accent: "top-10 right-0"
    },
    "bottom-left": {
      main: "bottom-20 -left-20",
      secondary: "bottom-10 -left-10",
      accent: "bottom-10 left-0"
    },
    "bottom-right": {
      main: "bottom-20 -right-20",
      secondary: "bottom-10 -right-10",
      accent: "bottom-10 right-0"
    },
    "center": {
      main: "top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2",
      secondary: "top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2",
      accent: "top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
    }
  };

  // Intensity classes
  const intensityClasses = {
    "low": {
      main: "opacity-3 blur-2xl",
      secondary: "opacity-5 blur-xl",
      accent: "opacity-8 blur-lg"
    },
    "medium": {
      main: "opacity-5 blur-3xl",
      secondary: "opacity-10 blur-2xl",
      accent: "opacity-15 blur-xl"
    },
    "high": {
      main: "opacity-10 blur-3xl",
      secondary: "opacity-15 blur-2xl",
      accent: "opacity-20 blur-xl"
    }
  };

  // Size classes - modified for vertical oval shape
  const sizeClasses = {
    main: "w-60 h-[24rem] md:w-72 md:h-[28rem] lg:w-80 lg:h-[32rem]",
    secondary: "w-32 h-64 md:w-36 md:h-72 lg:w-40 lg:h-80",
    accent: "w-16 h-40 md:w-20 md:h-48 lg:w-24 lg:h-56"
  };

  return (
    <>
      <div className={`absolute  ${positionClasses[position].main} ${sizeClasses.main} rounded-full ${color === "white" ? "bg-white" : `bg-${color}`} ${intensityClasses[intensity].main} ${className}`}></div>
      <div className={`absolute  ${positionClasses[position].secondary} ${sizeClasses.secondary} rounded-full ${color === "white" ? "bg-white" : `bg-${color}`} ${intensityClasses[intensity].secondary} ${className}`}></div>
      <div className={`absolute  ${positionClasses[position].accent} ${sizeClasses.accent} rounded-full ${color === "white" ? "bg-white" : `bg-${color}`} ${intensityClasses[intensity].accent} ${className}`}></div>
    </>
  );
}

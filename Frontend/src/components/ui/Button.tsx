import React from "react";

interface ButtonProps {
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "outline" | "ghost" | "white";
  size?: "sm" | "md" | "lg";
  className?: string;
  onClick?: () => void;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
  fullWidth?: boolean;
}

export default function Button({
  children,
  variant = "primary",
  size = "md",
  className = "",
  onClick,
  type = "button",
  disabled = false,
  fullWidth = false,
}: ButtonProps) {
  // Base styles
  const baseStyles = "font-medium rounded transition-all duration-200 inline-flex items-center justify-center";
  
  // Size styles
  const sizeStyles = {
    sm: "px-3 py-1.5 text-sm",
    md: "px-4 py-2 text-base",
    lg: "px-6 py-3 text-lg",
  };
  
  // Variant styles - with a new "white" variant for the CTA in HowWeWork
  const variantStyles = {
    primary: "bg-[#808080] text-white hover:bg-[#606060] focus:ring-2 focus:ring-[#A0A0A0] focus:ring-opacity-50",
    secondary: "bg-black text-white hover:bg-white hover:text-black focus:ring-2 focus:ring-black focus:ring-opacity-70",
    outline: "bg-transparent border border-white text-white hover:bg-white/10 focus:ring-2 focus:ring-white focus:ring-opacity-50",
    ghost: "bg-transparent text-white hover:bg-white/10 focus:ring-2 focus:ring-white focus:ring-opacity-50",
    white: "bg-white text-blue-600 hover:bg-blue-50 focus:ring-2 focus:ring-white focus:ring-opacity-50 shadow-md",
  };

  // Additional styles
  const disabledStyles = disabled ? "opacity-50 cursor-not-allowed" : "cursor-pointer";
  const widthStyles = fullWidth ? "w-full" : "";

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`${baseStyles} ${sizeStyles[size]} ${variantStyles[variant]} ${disabledStyles} ${widthStyles} ${className}`}
    >
      {children}
    </button>
  );
}

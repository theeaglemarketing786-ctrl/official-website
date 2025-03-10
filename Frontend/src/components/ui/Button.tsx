"use client";

import React, { forwardRef } from "react";
import { cn } from "@/lib/utils";
import { useRouter } from "next/navigation";

type ButtonVariant = "primary" | "secondary" | "outline" | "white" | "ghost" | "amber"; // Added amber variant
type ButtonSize = "xs" | "sm" | "md" | "lg" | "xl";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  children: React.ReactNode;
  className?: string;
  isLoading?: boolean;
  isWhatsappButton?: boolean;
  to?: string; // New prop for page redirection
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ variant = "primary", size = "md", children, className, disabled, isLoading, isWhatsappButton, to, type = "button", onClick, ...props }, ref) => {
    const router = useRouter();
    const baseStyles = "font-medium rounded transition-all duration-200 inline-flex items-center justify-center";
    
    const variantStyles: Record<ButtonVariant, string> = {
      primary: "bg-gradient-to-r from-blue-400 to-blue-600 hover:opacity-90 text-white",
      secondary: "bg-black text-white hover:bg-white hover:text-black focus:ring-2 focus:ring-black focus:ring-opacity-70",
      outline: "bg-transparent border border-white text-white hover:bg-white/10 focus:ring-2 focus:ring-white focus:ring-opacity-50",
      ghost: "bg-transparent text-white hover:bg-white/10 focus:ring-2 focus:ring-white focus:ring-opacity-50",
      white: "bg-white text-blue-600 hover:bg-blue-50 focus:ring-2 focus:ring-white focus:ring-opacity-50 shadow-md",
      amber: "bg-amber-500 hover:bg-amber-600 text-black focus:ring-2 focus:ring-amber-400 focus:ring-opacity-50" // Added amber variant
    };
    
    const sizeStyles: Record<ButtonSize, string> = {
      xs: "text-xs px-2 py-1",
      sm: "text-sm px-3 py-1.5",
      md: "px-4 py-2",
      lg: "text-lg px-5 py-2.5",
      xl: "text-xl px-6 py-3"
    };
    
    const disabledStyles = disabled || isLoading ? "opacity-50 cursor-not-allowed" : "";
    
    const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
      if (isWhatsappButton) {
        e.preventDefault();
        const whatsappNumber = "+918421371281";
        const whatsappUrl = `https://wa.me/${whatsappNumber.replace(/[^0-9]/g, '')}`;
        window.open(whatsappUrl, '_blank');
      } else if (to) {
        e.preventDefault();
        router.push(to);
      }
      
      if (onClick) {
        onClick(e);
      }
    };

    return (
      <button
        ref={ref}
        type={type}
        disabled={disabled || isLoading}
        className={cn(baseStyles, variantStyles[variant], sizeStyles[size], disabledStyles, className)}
        onClick={handleClick}
        {...props}
      >
        {isLoading ? (
          <>
            <span className="mr-2">
              <svg className="animate-spin h-4 w-4 text-current" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
            </span>
            Loading...
          </>
        ) : (
          <>{children}</>
        )}
      </button>
    );
  }
);

Button.displayName = "Button";

export default Button;

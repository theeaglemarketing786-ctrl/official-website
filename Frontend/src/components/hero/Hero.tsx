"use client";

import Image from "next/image";
// import Spotlight from "@/components/ui/Spotlight";
import { MonitorSmartphone, Search, PenTool, BarChart3, Mail, Megaphone } from "lucide-react";
import { memo } from "react";
import { motion } from "framer-motion";
import { BookCallButton } from "@/components/ui/BookCallModal";

// Memoize the marketing icons to optimize re-renders
const MarketingIcons = memo(() => {
  const marketingIcons = [
    { name: "Social Media", icon: MonitorSmartphone },
    { name: "SEO", icon: Search },
    { name: "Content", icon: PenTool },
    { name: "Analytics", icon: BarChart3 },
    { name: "Email", icon: Mail },
    { name: "Advertising", icon: Megaphone },
  ];

  const fadeIn = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  const iconHover = {
    rest: { scale: 1 },
    hover: { scale: 1.1 }
  };

  return (
    <div className="grid grid-cols-3 md:grid-cols-6 gap-2 sm:gap-4 md:gap-8">
      {marketingIcons.map((item, index) => {
        const IconComponent = item.icon;
        return (
          <motion.div 
            key={index} 
            variants={fadeIn}
            whileHover="hover"
            initial="rest"
            animate="rest"
            className="flex flex-col items-center"
          >
            <motion.div 
              variants={iconHover}
              className="bg-gray-800 p-2 sm:p-3 md:p-4 rounded-full mb-1 sm:mb-2"
            >
              <IconComponent className="w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 lg:w-10 lg:h-10" />
            </motion.div>
            <p className="text-xs md:text-sm text-center">{item.name}</p>
          </motion.div>
        );
      })}
    </div>
  );
});

MarketingIcons.displayName = "MarketingIcons";

export default function Hero() {
  // Animation variants
  const fadeIn = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  const staggerChildren = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  return (
    <div className="container mx-auto px-4 sm:px-6 md:px-16 py-4 bg-black w-full relative overflow-hidden">
      {/* Using the Spotlight component */}
      {/* <Spotlight position="top-left" intensity="medium" color="white" /> */}
      
      {/* Top Section with Tagline and Book Call */}
      <div className="flex py-4 flex-col sm:flex-row justify-between items-center sm:items-start gap-6 sm:gap-0 relative z-10">
        {/* Tagline */}
        <motion.div 
          initial="hidden"
          animate="visible"
          variants={fadeIn}
          transition={{ duration: 0.8 }}
          className="text-2xl mt-4 sm:text-3xl md:text-5xl lg:text-6xl max-w-xs sm:max-w-sm md:max-w-md text-center sm:text-left"
        >
          Your Partner In Growth 
        </motion.div>
        
        {/* Book Call Section */}
        <motion.div 
          initial="hidden"
          animate="visible"
          variants={fadeIn}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="flex flex-col items-center sm:items-start gap-2 md:gap-4 sm:p-3 md:p-4"
        >
          <p className="text-sm md:text-base">Ready to transform your business?</p>
          
          {/* Pass animation props directly to BookCallButton */}
          <BookCallButton 
            animate={{ 
              scale: [1, 1.05, 1]
            }}
            transition={{ 
              repeat: Infinity, 
              duration: 2,
              ease: "easeInOut" 
            }}
            text="BOOK A FREE CALL"
          />
        </motion.div>
      </div>
      
      {/* Hero Image with directly attached Banner */}
      <div className="relative">
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="w-full"
        >
          {/* Combined image and banner container */}
          <div className="w-full rounded-2xl overflow-hidden">
            {/* Image container without bottom rounding */}
            <div className="w-full relative">
              <Image 
                src="/hero.png" 
                alt="Eagle Marketing Hero" 
                width={1920}
                height={1080}
                className="w-full object-contain"
                priority
              />
            </div>
            
            {/* Email Marketing Banner - Directly attached to image */}
            <motion.div 
              initial={{ x: -100, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ duration: 1, delay: 0.5 }}
              className="w-full text-black bg-[#999089] text-center py-2 sm:py-3 px-2 sm:px-4 font-medium tracking-wider text-xs sm:text-sm md:text-base"
            >
              +++ Email Marketing Agency Based in India +++
            </motion.div>
          </div>
        </motion.div>
      </div>
      
      {/* Marketing Icons Section - Using memoized component */}
      <motion.div 
        variants={staggerChildren}
        initial="hidden"
        animate="visible"
        className="container mx-auto px-4 sm:px-6 py-6 md:py-8 relative z-10"
      >
        <MarketingIcons />
      </motion.div>
    </div>
  );
}

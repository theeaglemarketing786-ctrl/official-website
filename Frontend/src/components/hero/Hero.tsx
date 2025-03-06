import Image from "next/image";
import Button from "@/components/ui/Button";
import Spotlight from "@/components/ui/Spotlight";
import { MonitorSmartphone, Search, PenTool, BarChart3, Mail, Megaphone } from "lucide-react";

export default function Hero() {
  // Marketing icons data using Lucide React icons
  const marketingIcons = [
    { name: "Social Media", icon: MonitorSmartphone },
    { name: "SEO", icon: Search },
    { name: "Content", icon: PenTool },
    { name: "Analytics", icon: BarChart3 },
    { name: "Email", icon: Mail },
    { name: "Advertising", icon: Megaphone },
  ];

  return (
    <div className="bg-[#110101] w-full relative overflow-hidden">
      {/* Using the Spotlight component */}
      <Spotlight position="top-left" intensity="medium" color="white" />
      
      {/* Top Section with Tagline and Book Call */}
      <div className="container  mx-auto px-4 sm:px-6 md:px-16 py-4 flex flex-col sm:flex-row justify-between items-center sm:items-start gap-6 sm:gap-0 relative z-10">
        {/* Tagline */}
        <div className="text-2xl sm:text-3xl md:text-5xl lg:text-6xl  max-w-xs sm:max-w-sm md:max-w-md text-center sm:text-left">
          Eagle Agency Tagline 
        </div>
        
        {/* Book Call Section */}
        <div className="flex flex-col items-center sm:items-start gap-2 md:gap-4 sm:p-3 md:p-4">
          <p className="text-sm md:text-base">Ready to transform your business?</p>
          <Button variant="primary" size="sm">Book a Call</Button>
        </div>
      </div>
      
      {/* Hero Image with directly attached Banner */}
      <div className="container mx-auto px-4 sm:px-6 md:px-10 relative z-10">
        <div className="w-full">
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
            <div className="w-full text-black bg-[#999089] text-center py-2 sm:py-3 px-2 sm:px-4 font-medium tracking-wider text-xs sm:text-sm md:text-base">
              +++ Email Marketing Agency Based in India +++
            </div>
          </div>
        </div>
      </div>
      
      {/* Marketing Icons Section */}
      <div className="container mx-auto px-4 sm:px-6 py-6 md:py-8 relative z-10">
        <div className="grid grid-cols-3 md:grid-cols-6 gap-2 sm:gap-4 md:gap-8">
          {marketingIcons.map((item, index) => {
            const IconComponent = item.icon;
            return (
              <div key={index} className="flex flex-col items-center">
                <div className="bg-gray-800 p-2 sm:p-3 md:p-4 rounded-full mb-1 sm:mb-2">
                  <IconComponent className="w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 lg:w-10 lg:h-10" />
                </div>
                <p className="text-xs md:text-sm text-center">{item.name}</p>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

"use client"; // Add this directive to make it a Client Component

import Image from "next/image";
import Button from "@/components/ui/Button";

interface ContactCTASectionProps {
  title?: string;
  subtitle?: string;
  buttonText?: string;
  onButtonClick?: () => void;
  className?: string;
}

export default function ContactCTASection({
  title = "Ready to transform your marketing strategy?",
  subtitle = "Let us help you reach your target audience and drive real business results.",
  buttonText = "Get in Touch",
  onButtonClick = () => {},
  className = ""
}: ContactCTASectionProps) {
  return (
    <section className={`py-8 sm:py-12 md:py-16 px-4 sm:px-6 md:px-8 ${className}`}>
      <div className="container mx-auto bg-[#F2FF93] rounded-3xl overflow-hidden">
        <div className="px-6 sm:px-8 md:px-12 lg:px-16 py-10  ">
          {/* Ring image aligned with content */}
          <div className="mb-8 sm:mb-10 md:mb-16 lg:mb-20">
            <Image
              src="/ring.png"
              alt="Decorative ring"
              width={150}
              height={150}
              className="w-16 h-16 sm:w-20 sm:h-20 md:w-24 md:h-24 lg:w-28 lg:h-28 object-contain"
            />
          </div>
          
          {/* Main content area */}
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 md:gap-10">
            {/* Text content */}
            <div className="max-w-3xl">
              <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-black mb-4 sm:mb-5 md:mb-6">
                {title}
              </h2>
              <p className="text-base sm:text-lg md:text-xl text-black/80">
                {subtitle}
              </p>
            </div>
            
            {/* Button - aligned to the bottom */}
            <div className="flex md:flex-shrink-0 mt-4 md:mt-0">
              <Button 
                variant="secondary" 
                size="lg" 
                onClick={onButtonClick}
                className="shadow-lg hover:shadow-xl transition-shadow w-full md:w-auto"
              >
                {buttonText}
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

"use client";

import { AnimatedTestimonials } from "@/components/ui/animated-testimonials";

interface TestimonialSectionProps {
  title?: string;
  subtitle?: string;
  autoplay?: boolean;
  className?: string;
}

  // Dummy testimonial data
  const testimonials = [
    {
      quote: "Eagle Marketing transformed our business with their email campaigns. We saw a 40% increase in engagement within just two months!",
      name: "Sarah Johnson",
      designation: "Marketing Director, TechCorp",
      src: "https://avatar.iran.liara.run/public/46",
    },
    {
      quote: "Their strategic approach and attention to detail helped us reach our target audience effectively. Highly recommended for any business.",
      name: "Michael Chen",
      designation: "CEO, GrowthStartup",
      src: "https://avatar.iran.liara.run/public/58",
    },
    {
      quote: "The team at Eagle Marketing truly understands how to craft compelling email campaigns that convert. Our ROI has never been better.",
      name: "Jessica Williams",
      designation: "Sales Manager, RetailBrand",
      src: "https://avatar.iran.liara.run/public/40",
    },
  ];

export default function TestimonialSection({
  title = "What Our Clients Say",
  subtitle = "Hear from businesses we've helped succeed",
  autoplay = true,
}: TestimonialSectionProps) {
  return (
    <section className={`py-10 sm:py-12 md:py-16 px-4 sm:px-6 lg:px-8 mx-auto  bg-black`}>
      {/* Section header */}
      <div className="text-center mb-8 sm:mb-10 md:mb-12">
        <h2 className="text-2xl sm:text-3xl font-bold mb-2 md:mb-3">{title}</h2>
        <p className="text-base sm:text-lg md:text-xl text-gray-400 max-w-xl mx-auto">{subtitle}</p>
      </div>
      
      {/* Container for the testimonial component */}
      <div className="max-w-6xl mx-auto bg-black/30 rounded-xl sm:rounded-2xl backdrop-blur-sm">
        <AnimatedTestimonials testimonials={testimonials} autoplay={autoplay} />
      </div>
      
      {/* Optional testimonial indicators/dots */}
      <div className="flex justify-center gap-2 mt-6">
        {testimonials.map((_, index) => (
          <div 
            key={index} 
            className={`h-2 w-2 rounded-full transition-colors duration-300 ${
              index === 0 ? "bg-white" : "bg-gray-600"
            }`}
          />
        ))}
      </div>
    </section>
  );
}

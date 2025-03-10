
import Hero from "@/components/hero/Hero";
import ServiceSection from "@/components/sections/ServiceSection";
import WhySection from "@/components/sections/WhySection";
import HowWeWork from "@/components/sections/HowWeWork";
import TestimonialSection from "@/components/sections/TestimonialSection";
import ContactCTASection from "@/components/sections/ContactCTASection";
import { Mail } from "lucide-react";

export default function Home() {

  return (
    < >
      <Hero />
      
      <ServiceSection 
        tagline="OUR SERVICES"
        title="Strategic Email Marketing Solutions"
        description="We help businesses connect with their audience through targeted email campaigns that drive engagement and conversions."
        serviceTitle="EMAIL MARKETING"
        serviceDescription="Our expert team creates personalized email campaigns that reach the right people at the right time with messages that resonate."
        icon={<Mail className="w-6 h-6 text-primary" />}
      />
      
      <WhySection />
      <HowWeWork />
      
      {/* Using the reusable testimonial section component */}
      <TestimonialSection />
      
      {/* New Contact CTA Section with yellow-green background */}
      <ContactCTASection />
      
     
    </>
  );
}

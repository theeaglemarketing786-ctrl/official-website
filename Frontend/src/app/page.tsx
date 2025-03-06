import Image from "next/image";
import Button from "@/components/ui/Button";
import Hero from "@/components/hero/Hero";
import ServiceSection from "@/components/sections/ServiceSection";
import WhySection from "@/components/sections/WhySection";
import HowWeWork from "@/components/sections/HowWeWork";
import { Mail } from "lucide-react";

export default function Home() {
  return (
    <>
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
      <div className="container p-4">
        {/* Your main content goes here */}
        <section className="py-12 text-center">
          <h1 className="text-4xl font-bold mb-6">Strategic Marketing Solutions</h1>
          <p className="text-xl mb-8">Transform your business with data-driven marketing strategies</p>
          <Button variant="primary" size="lg">Learn More</Button>
        </section>

        {/* Add more sections as needed */}
      </div>
    </>
  );
}

import React from 'react';
import Image from 'next/image';
import Button from "@/components/ui/Button";
import Spotlight from '../ui/Spotlight';

const ServiceCard = ({ icon, title, description }) => (
    <div className="bg-white text-black rounded-2xl shadow-lg w-full p-4 sm:p-6 mb-4 transition-all hover:shadow-xl">
        {/* Icon Placeholder */}
        <div className="w-10 h-10 sm:w-12 sm:h-12 bg-gray-200 rounded flex items-center justify-center mb-3 sm:mb-4">
            {icon || (
                <svg className="w-5 h-5 sm:w-6 sm:h-6 text-gray-500" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M10 3a1 1 0 0 1 1 1v3h3a1 1 0 1 1 0 2h-3v3a1 1 0 1 1-2 0v-3H6a1 1 0 1 1 0-2h3V4a1 1 0 0 1 1-1z" clipRule="evenodd" />
                </svg>
            )}
        </div>
        <h3 className="text-base sm:text-lg md:text-xl font-medium mb-2">{title}</h3>
        <p className="text-gray-600 text-xs sm:text-sm md:text-base">
            {description}
        </p>
    </div>
);

const HowWeWork = () => {
    const services = [
        {
            title: "Discovery & Planning",
            description: "We begin by understanding your goals, target audience, and market position to create a tailored strategy."
        },
        {
            title: "Creative Development",
            description: "Our team crafts engaging designs and compelling content that align with your brand identity and business objectives."
        },
        {
            title: "Execution & Optimization",
            description: "We implement the strategy, monitor performance, and continuously optimize to achieve the best results."
        }
    ];

    return (
        <section className="w-full py-10 sm:py-12 md:py-16 lg:py-20 bg-black">
            <div className="container mx-auto px-4 sm:px-6 md:px-8 lg:px-10">
                <div className="flex flex-col lg:flex-row gap-6 sm:gap-8 lg:gap-12">
                    {/* Left Side - Tagline and Image */}
                    <div className="lg:w-1/2 flex flex-col">
                        <div className="mb-5 sm:mb-6 lg:mb-8">
                            <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-white">Together we achieve.</h2>
                            {/* <div className="w-16 sm:w-20 h-1 bg-blue-500 mt-2 sm:mt-3"></div> */}
                        </div>
                        
                        <div className="relative w-full h-[250px] sm:h-[350px] md:h-[400px] lg:h-full mb-6 lg:mb-0">
                            <Image 
                                src="/collaboration.png" 
                                alt="How we work" 
                                fill
                                className="object-cover rounded-lg shadow-lg"
                            />
                        </div>
                    </div>
                    
                    {/* Right Side - Title and Service Cards */}
                    <div className="lg:w-1/2">
                        <div className="relative mb-6 flex flex-col justify-end items-end   md:text-end sm:mb-8">
                            <h2 className="text-2xl  sm:text-3xl md:text-4xl lg:text-5xl font-bold text-white">How we work?</h2>
{/*                             <Spotlight position="top-right" intensity="medium" color="white" /> */}
                        </div>
                        
                        <div className="flex flex-col gap-4 sm:gap-5 md:gap-6">
                            {services.map((service, index) => (
                                <ServiceCard 
                                    key={index} 
                                    title={service.title} 
                                    description={service.description} 
                                />
                            ))}
                        </div>
                    </div>
                </div>
                
                {/* Bottom CTA */}
                <div id="contact" className="mt-10 sm:mt-12 md:mt-16 lg:mt-20 bg-[#ADD8E6] rounded-lg shadow-xl overflow-hidden">
                    <div className="p-5 sm:p-6 md:p-8 lg:p-10 flex flex-col md:flex-row md:items-center justify-between gap-4 md:gap-6">
                        <div className="md:flex-1">
                            <h4 className="text-xs sm:text-sm md:text-base font-semibold text-gray-700 mb-1 sm:mb-2 uppercase tracking-wider">CONTACT</h4>
                            <h3 className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-bold text-gray-800">Let's create your next big project together.</h3>
                        </div>
                        <div className="flex-shrink-0 w-full md:w-auto">
                            <Button 
                                variant="white"
                                className="font-medium py-2 sm:py-3 px-4 sm:px-6 md:px-8 rounded-lg w-full md:w-auto"
                            >
                                Get in touch
                            </Button>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default HowWeWork;

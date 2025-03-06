import React from "react";
import Button from "@/components/ui/Button";
import Spotlight from "../ui/Spotlight";

interface ServiceSectionProps {
    tagline?: string;
    title?: string;
    description?: string;
    serviceTitle?: string;
    serviceDescription?: string;
    icon?: React.ReactNode;
}

export default function ServiceSection({
    tagline,
    title,
    description,
    serviceTitle,
    serviceDescription,
    icon,
}: ServiceSectionProps) {
    return (
        <section id="services" className="bg-black text-white py-8 sm:py-12 md:py-16 px-4 sm:px-6 md:px-8 flex items-center justify-center relative overflow-hidden">
            {/* Using the Spotlight component */}
            <Spotlight position="top-left" intensity="medium" color="white" />
            <div className="container mx-auto w-full">
                <div className="flex flex-col md:flex-row md:items-start md:gap-6 lg:gap-12">
                    {/* Left Section */}
                    <div className="md:w-1/2 mb-8 md:mb-0 p-2 sm:p-4">
                        <h4 className="text-xs sm:text-sm font-semibold text-gray-400 mb-2">{tagline}</h4>
                        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-3 sm:mb-4">{title}</h2>
                        <p className="text-gray-400 text-sm sm:text-base">
                            {description}
                        </p>
                    </div>

                    {/* Right Section */}
                    <div className="md:w-1/2 p-2 sm:p-4 flex flex-col justify-center">
                        <div className="bg-white text-black rounded-2xl shadow-lg w-full p-4 sm:p-6">
                            {/* Icon Placeholder */}
                            <div className="w-10 h-10 sm:w-12 sm:h-12 bg-gray-200 rounded flex items-center justify-center mb-3 sm:mb-4">
                                {icon || (
                                    <svg className="w-5 h-5 sm:w-6 sm:h-6 text-gray-500" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                                        <path fillRule="evenodd" d="M10 3a1 1 0 0 1 1 1v3h3a1 1 0 1 1 0 2h-3v3a1 1 0 1 1-2 0v-3H6a1 1 0 1 1 0-2h3V4a1 1 0 0 1 1-1z" clipRule="evenodd" />
                                    </svg>
                                )}
                            </div>

                            <h3 className="text-base sm:text-lg font-medium mb-2">{serviceTitle}</h3>
                            <p className="text-gray-600 text-xs sm:text-sm">
                                {serviceDescription}
                            </p>
                        </div>
                        
                        {/* Button */}
                        <Button
                            variant="primary"
                            fullWidth
                            className="mt-4 sm:mt-6 rounded-xl text-xs sm:text-sm"
                        >
                            More Information
                        </Button>
                    </div>
                </div>
            </div>
        </section>
    );
}

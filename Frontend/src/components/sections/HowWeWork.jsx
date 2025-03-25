"use client";

import React, { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import Button from "@/components/ui/Button";
// import Spotlight from '../ui/Spotlight';
import { motion, useInView } from 'framer-motion';
import { FaLightbulb, FaChartLine, FaRocket, FaFlask, FaChartBar } from 'react-icons/fa';

const ServiceCard = ({ icon, title, description, index }) => {
    const cardRef = useRef(null);
    const isInView = useInView(cardRef, { 
        amount: 0.3,
        once: true // Change to true so animation happens only once
    });

    return (
        <motion.div 
            ref={cardRef}
            className="bg-white text-black rounded-2xl shadow-lg w-full p-4 sm:p-6 mb-4 transition-all"
            initial={{ opacity: 0, y: 50 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
            transition={{ 
                duration: 0.5,
                delay: 0.1 * index, // Stagger the animations
                ease: "easeOut"
            }}
        >
            <div className="flex items-start">
                <div className="w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center mr-4 flex-shrink-0">
                    {icon}
                </div>
                <div>
                    <h3 className="text-base sm:text-lg md:text-xl font-medium mb-2">{title}</h3>
                    <p className="text-gray-600 text-xs sm:text-sm md:text-base">
                        {description}
                    </p>
                </div>
            </div>
        </motion.div>
    );
};

const HowWeWork = () => {
    const sectionRef = useRef(null);
    const isInView = useInView(sectionRef, { 
        amount: 0.2,
        once: true // Change to true so animation happens only once
    });
    
    const services = [
        {
            icon: <FaLightbulb className="text-white text-xl" />,
            title: "Understanding Your Business",
            description: "We start with a detailed consultation to understand your goals, target audience, and current email marketing performance."
        },
        {
            icon: <FaChartLine className="text-white text-xl" />,
            title: "Strategy & Planning",
            description: "Our experts craft a data-driven email marketing strategy, including segmentation, automation, and content planning tailored to maximize engagement and conversions."
        },
        {
            icon: <FaRocket className="text-white text-xl" />,
            title: "Campaign Execution",
            description: "We design, write, and schedule high-converting email campaigns while ensuring compliance with industry best practices."
        },
        {
            icon: <FaFlask className="text-white text-xl" />,
            title: "Optimization & Testing",
            description: "We continuously track campaign performance, run A/B tests, and refine strategies to improve open rates, click-through rates, and overall ROI."
        },
        {
            icon: <FaChartBar className="text-white text-xl" />,
            title: "Reporting & Growth",
            description: "We provide in-depth analytics and insights, along with strategic recommendations, to scale and enhance your email marketing efforts for long-term success."
        }
    ];

    return (
        <section ref={sectionRef} className="container mx-auto py-10 sm:py-12 md:py-16 lg:py-20 bg-black">
            <div className="mx-auto px-4 sm:px-6 md:px-8 lg:px-10">
                <div className="flex flex-col lg:flex-row gap-6 sm:gap-8 lg:gap-12">
                    {/* Left Side - Tagline and Image */}
                    <div className="lg:w-1/2 flex flex-col">
                        <motion.div 
                            className="mb-5 sm:mb-6 lg:mb-8"
                            initial={{ opacity: 0, x: -50 }}
                            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }}
                            transition={{ duration: 0.6 }}
                        >
                            <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-white">Together we achieve.</h2>
                        </motion.div>
                        
                        <motion.div 
                            className="relative w-full h-[250px] sm:h-[350px] md:h-[400px] lg:h-full mb-6 lg:mb-0"
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }}
                            transition={{ duration: 0.7, delay: 0.2 }}
                        >
                            <Image 
                                src="/collaboration.png" 
                                alt="How we work" 
                                fill
                                className="object-cover rounded-lg shadow-lg"
                            />
                        </motion.div>
                    </div>
                    
                    {/* Right Side - Title and Service Cards */}
                    <div className="lg:w-1/2">
                        <motion.div 
                            className="relative mb-6 flex flex-col justify-end items-start sm:mb-8"
                            initial={{ opacity: 0, y: -30 }}
                            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: -30 }}
                            transition={{ duration: 0.5 }}
                        >
                            <h3 className="text-sm text-blue-400 uppercase tracking-wider mb-1">Our Process</h3>
                            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-4xl font-bold text-white">How We Work at Eagle Marketing</h2>
                        </motion.div>
                        
                        <div className="relative">
                            <div className="flex flex-col gap-6 sm:gap-7">
                                {services.map((service, index) => (
                                    <ServiceCard 
                                        key={index}
                                        index={index}
                                        icon={service.icon}
                                        title={service.title} 
                                        description={service.description}
                                    />
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
                
                {/* Bottom CTA */}
                <motion.div 
                    id="contact" 
                    className="mt-10 sm:mt-12 md:mt-16 lg:mt-20 bg-[#ADD8E6] rounded-lg shadow-xl overflow-hidden"
                    initial={{ opacity: 0, y: 50 }}
                    animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
                    transition={{ duration: 0.7, delay: 0.5 }}
                >
                    <div className="p-5 sm:p-6 md:p-8 lg:p-10 flex flex-col md:flex-row md:items-center justify-between gap-4 md:gap-6">
                        <div className="md:flex-1">
                            <h4 className="text-xs sm:text-sm md:text-base font-semibold text-gray-700 mb-1 sm:mb-2 uppercase tracking-wider">CONTACT</h4>
                            <h3 className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-bold text-gray-800">Let's create your next big project together.</h3>
                        </div>
                        <div className="flex-shrink-0 w-full md:w-auto">
                            <Button 
                                variant="white"
                                to="/contact" 
                                className="font-medium py-2 sm:py-3 px-4 sm:px-6 md:px-8 rounded-lg w-full md:w-auto"
                            >
                                Get in touch
                            </Button>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default HowWeWork;

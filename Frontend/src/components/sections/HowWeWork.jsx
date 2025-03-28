"use client";

import React, { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import Button from "@/components/ui/Button";
import { motion, useInView } from 'framer-motion';
import { FaLightbulb, FaChartLine, FaRocket, FaFlask, FaChartBar } from 'react-icons/fa';

const ServiceCard = ({ icon, title, description, index }) => {
    const cardRef = useRef(null);
    const isInView = useInView(cardRef, { 
        amount: 0.3,
        once: true 
    });

    // Create a gradient background based on index
    const gradientColors = [
        'from-blue-500 to-purple-500',
        'from-purple-500 to-pink-500',
        'from-pink-500 to-red-500',
        'from-red-500 to-orange-500',
        'from-orange-500 to-yellow-500',
    ];

    const currentGradient = gradientColors[index % gradientColors.length];

    return (
        <motion.div 
            ref={cardRef}
            className="bg-gradient-to-br from-gray-900 to-gray-800 text-white rounded-2xl shadow-lg w-full p-4 sm:p-6 mb-4 relative z-10 border border-gray-700 overflow-hidden"
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 50 }}
            transition={{ 
                duration: 0.5,
                delay: 0.1 * index,
                ease: "easeOut"
            }}
        >
            {/* Decorative corner element */}
            <div className={`absolute top-0 right-0 h-16 w-16 bg-gradient-to-br ${currentGradient} -rotate-12 -mr-6 -mt-6 opacity-80`}></div>
            
            <div className="flex items-start relative z-10">
                <div className={`w-12 h-12 bg-gradient-to-br ${currentGradient} rounded-full flex items-center justify-center mr-4 flex-shrink-0 shadow-lg`}>
                    {icon}
                </div>
                <div>
                    <h3 className="text-base sm:text-lg md:text-xl font-medium mb-2">{title}</h3>
                    <p className="text-gray-300 text-xs sm:text-sm md:text-base">
                        {description}
                    </p>
                </div>
            </div>
        </motion.div>
    );
};

const TimelineItem = ({ service, index }) => {
    const { icon, title, description } = service;
    const itemRef = useRef(null);
    const isInView = useInView(itemRef, { 
        amount: 0.3,
        once: true 
    });
    
    const gradientColors = [
        'from-blue-500 to-purple-500',
        'from-purple-500 to-pink-500',
        'from-pink-500 to-red-500',
        'from-red-500 to-orange-500',
        'from-orange-500 to-yellow-500',
    ];
    const currentGradient = gradientColors[index % gradientColors.length];
    
    return (
        <div className="relative" ref={itemRef}>
            {/* Curly dotted arrow timeline connector with animation */}
            <motion.div 
                className="absolute left-0 top-1/2 transform -translate-x-[80%] -translate-y-1/2 z-30"
                initial={{ opacity: 0, scale: 0, x: -20 }}
                animate={isInView ? { opacity: 1, scale: 1, x: 0 } : { opacity: 0, scale: 0, x: -20 }}
                transition={{ 
                    duration: 0.4,
                    delay: 0.1 * index,
                    ease: "easeOut"
                }}
            >
                <div className={`w-10 h-10 flex items-center justify-center`}>
                    <svg width="42" height="42" viewBox="0 0 42 42" fill="none" xmlns="http://www.w3.org/2000/svg" className="rotate-45">
                        <motion.path 
                            d="M21 4C26.5 4 37 7 37 21C37 35 26.5 38 21 38" 
                            stroke={`url(#gradient-${index})`} 
                            strokeWidth="3" 
                            strokeLinecap="round"
                            strokeDasharray="2 4"
                            initial={{ pathLength: 0 }}
                            animate={isInView ? { pathLength: 1 } : { pathLength: 0 }}
                            transition={{ 
                                duration: 0.6, 
                                delay: 0.15 * index,
                                ease: "easeOut" 
                            }}
                        />
                        <motion.path 
                            d="M28 31L21 38L28 38" 
                            stroke={`url(#gradient-${index})`}
                            strokeWidth="3" 
                            strokeLinecap="round" 
                            strokeLinejoin="round"
                            initial={{ pathLength: 0 }}
                            animate={isInView ? { pathLength: 1 } : { pathLength: 0 }}
                            transition={{ 
                                duration: 0.4, 
                                delay: 0.2 * index + 0.3,
                                ease: "easeOut" 
                            }}
                        />
                        <defs>
                            <linearGradient id={`gradient-${index}`} x1="21" y1="4" x2="37" y2="21" gradientUnits="userSpaceOnUse">
                                <stop stopColor="#3B82F6" />
                                <stop offset="1" stopColor="#8B5CF6" />
                            </linearGradient>
                        </defs>
                    </svg>
                </div>
                <motion.div 
                    className={`absolute left-0 top-1/2 transform -translate-y-1/2 -translate-x-1/2 w-4 h-4 bg-gradient-to-br ${currentGradient} rounded-full border-2 border-black z-20 shadow-[0_0_5px_rgba(255,255,255,0.3)]`}
                    initial={{ scale: 0 }}
                    animate={isInView ? { scale: 1 } : { scale: 0 }}
                    transition={{ 
                        duration: 0.3, 
                        delay: 0.1 * index + 0.2,
                        ease: "backOut" 
                    }}
                />
            </motion.div>
            
            <ServiceCard 
                index={index}
                icon={icon}
                title={title} 
                description={description}
            />
        </div>
    );
};

const HowWeWork = () => {
    const sectionRef = useRef(null);
    const isInView = useInView(sectionRef, { 
        amount: 0.2,
        once: true 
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
                            className="relative w-full h-[250px] sm:h-[350px] md:h-[400px] lg:h-full mb-6 lg:mb-0 overflow-hidden"
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }}
                            transition={{ duration: 0.7, delay: 0.2 }}
                        >
                            {/* Decorative frame */}
                            <div className="absolute inset-0 border-2 border-blue-500 rounded-lg transform translate-x-2 translate-y-2 z-0"></div>
                            <Image 
                                src="/work.png" 
                                alt="How we work" 
                                fill
                                className="object-cover rounded-lg shadow-lg z-10 relative"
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
                            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-4xl font-bold text-white">
                                How We Work at <span className="bg-gradient-to-r from-blue-500 to-purple-500 bg-clip-text text-transparent">Eagle Marketing</span>
                            </h2>
                        </motion.div>
                        
                        <div className="relative">
                            {/* Timeline vertical line with gradient and glow */}
                            <div className="absolute left-5 top-0 bottom-0 w-1 bg-gradient-to-b from-blue-500 via-purple-500 to-pink-500 z-0 shadow-[0_0_8px_rgba(59,130,246,0.5)]">
                                {services.map((_, index) => (
                                    <motion.div 
                                        key={index}
                                        className="absolute w-full bg-white opacity-30" 
                                        style={{ top: `${(index * 100) / services.length}%` }}
                                        initial={{ height: 0 }}
                                        whileInView={{ height: `${100 / services.length}%` }}
                                        viewport={{ once: true }}
                                        transition={{ 
                                            duration: 0.5, 
                                            delay: 0.1 * index
                                        }}
                                    />
                                ))}
                            </div>
                            
                            <div className="flex flex-col gap-6 sm:gap-7 pl-12 md:pl-14">
                                {services.map((service, index) => (
                                    <TimelineItem
                                        key={index}
                                        service={service}
                                        index={index}
                                    />
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
                
                {/* Bottom CTA with enhanced styling */}
                <motion.div 
                    id="contact" 
                    className="mt-10 sm:mt-12 md:mt-16 lg:mt-20 bg-gradient-to-r from-blue-900 to-purple-900 rounded-lg shadow-xl overflow-hidden border border-blue-700"
                    initial={{ opacity: 0, y: 50 }}
                    animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
                    transition={{ duration: 0.7, delay: 0.5 }}
                >
                    <div className="p-5 sm:p-6 md:p-8 lg:p-10 flex flex-col md:flex-row md:items-center justify-between gap-4 md:gap-6">
                        <div className="md:flex-1">
                            <h4 className="text-xs sm:text-sm md:text-base font-semibold text-blue-300 mb-1 sm:mb-2 uppercase tracking-wider">CONTACT</h4>
                            <h3 className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-bold text-white">Let's create your next big project together.</h3>
                        </div>
                        <div className="flex-shrink-0 w-full md:w-auto">
                            <Button 
                                variant="white"
                                to="/contact" 
                                className="font-medium py-2 sm:py-3 px-4 sm:px-6 md:px-8 rounded-lg w-full md:w-auto hover:bg-blue-500 hover:text-white transition-all"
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

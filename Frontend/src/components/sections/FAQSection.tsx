"use client";

import { useState } from "react";
import Image from "next/image";
import { X } from "lucide-react";

type FAQItem = {
  question: string;
  answer: string;
};

type FAQSectionProps = {
  title?: string;
  tagline?: string;
  imageSrc?: string;
};

const faqData = [
  {
    question: "What types of email marketing campaigns do you offer?",
    answer: "We handle promotional emails, automated sequences, newsletters, abandoned cart emails, welcome emails, and more."
  },
  {
    question: "How can email marketing help my business?",
    answer: "Email marketing increases customer engagement, boosts sales, improves brand loyalty, and helps retain customers."
  },
  {
    question: "Do you provide email list building services?",
    answer: "Yes, we help grow your email list organically through lead magnets, signup forms, and audience segmentation strategies."
  },
  {
    question: "Which email platforms do you work with?",
    answer: "We work with platforms like Klaviyo, MailChimp, HubSpot, ActiveCampaign, and more."
  },
  {
    question: "Can you handle email automation and segmentation?",
    answer: "Absolutely! We set up automated workflows and segment your audience for personalized, high-converting campaigns."
  },
  {
    question: "Do you offer A/B testing for email campaigns?",
    answer: "Yes, we run A/B tests on subject lines, content, CTAs, and send times to optimize performance."
  }
];

const FAQAccordion = ({ question, answer }: FAQItem) => {
  // Initialize isOpen to false so answers are hidden by default
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="border-b border-gray-700 py-4">
      <button 
        className="flex justify-between items-center w-full text-left"
        onClick={() => setIsOpen(!isOpen)}
        aria-expanded={isOpen}
      >
        <h3 className="text-sm sm:text-base md:text-lg font-medium pr-4">{question}</h3>
        <span className="text-gray-400 flex items-center justify-center h-5 w-5 sm:h-6 sm:w-6 md:h-7 md:w-7 rounded-full border border-gray-500 flex-shrink-0">
          {isOpen ? 
            <X size={12} className="sm:h-4 sm:w-4 md:h-5 md:w-5" /> : 
            <span className="text-sm sm:text-base md:text-xl leading-none">+</span>
          }
        </span>
      </button>
      <div 
        className={`mt-2 text-gray-300 overflow-hidden transition-all duration-300 ${
          isOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
        }`}
        aria-hidden={!isOpen}
      >
        <p className="pb-4 text-xs sm:text-sm md:text-base">{answer}</p>
      </div>
    </div>
  );
};

export default function FAQSection({ 
  title = "Frequently Asked Questions", 
  tagline = "Find answers to common questions about our services",
  imageSrc = "/faq.png"
}: FAQSectionProps) {
  return (
    <section className="py-16 bg-[#110101] px-4 sm:px-6 md:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-2xl md:text-3xl font-bold mb-3">{title}</h2>
          <p className="text-sm md:text-base text-gray-400">{tagline}</p>
        </div>

        <div className="flex flex-col lg:flex-row gap-8 md:gap-12">
          {/* Left side - Image */}
          <div className="w-full lg:w-5/12 order-2 lg:order-1">
            <div className="relative w-full max-w-sm mx-auto lg:max-w-none aspect-square">
              <Image
                src={imageSrc}
                alt="FAQ Illustration"
                fill
                className="object-contain"
                sizes="(max-width: 1024px) 100vw, 40vw"
                loading="lazy"
              />
            </div>
          </div>

          {/* Right side - FAQs */}
          <div className="w-full lg:w-7/12 order-1 lg:order-2">
            <div className="space-y-2">
              {faqData.map((faq, index) => (
                <FAQAccordion key={index} question={faq.question} answer={faq.answer} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

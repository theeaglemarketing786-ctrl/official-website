import React from "react";

interface WhyItemProps {
  title: string;
  description: string;
}

interface WhySectionProps {
  items?: WhyItemProps[];
}

export default function WhySection({ items }: WhySectionProps) {
  // Default items if none provided
  const defaultItems = [
    {
      title: "Data-Driven",
      description: "Our strategies are backed by thorough research and analytics to ensure maximum ROI."
    },
    {
      title: "Creative Excellence",
      description: "We blend creativity with strategy to create campaigns that stand out from the competition."
    },
    {
      title: "Client-Focused",
      description: "Your success is our priority. We work closely with you to achieve your business goals."
    },
    {
      title: "Results-Oriented",
      description: "We focus on delivering measurable results that grow your business and brand."
    }
  ];

  const displayItems = items || defaultItems;

  return (
    <section className="container mx-auto bg-[#050000] text-white py-8 sm:py-12 md:py-16 px-4 sm:px-6 md:px-10 lg:px-10">
      <div className="container mx-auto ">
        <div className="flex flex-col md:flex-row md:gap-6 lg:gap-12 xl:gap-24">
          {/* Left Side - Heading */}
          <div className="w-full md:w-1/3 mb-8 md:mb-0 flex  justify-center ">
            <h2 className="text-2xl sm:text-3xl md:text-4xl  font-bold tracking-wider text-center md:text-left">
              WHY<br className="hidden xs:inline" /> EAGLE?
            </h2>
          </div>

          {/* Right Side - Content */}
          <div className="w-full md:w-2/3">
            {/* Title */}
            <h3 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-medium mb-6 sm:mb-8 md:mb-10 leading-tight text-center md:text-left">
              We create stunning digital marketing experiences that people will love.
            </h3>

            {/* Grid of items */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 sm:gap-x-6 md:gap-x-8 gap-y-6 sm:gap-y-8 md:gap-y-10">
              {displayItems.map((item, index) => (
                <div key={index} className="flex flex-col p-2">
                  <h4 className="text-base sm:text-lg font-semibold mb-1 sm:mb-2">{item.title}</h4>
                  <p className="text-gray-300 text-xs sm:text-sm">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

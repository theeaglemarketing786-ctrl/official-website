import FAQSection from "@/components/sections/FAQSection";
import TestimonialSection from "@/components/sections/TestimonialSection";
import Spotlight from "@/components/ui/Spotlight";
import { Metadata } from "next";
import Image from "next/image";

export const metadata: Metadata = {
    title: "About Us | Eagle Marketing",
    description: "Learn more about Eagle Marketing, our team, values, and mission",
};

// Team member data for better maintainability
const teamMembers = [
    {
        id: 1,
        name: "Jane Doe",
        role: "Chief Marketing Officer",
        image: "/team-member.png",
    },
    {
        id: 2,
        name: "John Smith",
        role: "Email Campaign Specialist",
        image: "/team-member.png",
    },
    {
        id: 3,
        name: "Sarah Johnson",
        role: "Data Analytics Lead",
        image: "/team-member.png",
    },
];

// Reusable TeamMember component with hover effect
const TeamMember = ({ member }: { member: typeof teamMembers[0] }) => (
    <div className="relative w-full aspect-square rounded-2xl overflow-hidden group">
        <Image
            src={member.image}
            alt={`${member.name}, ${member.role}`}
            fill
            className="object-cover transition-transform duration-300 group-hover:scale-105"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            loading="lazy"
            placeholder="blur"
            blurDataURL="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+P+/HgAFeAJc0Ta4FwAAAABJRU5ErkJggg=="
        />
        <div className="absolute bottom-0 left-0 right-0  bg-opacity-70 p-4 translate-y-full transition-transform duration-300 group-hover:translate-y-0">
            <h3 className="text-xl font-semibold text-center">{member.name}</h3>
            <p className="text-gray-400 text-center">{member.role}</p>
        </div>
    </div>
);

export default function AboutPage() {
        
    return (
        <main className="container relative  min-h-screen rounded-b-2xl mx-auto  py-12 md:py-20">
            <Spotlight />

            <section className=" container bg-[#110101] py-12 flex flex-col items-center justify-center text-center">
                <h1 className="text-4xl max-w-lg font-bold mb-6">Empower Connections with Cold Email Innovation.</h1>
                <p className="text-xl mb-8">Transform your business with data-driven marketing strategies</p>
                {/* <Button variant="white" size="lg">Learn More</Button> */}
            </section>

            {/* Meet Our Team Section */}
            <section className="container bg-[#110101] py-8 sm:py-12 md:py-16 px-4 sm:px-6 md:px-8">
                <h2 className="text-2xl sm:text-3xl font-bold text-center mb-8 md:mb-12">Meet Our Team</h2>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 max-w-5xl mx-auto">
                    {teamMembers.map((member) => (
                        <div key={member.id} className="mx-auto w-full max-w-[250px] sm:max-w-full px-4 sm:px-0">
                            <TeamMember member={member} />
                            <div className="mt-4 text-center block sm:hidden">
                                <h3 className="text-xl font-semibold">{member.name}</h3>
                                <p className="text-gray-400">{member.role}</p>
                            </div>
                        </div>
                    ))}
                </div>
                
                
            </section>

            {/* Our Mission Section */}
            <section className="container bg-[#110101] py-8 sm:py-12 md:py-16 px-4 sm:px-6 md:px-8">
                <div className="flex flex-col lg:flex-row items-start lg:items-center gap-8 md:gap-12 max-w-6xl mx-auto">
                    {/* Left side - Text content */}
                    <div className="flex-1 space-y-6 w-full order-2 lg:order-1">
                        <h2 className="text-2xl md:text-3xl font-bold text-center md:text-left">Our Mission</h2>
                        <p className="text-sm md:text-base font-light text-gray-300 text-center md:text-left">
                            Our mission is to simplify email marketing, making it more
                            effective, automated, and accessible for businesses of all
                            sizes.
                        </p>

                        <div className="space-y-4 md:space-y-6 mt-4 md:mt-8">
                            <div className="p-4 md:p-6 rounded-lg flex flex-col sm:flex-row items-start gap-3 md:gap-4">
                                <div className="flex-shrink-0 sm:mt-1 mx-auto sm:mx-0 mb-3 sm:mb-0">
                                    <Image 
                                        src="/tick.png" 
                                        alt="Checkmark" 
                                        width={24} 
                                        height={24} 
                                        className="object-contain"
                                    />
                                </div>
                                <div>
                                    <h3 className="text-lg md:text-xl font-semibold mb-2 text-center sm:text-left">All clients in one place</h3>
                                    <p className="text-sm md:text-base font-light text-gray-300 text-center sm:text-left">
                                        Have all your clients under one roof and shift between client
                                        profiles with just one click. Invite as many co-workers as you
                                        need to get the job done.
                                    </p>
                                </div>
                            </div>

                            <div className="p-4 md:p-6 rounded-lg flex flex-col sm:flex-row items-start gap-3 md:gap-4">
                                <div className="flex-shrink-0 sm:mt-1 mx-auto sm:mx-0 mb-3 sm:mb-0">
                                    <Image 
                                        src="/tick.png" 
                                        alt="Checkmark" 
                                        width={24} 
                                        height={24} 
                                        className="object-contain"
                                    />
                                </div>
                                <div>
                                    <h3 className="text-lg md:text-xl font-semibold mb-2 text-center sm:text-left">Easily scale campaigns</h3>
                                    <p className="text-sm md:text-base font-light text-gray-300 text-center sm:text-left">
                                        Ready to send more volume? Just add an inbox (or five) to your
                                        existing campaign and we&rsquo;ll start sending the same campaign
                                        from multiple inboxes.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Right side - Image */}
                    <div className="flex-1 w-full mx-auto lg:mx-0 order-1 lg:order-2">
                        <div className="relative w-full max-w-md mx-auto lg:max-w-none aspect-square sm:aspect-video lg:aspect-auto lg:h-[500px]">
                            <Image
                                src="/mission.png"
                                alt="Our Mission Illustration"
                                fill
                                className="object-contain"
                                sizes="(max-width: 640px) 90vw, (max-width: 1024px) 75vw, 45vw"
                                loading="lazy"
                                priority={false}
                            />
                        </div>
                    </div>
                </div>
            </section>

            {/* FAQ Section */}
            <FAQSection  />

            <TestimonialSection />
            
        </main>
    );
}

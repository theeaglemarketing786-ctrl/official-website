import FAQSection from "@/components/sections/FAQSection";
// import Spotlight from "@/components/ui/Spotlight";
import { Metadata } from "next";
import Image from "next/image";

export const metadata: Metadata = {
    title: "About Us | Eagle Marketing",
    description: "Learn more about Eagle Marketing, our team, values, and mission",
};

// Founder data
const founder = {
    name: "Umar Moosa",
    role: "Founder & CEO",
    experience: "Umar Moosa is the driving force behind Eagle Marketing, bringing a passion for strategic email marketing that delivers real results. With years of experience helping businesses scale through data-driven email campaigns, Umar has worked with brands across industries to boost engagement, retention, and revenue.",
    image: "/Umar.png",
};

// Team member data for better maintainability
const teamMembers = [
    {
        id: 1,
        name: "Karthikeyan",
        role: "Marketing Automation Specialist",
        experience: "8+ years in marketing automation with expertise in Adobe Marketo, Oracle Eloqua, and Salesforce Marketing Cloud",
        image: "/Karthikeyan.png",
        tag: "Automation Expert"
    },
    {
        id: 2,
        name: "Ravinderpal Singh",
        role: "Email Marketing Strategist",
        experience: "6+ years helping 105+ brands across 26+ countries enhance revenue and retention",
        image: "/Ravinderpal.png",
        tag: "Strategy Specialist"
    },
    {
        id: 3,
        name: "Chirag",
        role: "Klaviyo Email Marketing Specialist",
        experience: "Specializes in high-converting email campaigns and automated flows for eCommerce brands",
        image: "/Chirag.png",
        tag: "eCommerce Pro"
    },
];

// Simplified TeamMember component for better image visibility
const TeamMember = ({ member, isFounder = false }: { member: typeof teamMembers[0] | typeof founder, isFounder?: boolean }) => {
    if (isFounder) {
        return (
            <div className="relative aspect-square max-w-[380px] rounded-2xl shadow-xl shadow-amber-900/20 overflow-hidden group mx-auto">
                <Image
                    src={member.image}
                    alt={`${member.name}, ${member.role}`}
                    fill
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, 60vw"
                    loading="lazy"
                    unoptimized={true}
                />
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black to-transparent p-4">
                    {/* Empty for design only */}
                </div>
            </div>
        );
    }


    // Regular team member
    return (
        <div className="relative w-full h-[250px] rounded-2xl overflow-hidden group">
            <div className="w-full h-full">
                <Image
                    src={member.image}
                    alt={`${member.name}, ${member.role}`}
                    fill
                    className="object-cover"
                    loading="lazy"
                    unoptimized={true}
                />
            </div>
            <div className="absolute inset-0 bg-black/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-center p-4">
                <h3 className="text-xl font-semibold text-center text-amber-400">{member.name}</h3>
                <p className="text-white font-medium text-center mb-2">{member.role}</p>
                <p className="text-gray-300 text-sm text-center px-1">
                    {member.experience}
                </p>
            </div>
        </div>
    );
};

export default function AboutPage() {

    return (
        <main className="container bg-black rounded-b-2xl  min-h-auto  mx-auto px-4 py-12 md:py-20">
            {/* <Spotlight /> */}

            <section className="   flex flex-col items-center justify-center text-center">
                <h1 className="text-4xl max-w-lg font-bold mb-6">Empower Connections with Cold Email Innovation.</h1>
                <p className="text-xl mb-8">Transform your business with data-driven marketing strategies</p>
                {/* <Button variant="white" size="lg">Learn More</Button> */}
            </section>

            {/* Meet Our Team Section */}
            <section className="  sm:py-16 md:py-20 px-4 sm:px-6 md:px-8">
                <div className="max-w-6xl mx-auto">
                    <h2 className="text-3xl sm:text-4xl font-bold text-center mb-12 md:mb-16">Meet Our Team</h2>

                    {/* Founder - Displayed on top center with distinct styling */}
                    <div className="flex justify-center mb-16">
                        <div className="text-center relative">
                            <div className="absolute -top-6 left-1/2 transform -translate-x-1/2 bg-amber-500 text-black font-bold py-1 px-6 rounded-full z-10">
                                Founder
                            </div>
                            <div className="pt-4">
                                <TeamMember member={founder} isFounder={true} />
                            </div>
                            <div className="mt-6 px-4 ">
                                <h3 className="text-2xl font-bold text-amber-500">{founder.name}</h3>
                                <p className="text-white text-lg font-medium">{founder.role}</p>
                                <p className="text-gray-300 mt-2 max-w-md mx-auto font-light">{founder.experience}</p>
                            </div>
                        </div>
                    </div>

                    {/* Team Members - Displayed in grid below founder */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12 max-w-5xl mx-auto">
                        {teamMembers.map((member) => (
                            <div key={member.id} className="flex flex-col items-center relative">
                                {member.tag && (
                                    <div className="absolute -top-6 left-1/2 transform -translate-x-1/2 bg-amber-500 text-black font-medium py-1 px-4 rounded-full z-10 text-sm">
                                        {member.tag}
                                    </div>
                                )}
                                <div className="w-[200px] h-[200px] mb-4 mt-3">
                                    <TeamMember member={member} />
                                </div>
                                <div className="text-center block sm:hidden">
                                    <h3 className="text-xl font-semibold">{member.name}</h3>
                                    <p className="text-gray-400">{member.role}</p>
                                    <p className="text-gray-300 text-sm mt-1">{member.experience}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Our Mission Section */}
            <section className=" sm:py-12 md:py-16 px-4 sm:px-6 md:px-8">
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
                                        unoptimized={true}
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
                                        unoptimized={true}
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
                                unoptimized={true}
                                priority={false}
                            />
                        </div>
                    </div>
                </div>
            </section>

            {/* FAQ Section */}
            <FAQSection />

        </main>
    );
}

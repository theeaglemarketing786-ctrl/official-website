import Image from "next/image";
// import Button from "@/components/ui/Button";
import { FaInstagram, FaLinkedinIn } from "react-icons/fa";
import { SiX } from "react-icons/si";

export default function Footer() {
  return (
    <footer className="container mx-auto py-8 sm:py-12 md:py-16 px-4 sm:px-6 md:px-10 lg:px-10">
      <div className="container mx-auto">
        <div className="grid gap-8 md:grid-cols-3 text-center md:text-left">
          {/* Logo and Social Icons */}
          <div className="flex flex-col items-center gap-4">
            <div className="flex flex-col items-center gap-2">
              <Image
                src="/footerLogo.svg"
                alt="Eagle Marketing Logo"
                width={200}
                height={30}
                className="object-contain"
              />
              <span className="text-xl text-white font-bold">
                Eagle Marketing
              </span>
            </div>
            <div className="flex gap-4">
              {[
                { 
                  platform: "Instagram", 
                  link: "https://www.instagram.com/the_eagle_marketing_?igsh=MTluaDF6OWJseWY0dg==",
                  icon: <FaInstagram size={20} />
                },
                { 
                  platform: "X", 
                  link: "https://x.com/TheEagleMarket?t=Xy-pgFvJ1NlkaSn1AjcvQw&s=09",
                  icon: <SiX size={18} />
                },
                { 
                  platform: "LinkedIn", 
                  link: "https://www.linkedin.com/in/eagle-marketing-9427b2352?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app",
                  icon: <FaLinkedinIn size={20} />
                }
              ].map(({platform, link, icon}, index) => (
                <a 
                  key={index} 
                  href={link} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="hover:text-gray-300"
                  aria-label={platform}
                >
                  <span className="sr-only">{platform}</span>
                  <div className="h-8 w-8 rounded-full bg-white text-gray-900 flex items-center justify-center">
                    {icon}
                  </div>
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-bold text-lg mb-4 text-white">Quick Links</h3>
            <ul className="space-y-2 text-white">
              {[
                { name: "About Us", link: "/about" },
                { name: "Blog", link: "/blog" },
                { name: "Contact", link: "/contact" },
              ].map((item, index) => (
                <li key={index}>
                  <a href={item.link} className="hover:text-gray-300">
                    {item.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-bold text-lg mb-4 text-white">
              We Lift Your Business to New Heights
            </h3>
            <div className="mt-2">
              <p className="text-sm mt-2 text-white leading-relaxed">
                Eagle Marketing is a results-driven agency specializing in email marketing 
                strategies that boost engagement, conversions, and customer retention. 
                We help businesses craft compelling campaigns, optimize deliverability, 
                and maximize ROI with data-driven solutions.
              </p>
              <div className="mt-4">
                <a href="/contact" className="inline-block text-white border border-white px-4 py-2 rounded hover:bg-white hover:text-gray-900 transition-colors duration-300">
                  Get Started
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="mt-8 text-center text-white text-sm pt-4 border-t border-white">
          &copy; {new Date().getFullYear()} Eagle Marketing. All rights
          reserved.
        </div>
      </div>
    </footer>
  );
}

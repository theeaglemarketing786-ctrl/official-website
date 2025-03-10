import Image from "next/image";
import Button from "@/components/ui/Button";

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
              <span className="text-xl text-white font-bold">Eagle Marketing</span>
            </div>
            <div className="flex gap-4">
              {["Facebook", "Twitter", "LinkedIn"].map((platform, index) => (
                <a key={index} href="#" className="hover:text-gray-400">
                  <span className="sr-only">{platform}</span>
                  <svg
                    className="h-8 w-8 p-1 rounded-full bg-white text-gray-900"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
                    {platform === "Facebook" && (
                      <path
                        fillRule="evenodd"
                        d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z"
                        clipRule="evenodd"
                      />
                    )}
                    {platform === "Twitter" && (
                      <path d="M8.29 20.251c7.547 0 11.675-6.253 11.675-11.675 0-.178 0-.355-.012-.53A8.348 8.348 0 0022 5.92a8.19 8.19 0 01-2.357.646 4.118 4.118 0 001.804-2.27 8.224 8.224 0 01-2.605.996 4.107 4.107 0 00-6.993 3.743 11.65 11.65 0 01-8.457-4.287 4.106 4.106 0 001.27 5.477A4.072 4.072 0 012.8 9.713v.052a4.105 4.105 0 003.292 4.022 4.095 4.095 0 01-1.853.07 4.108 4.108 0 003.834 2.85A8.233 8.233 0 012 18.407a11.616 11.616 0 006.29 1.84" />
                    )}
                    {platform === "LinkedIn" && (
                      <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                    )}
                  </svg>
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-bold text-lg mb-4">Quick Links</h3>
            <ul className="space-y-2 text-gray-900">
              {[
                { name: "About Us", link: "/about" },
                { name: "Blog", link: "/blog" },
                { name: "Contact", link: "/contact" }
              ].map((item, index) => (
                <li key={index}>
                  <a href={item.link} className="hover:text-white">
                    {item.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter Subscription */}
          <div>
            <h3 className="font-bold text-lg mb-4">Subscribe to Newsletter</h3>
            <div className="mt-2">
              <form className="flex flex-col gap-2">
                <input
                  type="email"
                  placeholder="Your email address"
                  className="px-4 py-2 rounded-md border focus:outline-none flex-grow"
                  required
                />
                <Button 
                  type="submit" 
                  variant="white"
                  size="md"
                  className="w-full md:w-auto"
                >
                  Subscribe
                </Button>
              </form>
              <p className="text-xs mt-2 text-gray-400">
                Get the latest news and updates delivered to your inbox.
              </p>
            </div>
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="mt-8 text-center text-gray-900 text-sm pt-4 border-t border-white">
          &copy; {new Date().getFullYear()} Eagle Marketing. All rights reserved.
        </div>
      </div>
    </footer>
  );
}

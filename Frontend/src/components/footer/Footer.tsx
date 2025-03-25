import Image from "next/image";
// import Button from "@/components/ui/Button";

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
              {["Instagram", "Twitter", "LinkedIn"].map((platform, index) => (
                <a key={index} href="#" className="hover:text-gray-300">
                  <span className="sr-only">{platform}</span>
                  <svg
                    className="h-8 w-8 p-1 rounded-full bg-white text-gray-900"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
                    {platform === "Instagram" && (
                      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 1.366.062 2.633.332 3.608 1.308.975.975 1.246 2.242 1.308 3.608.058 1.266.07 1.646.07 4.85s-.012 3.584-.07 4.85c-.062 1.366-.332 2.633-1.308 3.608-.975.975-2.242 1.246-3.608 1.308-1.266.058-1.646.07-4.85.07s-3.584-.012-4.85-.07c-1.366-.062-2.633-.332-3.608-1.308-.975-.975-1.246-2.242-1.308-3.608-.058-1.266-.07-1.646-.07-4.85s.012-3.584.07-4.85c.062-1.366.332-2.633 1.308-3.608.975-.975 2.242-1.246 3.608-1.308 1.266-.058 1.646-.07 4.85-.07zm0-2.163c-3.259 0-3.667.014-4.947.072-1.281.058-2.563.334-3.637 1.408-1.074 1.074-1.35 2.356-1.408 3.637-.058 1.28-.072 1.688-.072 4.947s.014 3.667.072 4.947c.058 1.281.334 2.563 1.408 3.637 1.074 1.074 2.356 1.35 3.637 1.408 1.28.058 1.688.072 4.947.072s3.667-.014 4.947-.072c1.281-.058 2.563-.334 3.637-1.408 1.074-1.074 1.35-2.356 1.408-3.637.058-1.28.072-1.688.072-4.947s-.014-3.667-.072-4.947c-.058-1.281-.334-2.563-1.408-3.637-1.074-1.074-2.356-1.35-3.637-1.408-1.28-.058-1.688-.072-4.947-.072zM12 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zm0 10.162a3.999 3.999 0 110-7.998 3.999 3.999 0 010 7.998zm6.406-11.845a1.44 1.44 0 11-2.88 0 1.44 1.44 0 012.88 0z" />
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

          {/* Newsletter Subscription */}
          <div>
            <h3 className="font-bold text-lg mb-4 text-white">
              We lift your Business like an Eagle flying high
            </h3>
            <div className="mt-2">
              {/* <form className="flex flex-col gap-2">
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
              </form> */}
              <p className="text-xs mt-2 text-white">
                precision-driven email marketing that soars above the rest
              </p>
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

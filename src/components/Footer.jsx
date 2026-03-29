import { ArrowRight } from "lucide-react";

const Footer = () => {
  return (
    <footer className="w-full px-4 py-8 sm:px-6 lg:px-2">
      <div className="mx-auto max-w-7xl">
        <div 
          className="relative overflow-hidden rounded-[2.5rem] px-8 py-16 sm:px-12 sm:py-20 lg:px-20 lg:py-24"
          style={{
            background: 'linear-gradient(180deg, hsl(220, 60%, 10%) 0%, hsl(190, 50%, 25%) 100%)'
          }}
        >
          {/* Main Content Grid */}
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
            {/* Left Section */}
            <div className="space-y-6">
              <p className="text-base font-light text-white/80 sm:text-lg">
                Tell us about your project
              </p>
              <h2 className="text-5xl font-light text-white sm:text-6xl lg:text-7xl xl:text-8xl">
                Let's talk
              </h2>
            </div>

            {/* Right Section */}
            <div className="space-y-12">
              {/* Newsletter Signup */}
              <div className="space-y-4">
                <h3 className="text-xl font-light text-white sm:text-2xl">
                  Get the latest inspiration & insights
                </h3>
                <form className="relative flex items-center">
                  <input
                    type="email"
                    placeholder="Your Email..."
                    className="w-full rounded-full bg-white px-6 py-4 pr-14 text-base text-gray-900 placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-white/20 sm:text-lg"
                  />
                  <button
                    type="submit"
                    className="absolute right-2 flex h-10 w-10 items-center justify-center rounded-full transition-all hover:scale-105"
                    style={{ backgroundColor: 'hsl(230, 70%, 60%)' }}
                    aria-label="Submit email"
                  >
                    <ArrowRight className="h-5 w-5 text-white" />
                  </button>
                </form>
              </div>

              {/* Navigation Links Grid */}
              <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:gap-12">
                {/* Column 1 */}
                <div className="space-y-3">
                  <a
                    href="#works"
                    className="block text-lg font-light text-white underline underline-offset-4 transition-opacity hover:opacity-70 sm:text-xl"
                  >
                    Works
                  </a>
                  <a
                    href="#expertise"
                    className="block text-lg font-light text-white underline underline-offset-4 transition-opacity hover:opacity-70 sm:text-xl"
                  >
                    Expertise
                  </a>
                  <a
                    href="#about"
                    className="block text-lg font-light text-white underline underline-offset-4 transition-opacity hover:opacity-70 sm:text-xl"
                  >
                    About
                  </a>
                  <a
                    href="#team"
                    className="block text-lg font-light text-white underline underline-offset-4 transition-opacity hover:opacity-70 sm:text-xl"
                  >
                    Team
                  </a>
                  <a
                    href="#awards"
                    className="block text-lg font-light text-white underline underline-offset-4 transition-opacity hover:opacity-70 sm:text-xl"
                  >
                    Awards
                  </a>
                </div>

                {/* Column 2 */}
                <div className="space-y-3">
                  <a
                    href="#blog"
                    className="block text-lg font-light text-white underline underline-offset-4 transition-opacity hover:opacity-70 sm:text-xl"
                  >
                    Blog
                  </a>
                  <a
                    href="#careers"
                    className="block text-lg font-light text-white underline underline-offset-4 transition-opacity hover:opacity-70 sm:text-xl"
                  >
                    Careers
                  </a>
                  <a
                    href="#partnerships"
                    className="block text-lg font-light text-white underline underline-offset-4 transition-opacity hover:opacity-70 sm:text-xl"
                  >
                    Partnerships
                  </a>
                  <a
                    href="#contact"
                    className="block text-lg font-light text-white underline underline-offset-4 transition-opacity hover:opacity-70 sm:text-xl"
                  >
                    Contact
                  </a>
                </div>

                {/* Column 3 - Contact Info */}
                <div className="col-span-2 space-y-3 sm:col-span-1">
                  <h4 className="text-lg font-light text-white sm:text-xl">
                    Head office
                  </h4>
                  <div className="space-y-2 text-base text-white/80 sm:text-lg">
                    <p className="font-light">2972 Westheimer Rd.</p>
                    <p className="font-light">Santa Ana, Illinois 85486</p>
                    <a
                      href="mailto:support@example.com"
                      className="block font-light transition-opacity hover:opacity-70"
                    >
                      support@example.com
                    </a>
                    <a
                      href="tel:+14065550120"
                      className="block font-light transition-opacity hover:opacity-70"
                      style={{ color: 'hsl(230, 70%, 60%)' }}
                    >
                      + (406) 555-0120
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Section */}
          <div className="mt-16 border-t border-white/10 pt-8">
            <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
              {/* Copyright */}
              <p className="text-sm text-white/70 sm:text-base">
                © 2025{" "}
                <span className="font-medium" style={{ color: 'hsl(230, 70%, 60%)' }}>
                  Diteck
                </span>
                . All Rights Reserved.
              </p>

              {/* Social Links */}
              <div className="flex items-center gap-6">
                <span className="text-sm text-white/70 sm:text-base">Follow Us</span>
                <a
                  href="#facebook"
                  className="text-sm text-white/70 transition-opacity hover:opacity-100 sm:text-base"
                >
                  Facebook
                </a>
                <span className="text-white/30">•</span>
                <a
                  href="#instagram"
                  className="text-sm text-white/70 transition-opacity hover:opacity-100 sm:text-base"
                >
                  Instagram
                </a>
                <span className="text-white/30">•</span>
                <a
                  href="#youtube"
                  className="text-sm text-white/70 transition-opacity hover:opacity-100 sm:text-base"
                >
                  Youtube
                </a>
                <span className="text-white/30">•</span>
                <a
                  href="#tiktok"
                  className="text-sm text-white/70 transition-opacity hover:opacity-100 sm:text-base"
                >
                  Tiktok
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

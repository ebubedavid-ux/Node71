import { useState } from "react";
import { Link } from "react-router-dom";
import { Menu, X, ChevronDown } from "lucide-react";
import AnimatedButton from "../components/AnimatedButton";

const Navigation = ({ className = "", bgStyle = {} }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isCompanyOpen, setIsCompanyOpen] = useState(false);

  const navItems = [
    { label: "Demos", path: "/", dropdown: false },
    {
      label: "Company",
      dropdown: true,
      items: [
        { name: "About Us", path: "/company/about" },
        { name: "Our Team", path: "/company/ourteam" },
        { name: "Core Values", path: "/company/corevalues" },
        { name: "Pricing Plans", path: "/company/pricing" },
        { name: "Career", path: "/company/career" },
        { name: "Testimonials", path: "/company/testimonials" },
        { name: "FAQs", path: "/company/faqs" },
      ],
    },
    { label: "Services", path: "/services", dropdown: false },
    { label: "Case Studies", path: "/casestudy", dropdown: false },
    { label: "News", path: "/news", dropdown: false },
    { label: "All Pages", path: "/all-pages", dropdown: false },
  ];

  return (
    <nav
      style={bgStyle}
      className={`w-full px-6 py-6 bg-transparent ${className}`}
    >
      <div className="max-w-[1400px] mx-auto flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <div className="flex flex-col gap-0.5">
            <div className="w-5 h-2.5 bg-[#6B7CFF] rounded-sm"></div>
            <div className="w-5 h-2.5 bg-[#6B7CFF] rounded-sm"></div>
          </div>
          <span className="text-2xl font-bold text-black tracking-tight">
            diteck
          </span>
        </div>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center bg-white rounded-3xl px-10 py-4 shadow-sm">
          {navItems.map((item, index) => (
            <div
              key={item.label}
              className="relative flex items-center gap-"
              onMouseEnter={() => item.dropdown && setIsCompanyOpen(true)}
              onMouseLeave={() => item.dropdown && setIsCompanyOpen(true)}
              
            >
              {!item.dropdown ? (
                <Link
                  to={item.path}
                  className="text-base font-medium text-black hover:text-[#6B7CFF] transition-colors flex items-center"
                >
                  {item.label}
                </Link>
              ) : (
                <>
                  <button
                    onClick={() => setIsCompanyOpen(!isCompanyOpen)}
                    className="flex items-center gap-1 text-base font-medium text-black hover:text-[#6B7CFF]"
                  >
                    {item.label}
                    <ChevronDown
                      className={`w-4 h-4 transition-transform duration-200 ${
                        isCompanyOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  {/* Dropdown */}
                  {isCompanyOpen && (
                    <div className="absolute left-0 top-full mt-3 w-52 bg-white shadow-lg rounded-lg py-2 z-50">
                      {item.items.map((sub) => (
                        <Link
                          key={sub.name}
                          to={sub.path}
                          className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 hover:text-[#6B7CFF]"
                        >
                          {sub.name}
                        </Link>
                      ))}
                    </div>
                  )}
                </>
              )}

              {/* Dot separator */}
              {index < navItems.length - 1 && (
                <span className="text-[#6B7CFF] text-sm ml-4 mr-4">•</span>
              )}
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="hidden md:block">
          <AnimatedButton>Get In Touch</AnimatedButton>
        </div>

        {/* Mobile Menu Button */}
        <div className="md:hidden">
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="p-2 rounded-md focus:outline-none focus:ring-2 focus:ring-[#6B7CFF]"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      {isOpen && (
        <div className="md:hidden mt-4 bg-white rounded-3xl shadow-sm p-4 flex flex-col gap-4">
          {navItems.map((item) =>
            item.dropdown ? (
              <div key={item.label}>
                <button
                  onClick={() => setIsCompanyOpen(!isCompanyOpen)}
                  className="flex justify-between w-full text-base font-medium text-black hover:text-[#6B7CFF]"
                >
                  {item.label}
                  <ChevronDown
                    className={`w-4 h-4 transition-transform ${
                      isCompanyOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {isCompanyOpen && (
                  <div className="mt-2 ml-4 flex flex-col gap-2">
                    {item.items.map((sub) => (
                      <Link
                        key={sub.name}
                        to={sub.path}
                        className="text-sm text-gray-700 hover:text-[#6B7CFF]"
                      >
                        {sub.name}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ) : (
              <Link
                key={item.label}
                to={item.path}
                className="text-base font-medium text-black hover:text-[#6B7CFF]"
              >
                {item.label}
              </Link>
            )
          )}
          <AnimatedButton className="mt-2 w-full">Get In Touch</AnimatedButton>
        </div>
      )}
    </nav>
  );
};

export default Navigation;

import React from "react";
import laurelIcon from "../../assets/laurel.png";
import cybercodeLogo from "../../assets/cybercode-logo.png";
import cybertechLogo from "../../assets/cybertech-logo.png";
import techgroupLogo from "../../assets/techgroup-logo.png";
import smartronicLogo from "../../assets/smartronic-logo.png";
import { animateScrollSections } from "../../utils/animations";
import { useEffect } from "react";

const CompanyAwards = () => {
    useEffect(() => {
      const cleanup = animateScrollSections();
      return () => cleanup(); // cleanup when unmounting
    }, []);
  
  const awards = [
    {
      logo: cybercodeLogo,
      title: "CyberCode Agency Awards",
      description: "Finalist of UK design agency awards",
      year: "2020",
    },
    {
      logo: cybertechLogo,
      title: "CyperTech Mobile App Development",
      description: "Honourable mention award 2022",
      year: "2021",
    },
    {
      logo: techgroupLogo,
      title: "Techgroup Awards",
      description: "UX UI Design Leader Companies",
      year: "2022",
    },
    {
      logo: smartronicLogo,
      title: "Smartronic Featured",
      description: "Interface Design Europe Award Winner",
      year: "2023",
    },
  ];

  return (
    <div className="min-h-screen flex flex-col gap-[5rem] lg:flex-row">
      {/* Sidebar */}
      <div className="w-full lg:w-auto lg:max-w-[16rem] flex-shrink-0 p-4 sm:p-6 lg:p-8 mb-6 lg:mb-0 flex justify-center lg:justify-start">
        <div className="popin flex items-center gap-2 sm:gap-3 border border-indigo-200 p-2 sm:p-2.5 rounded-xl max-w-xs lg:max-w-full h-[2.5rem] mt-[5.5rem]">
          <div className="w-2 h-2 bg-indigo-400"></div>
          <span className="text-base sm:text-base font-medium text-gray-700">
            Our achievements
          </span>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 px-4 sm:px-6 lg:px-16 py-8 lg:py-16">
        {/* Title */}
        <div className="slideup">
        <h1 className="text-4xl sm:text-5xl lg:text-7xl font-medium text-black mb-8 sm:mb-12 lg:mb-16 leading-tight text-center lg:text-left">
          Awards &<br />recognition
        </h1>
        </div>

        {/* Awards List */}
        <div className="space-y-12"> {/* Increased space between awards */}
          {awards.map((award, index) => (
            <div key={index}>
              <div className="flex flex-col lg:flex-row items-center lg:items-start gap-4 sm:gap-6 lg:gap-12">
                {/* Laurel + Logo */}
                <div className="flex items-center gap-2 lg:gap-6 w-full lg:w-80 justify-center lg:justify-start">
                  <img
                    src={laurelIcon}
                    alt="Laurel"
                    className="w-8 h-8 lg:w-12 lg:h-12 opacity-30"
                  />
                  <img
                    src={award.logo}
                    alt={award.title}
                    className="w-24 h-16 lg:w-32 lg:h-20 object-contain opacity-25"
                  />
                  <img
                    src={laurelIcon}
                    alt="Laurel"
                    className="w-8 h-8 lg:w-12 lg:h-12 opacity-30 scale-x-[-1]"
                  />
                </div>

                {/* Award Info */}
                <div className="flex-1 text-center lg:text-left">
                  <h3 className="text-xl sm:text-2xl font-semibold text-black mb-1">
                    {award.title}
                  </h3>
                  <p className="text-sm sm:text-base text-[#999999]">{award.description}</p>
                </div>

                {/* Year */}
                <div className="text-lg sm:text-xl font-medium text-black text-center lg:text-right mt-2 lg:mt-0">
                  {award.year}
                </div>
              </div>

              {/* Divider */}
              <div className="border-b border-[#d1d1d1] mt-6 lg:mt-8"></div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CompanyAwards;

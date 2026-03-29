import heroTeam from "../../assets/hero-team.jpg";
import professionalPortrait from "../../assets/professional-portrait.jpg";
import laptopMockup from "../../assets/laptop-mockup.png";
import { useEffect } from "react";
import { animateScrollSections } from "../../utils/animations";

const CompanyHero = () => {
    useEffect(() => {
      const cleanup = animateScrollSections();
      return () => cleanup(); // cleanup when unmounting
    }, []);
  
  return (
    <div
      style={{
        backgroundImage: `
          linear-gradient(
            to bottom,
            transparent 0%,          
            rgb(255, 237, 242) 35%,  
            rgb(250, 245, 255) 40%,  
            rgba(217, 207, 254, 1) 45%,  
            transparent 100%         
          )
        `,
        backgroundRepeat: 'no-repeat',
        backgroundSize: '100% 100%',
        backgroundPosition: 'center',
      }}
      className="min-h-screen"
    >
      {/* Hero Section */}
      <div className="relative w-full max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-12 pt-6">
        <div
          className="relative rounded-[3rem] overflow-hidden h-[350px] sm:h-[450px] md:h-[550px] lg:h-[650px] bg-cover bg-center"
          style={{ backgroundImage: `url(${heroTeam})` }}
        >
          {/* Dark Overlay */}
          <div className="absolute inset-0 bg-black/50"></div>

          {/* Hero Content */}
          <div className="relative z-10 p-4 sm:p-8 md:p-12 flex flex-col justify-center h-full">
            {/* Breadcrumb */}
            <div className="flex flex-wrap items-center gap-2 text-white/80 text-xs sm:text-sm mb-3 sm:mb-6">
              <span>Home</span>
              <span className="w-1.5 h-1.5 rounded-full bg-white/60"></span>
              <span>About Us</span>
            </div>

            {/* Heading */}
            <div className="max-w-full sm:max-w-xl md:max-w-2xl">
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-medium text-white mb-2 sm:mb-4 md:mb-6 leading-snug sm:leading-relaxed md:leading-tight">
                We are Diteck
              </h1>
              <p className="text-white text-sm sm:text-base md:text-lg leading-relaxed">
                We're a team of expert designers, web developers and marketers who've been delivering digital success for more than a decade.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Content Section */}
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-12 py-12">
        <div className="flex flex-col lg:flex-row lg:gap-8">
          {/* Left Column */}
          <div className="lg:w-1/4 mb-8 lg:mb-0">
            {/* Company Overview Button */}
            <div className="popin inline-flex items-center gap-2 mb-6 text-sm text-gray-700">
              <button className="px-4 py-2 rounded-xl border border-indigo-300 text-black font-medium flex items-center gap-2 hover:bg-white/10 transition-all duration-300">
                <span className="w-1.5 h-1.5 bg-indigo-400"></span>
                Company overview
              </button>
            </div>

            {/* Professional Image */}
            <div className="web rounded-3xl overflow-hidden">
              <img
                src={professionalPortrait}
                alt="Professional team member"
                className="w-full h-auto object-cover"
              />
            </div>
          </div>

          {/* Center Column */}
          <div className="lg:w-2/4 mb-8 lg:mb-0">
          <div className="slideup">
            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-medium text-gray-900 mb-4 sm:mb-6 md:mb-8 leading-snug">
              Bring new<br />digital ideas<br />to life
            </h2>
            </div>
            <div className="slideup">
            <p className="text-gray-800 text-base sm:text-lg md:text-xl leading-relaxed mb-4 sm:mb-6">
              We are a global technology provider who assists businesses to accelerate their digital transformation journey while achieving efficiency, scalability, and lower cost of ownership.
            </p>
            </div>
            <div className="slideup">
            <p className="text-gray-500 text-sm sm:text-base md:text-lg leading-relaxed">
              Whatever your ambition may be from embracing new digital capabilities to reimagining how your business operates, we can help you set a new standard of excellence and achieve unprecedented levels of value. Our team can assist you in transforming your business through latest tech capabilities to stay ahead of the curve.
            </p>
            </div>
          </div>

          {/* Right Column - CTA Card */}
          <div className="lg:w-1/4">
            <div className="bg-indigo-600 rounded-3xl p-6 sm:p-8 md:p-10 relative overflow-hidden">
              <div className="relative z-10 h-full flex flex-col">
                <div className="flex items-center gap-2 mb-4">
                  <div className="w-2 h-2 rounded-full bg-white"></div>
                  <span className="text-white text-sm sm:text-base">Just starting out?</span>
                </div>

                <h3 className="text-white text-2xl sm:text-3xl font-medium mb-4 sm:mb-6 leading-snug">
                  Download<br />a company<br />brochure
                </h3>

                <div className="woman mb-4 sm:mb-6">
                  <img
                    src={laptopMockup}
                    alt="Company brochure preview"
                    className="w-full h-auto"
                  />
                </div>

                <button className="flex items-center gap-2 bg-indigo-700 hover:bg-indigo-800 text-white px-4 sm:px-6 py-2 sm:py-3 rounded-full transition-colors mt-auto">
                  <span className="bg-white/20 rounded-full p-2">
                    <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </span>
                  <span className="font-medium text-sm sm:text-base">Get A Copy</span>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Statistics Section */}
        <div className="web mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { label: "years experience working", value: "25+" },
            { label: "qualified staff", value: "97+" },
            { label: "awards won", value: "18+" },
            { label: "projects completed", value: "475+" },
          ].map((stat, idx) => (
            <div key={idx} className="border-l-2 border-gray-300 pl-4 sm:pl-6 flex flex-col">
              <div className="flex items-center gap-2 mb-2">
                <div className="w-2 h-2 bg-indigo-600"></div>
                <span className="text-gray-700 text-sm sm:text-base">{stat.label}</span>
              </div>
              <div className="text-3xl sm:text-5xl md:text-6xl font-medium text-gray-900">
                {stat.value.includes('+') ? (
                  <>
                    {stat.value.split('+')[0]}
                    <sup className="text-xl sm:text-2xl md:text-4xl">+</sup>
                  </>
                ) : stat.value}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CompanyHero;

import professionalWorking from "../assets/resultsimg1.jpg";
import teamCelebration from "../assets/team-celebration.jpg";
import { useEffect } from "react";
import { animateScrollSections } from "../utils/animations";
  


const Results = () => {
  useEffect(() => {
    const cleanup = animateScrollSections();
    return () => cleanup(); // cleanup when unmounting
  }, []);

  return (
    <section className="w-full min-h-screen bg-[#f8f8ff] py-16 px-4 md:px-8 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Navigation */}
        <div className="mb-12">
          <div className="popin inline-flex items-center gap-2 text-sm text-gray-700">
            <button className="self-start px-5 py-2.5 rounded-xl border-indigo-200 border text-black text-sm font-medium flex items-center gap-2 hover:bg-white/10 transition-all duration-300">
              <span className="w-1.5 h-1.5  bg-indigo-400"></span>
              Why Choose Us
            </button>
          </div>
        </div>

        {/* Heading */}
        <div className="slideup text-center mb-16">
          <h2 className="text-5xl md:text-6xl lg:text-7xl font-normal text-black leading-tight">
            Results that we<br />successfully deliver
          </h2>
        </div>

        {/* Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Top Left - Professional Image */}
          <div className="rounded-3xl overflow-hidden ">
            <img 
              src={professionalWorking} 
              alt="Professional working at laptop" 
              className="w-full h-full object-cover aspect-square"
            />
          </div>

          {/* Top Middle - Projects Completed */}
          <div className="popin bg-white rounded-3xl p-8 flex flex-col justify-center">
            <div className="inline-flex items-center gap-2 text-sm text-gray-700 mb-6">
              <span className="w-2 h-2 rounded-full bg-[#5B6CF5]"></span>
              <span>projects completed</span>
            </div>
            <div className="text-7xl md:text-8xl font-bold text-black mb-4">
              184<sup className="text-5xl">+</sup>
            </div>
            <p className="text-gray-600 text-base">
              Over 400 successful projects delivered to our clients worldwide.
            </p>
          </div>

          {/* Right - Team Celebration (spans 2 rows) */}
          <div className="row-span-1 lg:row-span-2 rounded-3xl overflow-hidden  relative">
            <img 
              src={teamCelebration} 
              alt="Team celebrating success" 
              className="w-full h-full object-cover"
            />
            {/* Circular Badge */}
            <div className="absolute top-8 right-8 w-32 h-32">
              <div className="relative w-full h-full">
                <div className="absolute inset-0 bg-white rounded-full shadow-xl flex items-center justify-center">
                  <div className="w-16 h-16 bg-[#5B6CF5] rounded-full flex items-center justify-center">
                    <div className="grid grid-cols-2 gap-0.5">
                      <div className="w-2 h-2 bg-white rounded-sm"></div>
                      <div className="w-2 h-2 bg-white rounded-sm"></div>
                      <div className="w-2 h-2 bg-white rounded-sm"></div>
                      <div className="w-2 h-2 bg-white rounded-sm opacity-50"></div>
                    </div>
                  </div>
                </div>
                <svg className="absolute inset-0 w-full h-full" viewBox="0 0 128 128">
                  <path
                    id="circlePath"
                    d="M 64, 64 m -54, 0 a 54,54 0 1,1 108,0 a 54,54 0 1,1 -108,0"
                    fill="none"
                  />
                  <text className="text-[9px] font-medium uppercase tracking-wider fill-black">
                    <textPath href="#circlePath" startOffset="0%">
                      IT SOLUTION • BUSINESS • DEVELOPMENT •
                    </textPath>
                  </text>
                </svg>
              </div>
            </div>
          </div>

          {/* Bottom Left - Satisfied Customers */}
          <div className="popin bg-white rounded-3xl p-8 flex flex-col justify-center">
            <div className="inline-flex items-center gap-2 text-sm text-gray-700 mb-6">
              <span className="w-2 h-2 rounded-full bg-[#5B6CF5]"></span>
              <span>satisfied customers</span>
            </div>
            <div className="text-7xl md:text-8xl font-bold text-black mb-4">
              24<sup className="text-5xl">%</sup>
            </div>
            <p className="text-gray-600 text-base">
              A 98% satisfaction rate across all our consulting services.
            </p>
          </div>

          {/* Bottom Middle - Hours Saved */}
          <div className="popin bg-white rounded-3xl p-8 flex flex-col justify-center">
            <div className="inline-flex items-center gap-2 text-sm text-gray-700 mb-6">
              <span className="w-2 h-2 rounded-full bg-[#5B6CF5]"></span>
              <span>hours saved</span>
            </div>
            <div className="text-7xl md:text-8xl font-bold text-black mb-4">
              211K<sup className="text-5xl">+</sup>
            </div>
            <p className="text-gray-600 text-base">
              Our efficiency strategies have saved clients over 800,000 hours collectively.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Results;

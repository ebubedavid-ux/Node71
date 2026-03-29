import { ArrowRight, ArrowUp } from "lucide-react";
import { animateScrollSections } from "../../utils/animations";
import { useEffect } from "react";

const CompanyBusiness = () => {
    useEffect(() => {
      const cleanup = animateScrollSections();
      return () => cleanup(); // cleanup when unmounting
    }, []);
  
  return (
    <div className="min-h-screen bg-transparent px-3 relative">
      {/* Main Container */}
      <div className="max-w-7xl mx-auto bg-gradient-to-br from-[#1a2456] via-[#3a3d5f] to-[#4a3d6f] rounded-[3rem] p-8 md:p-16 relative overflow-hidden shadow-2xl">
        
        {/* Explore Company Button - Top Left */}
        <div className="popin">
        <button className="absolute top-8 left-8 px-6 py-3 border border-white/30 rounded-full text-white text-sm hover:bg-white/10 transition-all duration-300">
          Explore company
        </button>
        </div>

        {/* Scroll Up Button - Top Right */}
        <button className="absolute top-8 right-8 w-14 h-14 bg-white rounded-full flex items-center justify-center hover:bg-gray-100 transition-all duration-300 shadow-lg">
          <ArrowUp className="w-5 h-5 text-gray-800" />
        </button>

        {/* Main Heading */}
        <div className="slideup text-center mt-16 mb-20">
          <h1 className="text-5xl md:text-7xl font-medium  text-white leading-tight">
            Business partner<br />you can trust
          </h1>
        </div>

        {/* Three Cards Grid */}
        <div className="slideup grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          
          {/* Card 1 - Our Vision */}
          <div className="relative bg-gradient-to-br from-[#1e3a5f]/80 via-[#2d4a6f]/60 to-[#3d5a7f]/40 backdrop-blur-sm rounded-3xl p-8 border border-white/10 hover:border-white/20 transition-all duration-300">
            <div className="mb-16">
              <span className="text-5xl font-light text-[#6b7fd7]">01.</span>
            </div>
            
            <h2 className="text-3xl font-medium text-white mb-4">Our Vision</h2>
            <p className="text-gray-300 text-base leading-relaxed mb-8">
              Process faster and better so that you can maintain your market advantage and leadership.
            </p>
            
            <button className="flex items-center gap-3 bg-[#6b7fd7] hover:bg-[#5a6ec6] text-white px-6 py-3 rounded-xl transition-all duration-300">
              <ArrowRight className="w-5 h-5" />
              <span className="font-medium">Contact Us</span>
            </button>
          </div>

          {/* Card 2 - What We Do */}
          <div className="relative bg-gradient-to-br from-[#3a3d5f]/80 via-[#4a4d6f]/60 to-[#5a5d7f]/40 backdrop-blur-sm rounded-3xl p-8 border border-white/10 hover:border-white/20 transition-all duration-300">
            <div className="mb-16">
              <span className="text-5xl font-light text-[#6b7fd7]">02.</span>
            </div>
            
            <h2 className="text-3xl font-medium  text-white mb-4">What We Do</h2>
            <p className="text-gray-300 text-base leading-relaxed mb-8">
              Humanizing tech for the competitive landscape for meaning-driven technology innovations
            </p>
            
            <button className="flex items-center gap-3 bg-[#6b7fd7] hover:bg-[#5a6ec6] text-white px-6 py-3 rounded-xl transition-all duration-300">
              <ArrowRight className="w-5 h-5" />
              <span className="font-medium">Our Solutions</span>
            </button>
          </div>

          {/* Card 3 - Core Values */}
          <div className="relative bg-gradient-to-br from-[#4a3d6f]/80 via-[#5a4d7f]/60 to-[#6a5d8f]/40 backdrop-blur-sm rounded-3xl p-8 border border-white/10 hover:border-white/20 transition-all duration-300">
            <div className="mb-16">
              <span className="text-5xl font-light text-[#6b7fd7]">03.</span>
            </div>
            
            <h2 className="text-3xl font-medium  text-white mb-4">Core Values</h2>
            <p className="text-gray-300 text-base leading-relaxed mb-8">
              Redefining business solutions with reliable systems and dedicated services, serving holistic solutions.
            </p>
            
            <button className="flex items-center gap-3 bg-[#6b7fd7] hover:bg-[#5a6ec6] text-white px-6 py-3 rounded-xl transition-all duration-300">
              <ArrowRight className="w-5 h-5" />
              <span className="font-medium">Discover More</span>
            </button>
          </div>
        </div>

        {/* Scroll Up Button - Middle Right */}
        <button className="absolute top-1/2 right-8 transform -translate-y-1/2 w-14 h-14 bg-[#6b7fd7] hover:bg-[#5a6ec6] rounded-full flex items-center justify-center transition-all duration-300 shadow-lg">
          <ArrowUp className="w-5 h-5 text-white" />
        </button>

        {/* Scroll Up Button - Bottom Right */}
        <button className="absolute bottom-8 right-8 w-14 h-14 bg-white rounded-full flex items-center justify-center hover:bg-gray-100 transition-all duration-300 shadow-lg">
          <ArrowUp className="w-5 h-5 text-gray-800" />
        </button>
      </div>
    </div>
  );
};

export default CompanyBusiness;

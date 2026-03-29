import { ArrowRight } from "lucide-react";
import handshakeBg from "../../assets/handshake-bg.jpg";
import { animateScrollSections } from "../../utils/animations";
import { useEffect } from "react";

const CompanyGetStarted = () => {
    useEffect(() => {
      const cleanup = animateScrollSections();
      return () => cleanup(); // cleanup when unmounting
    }, []);
  
  return (
    <section className="w-full min-h-screen flex items-center justify-center p-4 sm:p-4 md:p-2">
      <div className="relative w-full max-w-[1400px] h-[400px] sm:h-[700px] md:h-[800px] rounded-[3rem] overflow-hidden">
        {/* Background Image with Overlay */}
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${handshakeBg})` }}
        >
          <div className="absolute inset-0 bg-black/40"></div>
        </div>
        
        {/* Content */}
        <div className="relative z-10 flex flex-col items-center justify-center h-full px-6 sm:px-12 text-center">
          {/* Connect Badge */}
           <div className="slideup flex items-center gap-3 h-10 px-2 mt-20 mb-10 border border-white p-2 px-4 rounded-xl">
            <div className="w-2 h-2  bg-indigo-400"></div>
            <span className="text-base   font-medium text-white">

Connect with us</span>
          </div>
          
          {/* Main Headline */}
          <h1 className="slideup text-white text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-medium leading-tight max-w-5xl mb-8 sm:mb-12">
            We are committed to delivering only the best
          </h1>
          
          {/* Get Started Button */}
          <div className="slideup">
          <button className="inline-flex items-center gap-3 px-8 py-4 rounded-full bg-white text-gray-900 font-semibold text-base sm:text-lg hover:bg-gray-100 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105">
            <span className="flex items-center justify-center w-10 h-10 rounded-xl bg-[#6366f1]">
              <ArrowRight className="w-5 h-5 text-white" />
            </span>
            <span>Get Started</span>
          </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CompanyGetStarted;

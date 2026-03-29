import { ArrowRight, Smartphone, Globe, Megaphone } from "lucide-react";
import consultantImage from "../assets/comp.png";
import AnimatedButton from "../components/AnimatedButton";
import { useEffect } from "react";
import { animateScrollSections } from "../utils/animations";

const AboutSection = () => {

  useEffect(() => {
    const cleanup = animateScrollSections();
    return () => cleanup(); // cleanup when unmounting
  }, []);




  return (
    <section className="min-h-screen bg-[hsl(var(--background))] py-16 px-6 md:px-12 lg:px-8">
      <div className="max-w-7xl mx-auto">
      <div className="mb-16 flex flex-col md:flex-row items-start gap-40">
        {/* Left */}
        <div className=" flex-shrink-0 flex justify-center w-48">
          <div className="popin flex items-center justify-center w-40 h-10 rounded-2xl   bg-[hsl(var(--badge-background))]">
            <button className="self-start px-5 py-2.5 rounded-xl border border-indigo-200 text-black text-sm font-medium flex items-center gap-2 hover:bg-white/10 transition-all duration-300">
                    <span className="w-1.5 h-1.5  bg-indigo-400"></span>
                    Who We Are
                  </button>
          </div>
        </div>

  {/* Right */}
  <div className="flex-1 max-w-3xl">
    <h1 className="slideup text-5xl md:text-6xl lg:text-7xl font-medium text-[hsl(var(--heading))] mb-6 leading-tight">
      Your partners for<br />digital success
    </h1>
    <p className="slideup text-lg md:text-xl text-[hsl(var(--body-text))] leading-relaxed">
      We're a team of expert designers, web developers and marketers who've been delivering digital success for more than a decade. We excel at marketing websites, innovative web apps and mobile applications.
    </p>
     

  </div>
</div>


        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {/* Web Design Agency Card */}
          <div className="web bg-[hsl(var(--card))] h-118 rounded-3xl p-8 hover:shadow-md transition-shadow">
            <div className="w-24 h-24 mb-6 flex items-center justify-center">
              <svg width="96" height="96" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect x="20" y="18" width="24" height="32" rx="4" stroke="hsl(var(--accent))" strokeWidth="1.5"/>
                <circle cx="32" cy="30" r="6" stroke="hsl(var(--accent))" strokeWidth="1.5"/>
                <line x1="24" y1="12" x2="24" y2="18" stroke="hsl(var(--accent))" strokeWidth="1.5" strokeLinecap="round"/>
                <line x1="40" y1="12" x2="40" y2="18" stroke="hsl(var(--accent))" strokeWidth="1.5" strokeLinecap="round"/>
                <line x1="32" y1="10" x2="32" y2="18" stroke="hsl(var(--accent))" strokeWidth="1.5" strokeLinecap="round"/>
                <line x1="20" y1="10" x2="44" y2="10" stroke="hsl(var(--accent))" strokeWidth="1.5" strokeLinecap="round"/>
                <circle cx="32" cy="45" r="2" fill="hsl(var(--accent))"/>
              </svg>
            </div>
            
            <h3 className="text-3xl font-medium text-[hsl(var(--heading))] mt-16 mb-4">
              Web Design<br />Agency
            </h3>
            
            <p className="text-[hsl(var(--body-text))] leading-relaxed">
              As a leading web design and digital agency, our design and development specialists take all measures to ensure your website works like no other.
            </p>
          </div>

          {/* Mobile App Development Card */}
          <div className="mobile  bg-[hsl(var(--card))] rounded-3xl p-8  hover:shadow-md transition-shadow">
            <div className="w-24 h-24 mb-6 flex items-center justify-center">
              <svg width="96" height="96" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect x="16" y="12" width="32" height="40" rx="2" stroke="hsl(var(--accent))" strokeWidth="1.5"/>
                <rect x="20" y="16" width="24" height="2" rx="1" fill="hsl(var(--accent))"/>
                <path d="M32 32L28 28M32 32L36 28M32 32V40" stroke="hsl(var(--accent))" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                <circle cx="32" cy="40" r="6" stroke="hsl(var(--accent))" strokeWidth="1.5"/>
              </svg>
            </div>
            
            <h3 className="text-3xl mt-16 font-medium text-[hsl(var(--heading))] mb-4">
              Mobile App<br />Development
            </h3>
            
            <p className="text-[hsl(var(--body-text))] leading-relaxed">
              We're can guide you through the whole process of delivering first class apps from start to finish.
            </p>
          </div>

          {/* Digital Marketing Card */}
          <div className="digital bg-[hsl(var(--card))] rounded-3xl p-8  hover:shadow-md transition-shadow">
            <div className="w-24 h-24 mb-6 flex items-center justify-center">
              <svg width="96" height="96" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect x="16" y="24" width="32" height="24" rx="2" stroke="hsl(var(--accent))" strokeWidth="1.5" strokeDasharray="4 4"/>
                <path d="M24 16V24M40 16V24M32 16V24" stroke="hsl(var(--accent))" strokeWidth="1.5" strokeLinecap="round"/>
                <path d="M22 32H26M28 38H34M36 32H42" stroke="hsl(var(--accent))" strokeWidth="1.5" strokeLinecap="round"/>
                <text x="32" y="40" textAnchor="middle" fill="hsl(var(--accent))" fontSize="20" fontWeight="bold">A</text>
              </svg>
            </div>
            
            <h3 className="text-3xl mt-16 font-medium text-[hsl(var(--heading))] mb-4">
              Digital<br />Marketing
            </h3>
            
            <p className="text-[hsl(var(--body-text))] leading-relaxed">
              Now more than ever, your digital presence is vital. Wherever your customers can find you, you need to make an impact.
            </p>
          </div>

          {/* CTA Card */}
          <div className="woman bg-gradient-to-br from-[hsl(235,70%,60%)] to-[hsl(250,70%,55%)] rounded-3xl p-8 relative overflow-hidden shadow-lg hover:shadow-xl transition-shadow">
            <div className="relative  ">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full  backdrop-blur-sm mb-6">
                <div className="w-2 h-2  bg-white"></div>
                <span className="text-sm font-medium text-white">Need help</span>
              </div>
              
              <h3 className="text-3xl font-bold text-white mb-32">
                Free advice<br />Book a call
              </h3>
              
      
    
              <AnimatedButton className='z-10 relative top-20'>Let's talk</AnimatedButton>
            </div>
            
            <div className="absolute bottom-0 right-0  h-100">
              <img 
                src={consultantImage} 
                alt="Customer support consultant" 
                className="w-full h-full object-cover object-top rounded-tl-[3rem]"
              />
            </div>
             
    
  
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;

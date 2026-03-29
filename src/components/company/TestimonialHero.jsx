import heroTeam from "../../assets/hero-team.jpg";
import professionalPortrait from "../../assets/professional-portrait.jpg";
import laptopMockup from "../../assets/laptop-mockup.png";
import { animateScrollSections } from "../../utils/animations";
import { useEffect } from "react";

const  TestimonialHero = () => {
    useEffect(() => {
        const cleanup = animateScrollSections();
        return () => cleanup(); // cleanup when unmounting
      }, []);
    
  return (
     <div
       style={{
         backgroundImage: `
           linear-gradient(
             to top,
             rgb(255, 237, 242) 0%,      /* pink-100 */
             rgb(250, 245, 255) 10%,     /* purple-50 */
             rgba(217, 207, 254, 1) 20%, /* cyan-100 */
             transparent 100%
           )
         `,
       }}
       className="min-h-"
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
               <span>
 
Testimonials</span>
             </div>
 
             {/* Heading */}
             <div className="max-w-full sm:max-w-xl md:max-w-2xl">
               <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-medium tracking-tight text-white mb-2 sm:mb-4 md:mb-6 leading-snug sm:leading-relaxed md:leading-tight">
                
 
Testimonials
               </h1>
               <p className="text-white text-sm sm:text-base md:text-lg leading-relaxed">
                 

As a leading innovator in the tech industry, we specialize in delivering advanced solutions that empower businesses to thrive in the digital age.
               </p>
             </div>
           </div>
         </div>
       </div>
     </div>
  );
};

export default  TestimonialHero;
 


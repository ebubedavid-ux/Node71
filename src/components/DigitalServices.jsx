import { useState } from "react";
import { ArrowRight, X, Plus } from "lucide-react";
import meetingImage from "../assets/meeting2-room.jpg";
import { useEffect } from "react";
import { animateScrollSections } from "../utils/animations";

const DigitalServices = () => {
  const [expandedService, setExpandedService] = useState(0);

  
  useEffect(() => {
    const cleanup = animateScrollSections();
    return () => cleanup(); // cleanup when unmounting
  }, []);


  const services = [
    {
      title: "Advanced Analytics",
      description: "Our strategic solutions unlock opportunities and solve business problems.",
      tags: ["Banner Design", "Graphic Design", "Logo Design"]
    },
    {
      title: "Marketing Strategy",
      description: "Comprehensive marketing solutions to amplify your brand presence.",
      tags: ["SEO", "Content Marketing", "Social Media"]
    },
    {
      title: "System and Software",
      description: "Custom software solutions tailored to your business needs.",
      tags: ["Custom Apps", "Integration", "Automation"]
    },
    {
      title: "Digital Strategy",
      description: "Strategic digital transformation to modernize your business.",
      tags: ["Consulting", "Planning", "Implementation"]
    },
    {
      title: "Web Development",
      description: "Modern, responsive websites that drive results.",
      tags: ["React", "E-commerce", "CMS"]
    }
  ];

  return (
    <div className="min-h-screen flex items-center justify-center p-4 lg:px-2 sm:p-8 bg-[#f8f8ff]">
      <div className="w-full max-w-7xl bg-gradient-to-br from-[#0f1d3d] via-[#1a2d4f] to-[#2d5565] rounded-[2.5rem] p-8 sm:p-12 lg:p-16 shadow-2xl">
        <div className="flex flex-col lg:flex-row gap-8 lg:gap-12">
          {/* Left Column - Image Section */}
          <div className="lg:w-5/12 flex flex-col gap-6">
           <div className="popin">
            <button className=" self-start px-5 py-2.5 rounded-xl border border-white/20 text-white text-sm font-medium flex items-center gap-2 hover:bg-white/10 transition-all duration-300">
              <span className="w-1.5 h-1.5  bg-indigo-400"></span>
              Our services
            </button>
            </div>
            
            <div className="relative rounded-3xl overflow-hidden shadow-2xl group">
              <img 
                src={meetingImage} 
                alt="Team collaboration" 
                className="w-full h-auto object-cover"
              />
              <button className="absolute bottom-6 right-6 w-12 h-12 rounded-full bg-[#5b7ff5] flex items-center justify-center shadow-lg hover:bg-[#4a6fe4] transition-all duration-300 group-hover:scale-110">
                <ArrowRight className="w-5 h-5 text-white" />
              </button>
            </div>
          </div>

          {/* Right Column - Services Section */}
          <div className="lg:w-7/12 flex flex-col gap-8">
            <div className="slideup">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-normal text-white leading-tight mb-8">
                Digital services to grow your business
              </h1>
              <div className="w-full h-px bg-white/20"></div>
            </div>

            {/* Services Accordion */}
            <div className="slideup flex flex-col gap-4">
              {services.map((service, index) => (
                <div key={index} className="border-b border-white/10 pb-4">
                  <button
                    onClick={() => setExpandedService(expandedService === index ? -1 : index)}
                    className="w-full flex items-center justify-between text-left group"
                  >
                    <h3 className={`text-2xl sm:text-3xl font-semibold transition-all duration-300 ${
                      expandedService === index ? 'text-white' : 'text-white/60'
                    } group-hover:text-white`}>
                      {service.title}
                    </h3>
                    <div className="flex-shrink-0 ml-4">
                      {expandedService === index ? (
                        <X className="w-6 h-6 text-white" />
                      ) : (
                        <Plus className="w-6 h-6 text-white/60 group-hover:text-white transition-colors" />
                      )}
                    </div>
                  </button>
                  
                  {expandedService === index && (
                    <div className="mt-4 animate-in fade-in slide-in-from-top-2 duration-300">
                      <p className="text-white/80 text-base sm:text-lg mb-4 leading-relaxed">
                        {service.description}
                      </p>
                      <div className="flex flex-wrap gap-3">
                        {service.tags.map((tag, tagIndex) => (
                          <span
                            key={tagIndex}
                            className="px-4 py-2 rounded-full border border-white/20 text-white text-sm font-medium hover:bg-white/10 transition-all duration-300"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>

            {/* View All Services Button */}
            <button className="self-start mt-4 px-6 py-3 rounded-full bg-[#5b7ff5] text-white font-semibold flex items-center gap-2 hover:bg-[#4a6fe4] transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-105">
              <ArrowRight className="w-5 h-5" />
              View All Services
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DigitalServices;

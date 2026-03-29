import React, { useState, useRef, useEffect } from 'react';
import gsap from 'gsap';
import businessMeeting from '../../assets/business-meeting.jpg';
import customizedSolutions from '../../assets/customized-solutions.jpg';
import improvedPerformance from '../../assets/improved-performance.jpg';
import { animateScrollSections } from "../../utils/animations";

const Services2 = () => {
  const [activeService, setActiveService] = useState(2);
  const imageRef = useRef(null);
  const imageInnerRef = useRef(null);

  useEffect(() => {
      const cleanup = animateScrollSections();
      return () => cleanup(); // cleanup when unmounting
    }, []); 

  const services = [
    {
      id: 1,
      number: '01',
      title: 'Customized Solutions',
      description: 'Building strong media connections to elevate your brand\'s visibility and credibility.',
      image: customizedSolutions
    },
    {
      id: 2,
      number: '02',
      title: 'Expert Teams',
      description: 'We\'re a team of strategic working globally with largest brands. We believe that progress only happens.',
      image: businessMeeting
    },
    {
      id: 3,
      number: '03',
      title: 'Improved Performance',
      description: 'Crafting brand strategies to establish a strong and lasting market presence.',
      image: improvedPerformance
    }
  ];

  const handleServiceHover = (serviceId) => {
    if (serviceId === activeService) return;
    
    const tl = gsap.timeline();
    
    // Slide up and fade out current image
    tl.to(imageInnerRef.current, {
      y: -50,
      opacity: 0,
      duration: 0.3,
      ease: 'power2.in',
      onComplete: () => {
        setActiveService(serviceId);
      }
    });
    
    // Slide in new image from bottom
    tl.fromTo(imageInnerRef.current, 
      { y: 50, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.4, ease: 'power2.out' }
    );
  };
  return (
  <div className="relative min-h-screen mx-5 py-32">
  {/* Background text behind content */}
  <div className="slidedown absolute left-0 right-0 bottom-110 lg:bottom-140inset-0 flex items-center justify-center overflow-hidden pointer-events-none z-0">
    <h2 className="text-[10rem]  bottom-[3rem] sm:text-[14rem] lg:text-[16rem] font-extrabold text-gray-200/30 uppercase tracking-tighter select-none whitespace-nowrap">
      why choose us
    </h2>
  </div>

  {/* Foreground content */}
  <div
    style={{
      backgroundImage: `
        linear-gradient(
          to top,
          rgb(255, 237, 242) 0%,
          rgb(250, 245, 255) 5%,
          transparent 100%
        )
      `,
    }}
    className="relative z-10 bg-white/80 backdrop-blur-sm rounded-[3rem] overflow-hidden shadow-xl max-w-7xl mx-auto p-12 sm:p-16 lg:p-20"
  >
    {/* Top left bullet */}
    <div className="mb-16">
      <div className="popin flex items-center border border-indigo-200 px-4 py-2 rounded-xl w-40 gap-3">
        <span className="w-2 h-2 bg-indigo-400"></span>
        <span className="text-sm font-medium">Why choose us</span>
      </div>
    </div>

{/* Content */}
<div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start lg:items-center">
  {/* Left Column - Image */}
  <div className="relative w-full">
    <div className="rounded-3xl overflow-hidden shadow-2xl">
      <img
        ref={imageInnerRef}
        src={services.find((s) => s.id === activeService)?.image}
        alt="Business service"
        className="w-full h-auto object-cover"
      />
    </div>
  </div>

  {/* Right Column - Text */}
  <div className="slideup space-y-8 sm:space-y-10 lg:space-y-12">
    <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-medium text-gray-900 leading-snug sm:leading-tight lg:leading-tight">
      Reimagined user experiences
    </h2>

    <div className="space-y-6 sm:space-y-8">
      {services.map((service) => (
        <div
          key={service.id}
          className="flex flex-col sm:flex-row gap-4 sm:gap-6 cursor-pointer transition-all duration-300"
          onMouseEnter={() => handleServiceHover(service.id)}
        >
          <span
            className={`text-3xl sm:text-4xl md:text-4xl lg:text-4xl font-light flex-shrink-0 transition-colors duration-300 ${
              activeService === service.id
                ? "text-blue-600"
                : "text-blue-300"
            }`}
          >
            {service.number}.
          </span>
          <div>
            <h3
              className={`text-xl sm:text-2xl md:text-2xl lg:text-2xl mb-1 sm:mb-2 transition-all duration-300 ${
                activeService === service.id
                  ? "font-bold text-gray-900"
                  : "font-medium text-gray-400"
              }`}
            >
              {service.title}
            </h3>
            <p
              className={`text-sm sm:text-base md:text-base lg:text-base leading-relaxed transition-colors duration-300 ${
                activeService === service.id
                  ? "text-gray-900"
                  : "text-gray-400"
              }`}
            >
              {service.description}
            </p>
          </div>
        </div>
      ))}
    </div>
  </div>
</div>

  </div>
</div>


  );
};

export default Services2;

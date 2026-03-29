import { useState } from "react";
import { animateScrollSections } from "../../utils/animations";
import { useEffect } from "react";

const CompanyTestimonial = () => {
   const [activeTestimonial, setActiveTestimonial] = useState(0);

 useEffect(() => {
      const cleanup = animateScrollSections();
      return () => cleanup(); // cleanup when unmounting
    }, []); 
     const testimonials = [
    {
      quote: "Your staff is very courteous and quick to respond to any service call we might have. Highly recommended.",
      author: "Jane Cooper",
      title: "Google Co-Founder",
    },
  ];

  return (
     <div className="min-h-screen  relative overflow-hidden">
          

      {/* Testimonials Section */}
      <div className="relative mt-16 max-w-7xl mx-auto px-2 sm:px-12 lg:px-8 py-20">
        {/* Large background text */}
        <div className="absolute left-0 right-0 bottom-110 lg:bottom-130 overflow-hidden pointer-events-none">
          <h2 className="slidedown text-[12rem] sm:text-[16rem] lg:text-[12rem] ml-20 mb-10 font-normal text-white leading-none whitespace-nowrap">
            testimonials
          </h2>
        </div>

       
        {/* Content Card */}
        <div className="relative bg-white rounded-[3rem] p-12 sm:p-16 lg:p-20 shadow-xl max-w-8xl">
          <div className="popin flex items-center gap-3 mb-12">
            <div className="w-2 h-2 rounded-full bg-[#5b7cff]"></div>
            <span className="text-sm text-[#6b7280] font-medium">Hear from customer</span>
          </div>

          <blockquote className="mb-12">
            <p className="text-3xl sm:text-4xl lg:text-5xl font-medium text-[#1a1a1a] leading-tight mb-8">
              "{testimonials[activeTestimonial].quote}"
            </p>
            <footer className="flex items-center gap-3">
              <cite className="not-italic font-semibold text-[#1a1a1a] text-lg">
                {testimonials[activeTestimonial].author}
              </cite>
              <span className="text-[#6b7280]">•</span>
              <span className="text-[#6b7280] text-lg">
                {testimonials[activeTestimonial].title}
              </span>
            </footer>
          </blockquote>

          {/* Pagination Dots */}
          <div className="flex items-center gap-3 justify-center">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setActiveTestimonial(index)}
                className={`w-2.5 h-2.5 rounded-full transition-all ${
                  index === activeTestimonial
                    ? "bg-[#5b7cff] w-8"
                    : "bg-[#d1d5db] hover:bg-[#9ca3af]"
                }`}
                aria-label={`Go to testimonial ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CompanyTestimonial

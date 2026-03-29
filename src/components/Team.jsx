import teamMember1 from "../assets/team-member-1.jpg";
import teamMember2 from "../assets/team-member-2.jpg";
import teamMember3 from "../assets/team-member-3.jpg";
import teamMember4 from "../assets/team-member-4.jpg";
//import gradientBlob from "../assets/gradient-blob.png";
import { useState } from "react";
import { useEffect } from "react";
import { animateScrollSections } from "../utils/animations";

const Team = () => {

    useEffect(() => {
      const cleanup = animateScrollSections();
      return () => cleanup(); // cleanup when unmounting
    }, []);
  
  const [activeTestimonial, setActiveTestimonial] = useState(0);

  const teamMembers = [
    {
      name: "Marvin Jones",
      role: "Ceo • Founder",
      image: teamMember1,
    },
    {
      name: "Arlene Bell",
      role: "Chief Marketing",
      image: teamMember2,
    },
    {
      name: "Guy Hawkins",
      role: "Executive Admin",
      image: teamMember3,
    },
    {
      name: "Cody Fisher",
      role: "Office Manager",
      image: teamMember4,
    },
  ];

  const testimonials = [
    {
      quote: "Your staff is very courteous and quick to respond to any service call we might have. Highly recommended.",
      author: "Jane Cooper",
      title: "Google Co-Founder",
    },
  ];

  return (
    <div className="min-h-screen bg-transparent relative overflow-hidden">
      {/* Team Section */}
      <div className="max-w-7xl mx-auto px-6 sm:px-12 lg:px-16 py-20">
       <div className="max-w-7xl mx-auto px-6 sm:px-12 lg:px-16 py-20">
          {/* Header Section */}
          <div className="flex flex-col md:flex-row md:items-center md:justify-between mb- md:mb-40 gap-6 md:gap-0 relative">
            {/* Badge */}
            <div className="popin flex items-center gap-3 border border-indigo-200 p-2 px-4 rounded-xl self-start md:self-auto">
              <div className="w-2 h-2 bg-indigo-400"></div>
              <span className="text-sm md:text-base font-medium text-gray-700">Our expert crew</span>
            </div>

            {/* Main Heading */}
            <h1 className="slideup text-3xl sm:text-4xl md:text-7xl font-medium tracking-tight text-gray-900 leading-snug md:leading-tight text-center md:text-left">
              Meet the<br className="block" />leadership<br className="block" />team
            </h1>

            {/* Description */}
            <div className="slideup text-gray-600 text-sm sm:text-md md:text-md max-w-full md:max-w-[280px] text-center md:text-right">
              We are all passionate and committed to deliver high quality services to our clients.
            </div>
        </div>
</div>


        {/* Team Grid */}
        <div className="slideup grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {teamMembers.map((member, index) => (
            <div key={index} className="group relative">
              <div className="relative rounded-[2rem] overflow-hidden bg-[#d4d8dd] aspect-[3/4]">
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-full h-full object-cover grayscale"
                />
                <div className="absolute inset-x-0 bottom-0 p-6 bg-gradient-to-t from-black/80 via-black/50 to-transparent">
                  <h3 className="text-white text-xl font-bold mb-1">{member.name}</h3>
                  <p className="text-white/90 text-sm font-light">{member.role}</p>
                </div>
                <button className="absolute bottom-6 right-6 w-10 h-10 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center text-white text-2xl font-light hover:bg-white/30 transition-all">
                  +
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Testimonials Section */}
      <div className="relative mt-16 max-w-7xl mx-auto px-2 sm:px-12 lg:px-16 py-20">
        {/* Large background text */}
        <div className="slidedown absolute left-0 right-0 bottom-110 lg:bottom-140 overflow-hidden pointer-events-none">
          <h2 className="text-[12rem] sm:text-[16rem] lg:text-[12rem] ml-20 mb-10 font-normal text-white leading-none whitespace-nowrap">
            testimonials
          </h2>
        </div>

       
        {/* Content Card */}
        <div className="relative bg-white rounded-[3rem] p-12 sm:p-16 lg:p-20 shadow-xl max-w-5xl">
          <div className="flex items-center gap-3 mb-12">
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

export default Team;

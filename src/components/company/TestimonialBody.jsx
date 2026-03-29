import jessicaRen from "../../assets/jessica-ren.jpg";
import ronaldBenson from "../../assets/ronald-benson.jpg";
import andreQuinn from "../../assets/andre-quinn.jpg";
import stephenPerry from "../../assets/stephen-perry.jpg";
import janeCooper from "../../assets/jane-cooper.jpg";
import brooklynSimmons from "../../assets/brooklyn-simmons.jpg";
import React, { useRef } from 'react';
import { animateScrollSections } from "../../utils/animations";
import { useEffect } from "react";

const TestimonialBody = () => {
    useEffect(() => {
      const cleanup = animateScrollSections();
      return () => cleanup(); // cleanup when unmounting
    }, []);
  
   const scrollRef = useRef(null);

  const companies= [
    {
      logo: (
        <svg className="w-10 h-10" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M10 15L20 5L30 15L20 25L10 15Z" fill="#8B5CF6" opacity="0.8"/>
          <path d="M15 25L25 15L35 25L25 35L15 25Z" fill="#6366F1" opacity="0.6"/>
        </svg>
      ),
      name: 'Layers',
      fullName: 'Layers Studio',
      industry: 'Media Advertising'
    },
    {
      logo: (
        <svg className="w-10 h-10" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="20" cy="20" r="15" fill="#3B82F6" opacity="0.2"/>
          <path d="M20 10C14.5 10 10 14.5 10 20C10 25.5 14.5 30 20 30C22 30 23.8 29.4 25.3 28.3L23 20L20 10Z" fill="#2563EB"/>
        </svg>
      ),
      name: 'Catalog',
      fullName: 'Catalog Ltd.',
      industry: 'Technology For Life'
    },
    {
      logo: (
        <svg className="w-10 h-10" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="20" cy="20" r="12" fill="#8B5CF6"/>
          <circle cx="20" cy="20" r="7" fill="#6366F1"/>
          <circle cx="20" cy="20" r="3" fill="white"/>
        </svg>
      ),
      name: 'Quotient',
      fullName: 'Quotient Solutions',
      industry: 'Marketing Consulting'
    },
    {
      logo: (
        <svg className="w-10 h-10" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect x="8" y="12" width="14" height="18" rx="2" fill="#F97316" opacity="0.8"/>
          <rect x="18" y="8" width="14" height="22" rx="2" fill="#EA580C"/>
        </svg>
      ),
      name: 'Command+R',
      fullName: 'Command R Company',
      industry: 'Strategic Marketing'
    },
    {
      logo: (
        <svg className="w-10 h-10" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M15 10L20 20L15 30L25 20L15 10Z" fill="#10B981"/>
          <path d="M25 10L30 20L25 30L20 20L25 10Z" fill="#059669" opacity="0.7"/>
        </svg>
      ),
      name: 'Sisyphus',
      fullName: 'Sisphus Group',
      industry: 'Business Solutions'
    },
    {
      logo: (
        <svg className="w-10 h-10" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect x="10" y="15" width="8" height="15" rx="1" fill="#06B6D4"/>
          <rect x="20" y="10" width="8" height="20" rx="1" fill="#0891B2"/>
          <rect x="30" y="12" width="2" height="18" rx="1" fill="#0E7490"/>
        </svg>
      ),
      name: 'Hourglass',
      fullName: 'Hourglass Company',
      industry: 'Tech Consulting'
    }
  ];

  const testimonials = [
    {
      id: 1,
      title: "Awesome experience!",
      quote: '"The service quality and personal attention we receive is above and beyond what I\'ve experienced. Your team are an excellent team and we are grateful for your professionalism."',
      avatar: jessicaRen,
      name: "Jessica Ren",
      position: "Assistant Management",
    },
    {
      id: 2,
      title: "Professional services.",
      quote: '"Engaging in collaboration with the Consultant has been incredibly inspiring. Their team consistently goes above and beyond, offering exceptional service and achieving impressive results."',
      avatar: ronaldBenson,
      name: "Ronald Benson",
      position: "Art Director",
    },
    {
      id: 3,
      title: "Happy with the result.",
      quote: '"As a business owner, finding the right consultant can be a game of chance. Fortunately, my experience with Consultant company has been a revelation."',
      avatar: andreQuinn,
      name: "Andre Quinn",
      position: "Google Co-Founder",
    },
    {
      id: 4,
      title: "They utilize information we provide.",
      quote: '"If you\'re looking for a team that truly understands your vision, Diteck is the one! They\'ve not only met our expectations but exceeded them in every project. We give a big thumbs up!"',
      avatar: stephenPerry,
      name: "Stephen Perry",
      position: "Sale Leader",
    },
    {
      id: 5,
      title: "Highly professional.",
      quote: '"I am thrilled to express my utmost satisfaction with the services provided by Consultant company. Working with their team has been an absolute game-changer for my business."',
      avatar: brooklynSimmons,
      name: "Brooklyn Simmons",
      position: "Lead Supervisor",
    },
    {
      id: 6,
      title: "Highly recommend.",
      quote: '"Their fresh perspective and innovative strategies have given our business a much-needed revamp."',
      avatar: janeCooper,
      name: "Jane Cooper",
      position: "Google Co-Founder",
    },
  ];

  return (
    <div className="">
    <div   style={{
    backgroundImage: `
      linear-gradient(
        to bottom,
        rgb(255, 237, 242) 0%,      /* pink-100 */
        rgb(250, 245, 255) 10%,     /* purple-50 */
        rgba(217, 207, 254, 1) 20%,     /* cyan-100 */
        transparent 100%
      )
    `,
  }} className="min-h-screen w-full  py-16 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Header Section */}
          <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between mb-10 sm:mb-12 lg:mb-16">
            <div className="popin flex items-center border border-indigo-200 px-4 py-2 gap-2 rounded-xl mb-4 lg:mb-0">
              <div className="w-2 h-2 bg-[#5b7cff]"></div>
              <span className="text-gray-700 text-sm sm:text-base">
                
Hear from customer
              </span>
            </div>
            <div className="slideup relative lg:right-[20rem]">
              <h1 className="text-4xl sm:text-4xl md:text-5xl lg:text-8xl font-medium tracking-tight text-black leading-tight">
                

What our {" "}
                <br className="hidden sm:ml-2 sm:block" />
                 clients say
              </h1>
            </div>
          </div>

        {/* Testimonials Grid - Masonry Layout */}
        <div className="grid  grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 auto-rows-auto">
          {/* Card 1 - Left Column Top */}
          <div className="slideup bg-white h-120 rounded-3xl p-8  flex flex-col">
            <h3 className="text-2xl font-semibold text-black mb-4">
              {testimonials[0].title}
            </h3>
            <p className="text-gray-600 text-xl leading-relaxed mt-4 flex-grow">
              {testimonials[0].quote}
            </p>
            <div className="flex items-center gap-3">
              <img
                src={testimonials[0].avatar}
                alt={testimonials[0].name}
                className="w-14 h-14 rounded-full object-cover"
              />
              <div>
                <p className="font-semibold text-black">{testimonials[0].name}</p>
                <p className="text-sm text-gray-500">{testimonials[0].position}</p>
              </div>
            </div>
          </div>

          {/* Card 2 - Middle Column Top */}
          <div className="slideup bg-white  rounded-3xl p-8 relative top-16 flex flex-col">
            <h3 className="text-2xl font-semibold text-black mb-4">
              {testimonials[1].title}
            </h3>
            <p className="text-gray-600 text-xl leading-relaxed mt-4 flex-grow">
              {testimonials[1].quote}
            </p>
            <div className="flex items-center gap-3">
              <img
                src={testimonials[1].avatar}
                alt={testimonials[1].name}
                className="w-14 h-14 rounded-full object-cover"
              />
              <div>
                <p className="font-semibold text-black">{testimonials[1].name}</p>
                <p className="text-sm text-gray-500">{testimonials[1].position}</p>
              </div>
            </div>
          </div>

          {/* Card 3 - Right Column Top */}
          <div className="slideup bg-white rounded-3xl p-8  flex flex-col">
            <h3 className="text-2xl font-semibold text-black mb-4">
              {testimonials[2].title}
            </h3>
            <p className="text-gray-600 text-xl leading-relaxed mt-4 flex-grow">
              {testimonials[2].quote}
            </p>
            <div className="flex items-center gap-3">
              <img
                src={testimonials[2].avatar}
                alt={testimonials[2].name}
                className="w-14 h-14 rounded-full object-cover"
              />
              <div>
                <p className="font-semibold text-black">{testimonials[2].name}</p>
                <p className="text-sm text-gray-500">{testimonials[2].position}</p>
              </div>
            </div>
          </div>

          {/* Card 4 - Left Column Bottom */}
          <div className="slideup bg-white h-120 rounded-3xl p-8  flex flex-col">
            <h3 className="text-2xl font-medium text-black mb-4">
              {testimonials[3].title}
            </h3>
            <p className="text-gray-600 text-xl leading-relaxed mt-4 flex-grow">
              {testimonials[3].quote}
            </p>
            <div className="flex items-center gap-3">
              <img
                src={testimonials[3].avatar}
                alt={testimonials[3].name}
                className="w-14 h-14 rounded-full object-cover"
              />
              <div>
                <p className="font-semibold text-black">{testimonials[3].name}</p>
                <p className="text-sm text-gray-500">{testimonials[3].position}</p>
              </div>
            </div>
          </div>

          {/* Card 5 - Middle Column Bottom */}
          <div className="slideup bg-white relative top-16 rounded-3xl p-8  flex flex-col">
            <h3 className="text-2xl font-semibold text-black mb-4">
              {testimonials[4].title}
            </h3>
            <p className="text-gray-600 text-xl leading-relaxed mt-4 flex-grow">
              {testimonials[4].quote}
            </p>
            <div className="flex items-center gap-3">
              <img
                src={testimonials[4].avatar}
                alt={testimonials[4].name}
                className="w-14 h-14 rounded-full object-cover"
              />
              <div>
                <p className="font-semibold text-black">{testimonials[4].name}</p>
                <p className="text-sm text-gray-500">{testimonials[4].position}</p>
              </div>
            </div>
          </div>

          {/* Card 6 - Right Column Bottom */}
          <div className="slideup bg-white rounded-3xl p-8  flex flex-col">
            <h3 className="text-2xl font-semibold text-black mb-4">
              {testimonials[5].title}
            </h3>
            <p className="text-gray-600 text-xl leading-relaxed  mt-4 flex-grow">
              {testimonials[5].quote}
            </p>
            <div className="flex items-center gap-3">
              <img
                src={testimonials[5].avatar}
                alt={testimonials[5].name}
                className="w-14 h-14 rounded-full object-cover"
              />
              <div>
                <p className="font-semibold text-black">{testimonials[5].name}</p>
                <p className="text-sm text-gray-500">{testimonials[5].position}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

   <div className="w-full  py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="popin flex items-center justify-center gap-3 mb-12">
          <div className="w-2 h-2 rounded-full bg-[#4F46E5]"></div>
          <h2 className="text-2xl sm:text-3xl font-normal text-gray-800">
            Our loyal customers
          </h2>
        </div>

        {/* Scrollable Container */}
        <div 
          ref={scrollRef}
          className="flex gap-6 overflow-x-auto pb-4 scrollbar-hide"
          style={{
            scrollbarWidth: 'none',
            msOverflowStyle: 'none',
          }}
        >
          {companies.map((company, index) => (
            <div
              key={index}
              className="flex-shrink-0 w-[260px] bg-white rounded-2xl p-8  hover:shadow-md transition-shadow duration-300"
            >
              {/* Logo */}
              <div className="flex items-center gap-3 mb-8">
                {company.logo}
                <span className="text-xl font-semibold text-gray-900">
                  {company.name}
                </span>
              </div>

              {/* Company Info */}
              <div className="space-y-2">
                <h3 className="text-lg font-semibold text-gray-900">
                  {company.fullName}
                </h3>
                <p className="text-sm text-gray-400 font-normal">
                  {company.industry}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Custom scrollbar hide styles */}
        <style>{`
          .scrollbar-hide::-webkit-scrollbar {
            display: none;
          }
        `}</style>
      </div>
    </div>
    </div>
  );
};

export default TestimonialBody;

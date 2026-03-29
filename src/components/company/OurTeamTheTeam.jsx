import marvinJones from '../../assets/marvin-jones.jpg';
import arleneBell from '../../assets/arlene-bell.jpg';
import guyHawkins from '../../assets/guy-hawkins.jpg';
import codyFisher from '../../assets/cody-fisher.jpg';
import robertFox from '../../assets/robert-fox.jpg';
import floydMiles from '../../assets/floyd-miles.jpg';
import elenaPena from '../../assets/elena-pena.jpg';
import jennyWilson from '../../assets/jenny-wilson.jpg';

import React from 'react';
import { ArrowRight } from 'lucide-react';
import teamMember from '../../assets/team-member.png';
import hexagonShape from '../../assets/hexagon-shape.png';
import sphereShape from '../../assets/sphere-shape.png';
import { animateScrollSections } from "../../utils/animations";
import { useEffect } from "react";

const teamMembers = [
  { name: 'Marvin Jones', role: 'Ceo - Founder', image: marvinJones },
  { name: 'Arlene Bell', role: 'Chief Marketing', image: arleneBell },
  { name: 'Guy Hawkins', role: 'Executive Admin', image: guyHawkins },
  { name: 'Cody Fisher', role: 'Office Manager', image: codyFisher },
  { name: 'Robert Fox', role: 'UI Designer', image: robertFox },
  { name: 'Floyd Miles', role: 'Senior Product', image: floydMiles },
  { name: 'Elena Pena', role: 'Software Engineer', image: elenaPena },
  { name: 'Jenny Wilson', role: 'Staff Engineer', image: jennyWilson },
];

const OurTeamBody = () => {
    useEffect(() => {
        const cleanup = animateScrollSections();
        return () => cleanup(); // cleanup when unmounting
      }, []);
    
  return (
    <div className="">
      {/* TEAM SECTION */}
      <div className="relative min-h-screen px-4 sm:px-6 lg:px-8 py-12 sm:py-16 overflow-hidden">
        {/* Gradient Background */}
        <div
          style={{
            backgroundImage: `
              linear-gradient(
                to bottom,
                rgb(255, 237, 242) 0%,
                rgb(250, 245, 255) 10%,
                rgba(217, 207, 254, 1) 20%,
                transparent 100%
              )
            `,
          }}
          className="absolute inset-0"
        />

        {/* Fade into next section */}
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-gray-50 to-transparent pointer-events-none" />

        {/* Content */}
        <div className="relative max-w-7xl mx-auto">
          {/* Header Section */}
          <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between mb-10 sm:mb-12 lg:mb-16">
            <div className="flex items-center border border-indigo-200 px-4 py-2 gap-2 rounded-xl mb-4 lg:mb-0">
              <div className="w-2 h-2 bg-[#5b7cff]"></div>
              <span className="popin text-gray-700 text-sm sm:text-base">
                Our expert crew
              </span>
            </div>
            <div className="slideup relative lg:right-[20rem]">
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-medium tracking-tight text-black leading-tight">
                Meet the{" "}
                <br className="hidden sm:ml-2 sm:block" />
                leadership team
              </h1>
            </div>
          </div>

          {/* Team Grid */}
          <div className="slideup grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {teamMembers.map((member, index) => (
              <div key={index} className="relative group cursor-pointer">
                <div className="relative overflow-hidden rounded-3xl shadow-lg aspect-[3/4] bg-gray-200">
                  {/* Image */}
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full object-cover grayscale"
                  />

                  {/* Gradient Overlay at Bottom */}
                  <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/80 to-transparent"></div>

                  {/* Text Content */}
                  <div className="absolute bottom-0 left-0 right-0 p-4 sm:p-6 text-white">
                    <h3 className="text-lg sm:text-xl font-medium mb-1">{member.name}</h3>
                    <p className="text-xs sm:text-sm text-white/90">{member.role}</p>
                  </div>

                  {/* Plus Button */}
                  <div className="absolute bottom-4 sm:bottom-6 right-4 sm:right-6 w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-white flex items-center justify-center shadow-md hover:scale-110 transition-transform">
                    <svg
                      className="w-4 h-4 sm:w-5 sm:h-5 text-black"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M12 4v16m8-8H4"
                      />
                    </svg>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* JOIN + COLLABORATE SECTION */}
      <div className="w-full bg-gray-50 min-h-[300px] flex items-center justify-center px-4 sm:px-6 lg:px-8 py-12">
        <div className="max-w-7xl w-full grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Join our team card */}
          <div className="relative overflow-visible bg-gradient-to-br from-indigo-500 via-indigo-600 to-blue-500 rounded-[1rem] p-6 sm:p-10 md:p-12 flex flex-col justify-between min-h-[300px]">
            <div className="relative z-10">
              <div className="flex items-center gap-2 mb-4 sm:mb-6">
                <div className="w-2 h-2 bg-white rounded-full"></div>
                <span className="text-white text-base sm:text-lg font-medium">
                  Join our team
                </span>
              </div>

              <h2 className="text-white text-3xl sm:text-4xl md:text-5xl lg:text-5xl font-normal leading-tight mb-6 sm:mb-8">
                Start a career with
                <br />
                excellent benefits
              </h2>

              <button className="inline-flex items-center gap-4 bg-white rounded-full pl-2 pr-6 sm:pr-8 py-2 sm:py-3 hover:shadow-lg transition-shadow">
                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-indigo-600 rounded-full flex items-center justify-center">
                  <ArrowRight className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
                </div>
                <span className="text-gray-900 text-base sm:text-lg font-medium">
                  Apply Now
                </span>
              </button>
            </div>

            {/* Team member image */}
            <div className="absolute lg:bottom-39  right-0 w-[60%] h-[80%]  sm:block">
              <img
                src={teamMember}
                alt="Team member"
                className="w-full object-cover object-bottom rounded-lg"
              />
            </div>
          </div>

          {/* Let's collaborate card */}
          <div className="relative bg-white rounded-[1rem] p-6 sm:p-10 md:p-12 overflow-hidden flex flex-col justify-between min-h-[200px]">
            <div className="relative z-10">
              <div className="flex items-center py-2 gap-2 px-3 sm:px-4 mb-4 sm:mb-6">
                <div className="w-2 h-2 bg-indigo-600 rounded-full"></div>
                <span className="text-gray-900 text-base sm:text-lg font-medium">
                  Let's collaborate
                </span>
              </div>

              <h2 className="text-gray-900 text-3xl sm:text-4xl md:text-5xl lg:text-5xl font-normal leading-tight mb-6 sm:mb-8">
                Ready to grow your
                <br />
                business?
              </h2>

              <button className="inline-flex items-center gap-4 bg-indigo-600 rounded-full pl-2 pr-6 sm:pr-8 py-2 sm:py-3 hover:shadow-lg transition-shadow">
                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-white rounded-full flex items-center justify-center">
                  <ArrowRight className="w-5 h-5 sm:w-6 sm:h-6 text-indigo-600" />
                </div>
                <span className="text-white text-base sm:text-lg font-medium">
                  Contact Us
                </span>
              </button>
            </div>

            {/* 3D shapes */}
            <div className="absolute top-6 sm:top-8 right-6 sm:right-12 w-28 sm:w-48 h-28 sm:h-48 opacity-70">
              <img
                src={hexagonShape}
                alt="Hexagon shape"
                className="w-full h-full object-contain"
              />
            </div>

            <div className="absolute bottom-8 sm:bottom-12 right-10 sm:right-24 w-40 sm:w-64 h-40 sm:h-64 opacity-80">
              <img
                src={sphereShape}
                alt="Sphere shape"
                className="w-full h-full object-contain blur-sm"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OurTeamBody;

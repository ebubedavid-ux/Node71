import { MapPin, Plus } from "lucide-react";
import { ArrowRight } from "lucide-react";
import teamPhoto from "../../assets/team-photo.jpg";
import { animateScrollSections } from "../../utils/animations";
import { useEffect } from "react";


const CareerBody = () => {
    useEffect(() => {
        const cleanup = animateScrollSections();
        return () => cleanup(); // cleanup when unmounting
      }, []);
    
  const jobs = [
    {
      type: "Full time",
      location: "Miami",
      title: "Digital Marketing Excutive",
      description: "We help transform the world's most important businesses into vigorous, agile organizations that anticipate the unpredictable, adapt rapidly to disruption and outcompete their opposition. We work with clients who do not hide from the future but want to define it, clients with high potential and high ambition, determined to adapt and become enduring winners."
    },
    {
      type: "Full time",
      location: "Miami",
      title: "Platform Support Specialist",
      description: "Whatever your ambition may be from embracing new digital capabilities to reimagining how your business operates, we can help you set a new standard of excellence and achieve unprecedented levels of value."
    },
    {
      type: "Full time",
      location: "Las Vegas",
      title: "Cloud Ops Administrator",
      description: "A preeminent provider of strategic marketing consulting services, driven by a fervent commitment to assisting businesses in unlocking their complete potential and attaining remarkable growth within the current dynamic and competitive marketplace."
    },
    {
      type: "Full time",
      location: "Rome",
      title: "React Js Developer",
      description: "We are a global technology provider who assists businesses to accelerate their digital transformation journey while achieving efficiency, scalability, and lower cost of ownership. Our team can assist you in transforming your business through latest tech capabilities to stay ahead of the curve."
    }
  ];

  return (
    <div className="">
    <div
     style={{
    backgroundImage: `
      linear-gradient(
        to bottom,
        rgb(255, 237, 242) 0%,      /* pink-100 */
        rgb(250, 245, 255) 10%,     /* purple-50 */
        rgba(217, 207, 254, 1) 20%,     /* cyan-100 */
        transparent 100%
      )
    `,
  }}
     className="min-h-screen  px-4 py-12 md:px-4 lg:px-4">
      <div className="max-w-7xl mx-0">
        {/* Header Section */}
          <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between mb-10 sm:mb-12 lg:mb-16">
            <div className="flex items-center border border-indigo-200 px-4 py-2 gap-2 rounded-xl mb-4 lg:mb-0">
              <div className="w-2 h-2 bg-[#5b7cff]"></div>
              <span className="text-gray-700 text-sm sm:text-base">
                
Apply now
              </span>
            </div>
            <div className="relative lg:right-[10rem]">
              <h1 className="text-4xl sm:text-4xl md:text-5xl lg:text-8xl font-medium tracking-tight text-black leading-tight">
                
Current openings{" "}
                <br className="hidden sm:ml-2 sm:block" />
                 
              </h1>
            </div>
          </div>

        {/* Job Cards Grid */}
        <div className="  grid px-3 grid-cols-1 lg:grid-cols-2 gap-8">
          {jobs.map((job, index) => (
            <div
              key={index}
              className="slideup bg-white/90 h-[35rem] backdrop-blur-sm rounded-3xl p-8   "
            >
              {/* Card Header */}
              <div className="flex  items-center justify-between mb-30">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-[#6366f1]"></div>
                  <span className="text-sm font-medium text-gray-700">{job.type}</span>
                </div>
                <div className="flex items-center gap-2 text-gray-700">
                  <MapPin className="w-4 h-4 text-[#6366f1]" />
                  <span className="text-sm font-medium">{job.location}</span>
                </div>
              </div>
              
              {/* Job Title */}
              <h2 className="text-3xl font-medium text-gray-900 mb-6 leading-tight">
                {job.title}
              </h2>

              {/* Job Description */}
              <p className="text-gray-600 leading-relaxed mb-8 text-sm">
                {job.description}
              </p>

              {/* Learn More Button */}
              <button className="flex items-center gap-3 bg-[#6366f1] hover:bg-[#5558e3] text-white font-medium px-6 py-3 rounded-full transition-all duration-300 shadow-md hover:shadow-lg">
                <div className="flex items-center justify-center w-6 h-6 bg-white/20 rounded-full">
                  <Plus className="w-4 h-4" />
                </div>
                <span>Learn More</span>
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>


   <div className="relative  rounded-2xl min-h-screen w-full overflow-hidden bg-gradient-to-r from-[#f8f8ff] via-gray-[#f8f8ff] to-pink-50">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0">
        <img 
          src={teamPhoto}
          alt="Team"
          className="h-full w-full object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-white/90 via-white/70 to-transparent"></div>
        <div className="absolute inset-0 bg-gradient-to-br from-transparent via-transparent to-yellow-100/30"></div>
      </div>

      {/* Content */}
      <div className="relative  flex min-h-screen items-center px-8 py-20 md:px-16 lg:px-24">
        <div className="max-w-2xl">
          {/* Label */}
          <div className="popin mb-8 flex items-center border border-indigo-200 px-4 py-2 rounded-xl w-55 gap-3">
            <div className="h-2 w-2 rounded-full bg-blue-600"></div>
            <span className="text-base font-normal text-gray-900">Opportunities with us</span>
          </div>

          {/* Heading */}
          <div className="slideup">
          <h1 className="mb-8 text-5xl font-bold leading-tight text-gray-900 md:text-7xl lg:text-6xl">
            Join our
            <br />
            innovative team
          </h1>
          </div>

          {/* Description */}
          <div className="slideup">
          <p className="mb-10 max-w-xl text-lg leading-relaxed text-gray-900">
            If you are unable to find a suitable opening please do not worry.
            <br />
            We are always up to discover new talents, kindly mail us your
            <br />
            resume and portfolio link to
          </p>
          </div>

          {/* CTA Button */}
          <div className="slideup">
          <button className="group inline-flex items-center gap-3 rounded-full bg-blue-600 px-8 py-4 text-base font-medium text-white shadow-lg transition-all duration-300 hover:bg-blue-700 hover:shadow-xl">
            <ArrowRight className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" />
            Contact Now
          </button>
          </div>
        </div>
      </div>
    </div>

    </div>
  );
};

export default CareerBody;
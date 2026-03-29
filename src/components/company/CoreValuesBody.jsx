import teamImage from "../../assets/team-collaboration.png";
import { Users, MessageSquare, Clock, CheckCircle, Headphones, Heart, ArrowRight } from 'lucide-react';
import teamMeetingBg from '../../assets/team-meeting-bg.jpg';
import { animateScrollSections } from "../../utils/animations";
import { useEffect } from "react";

const CoreValuesBody = () => {
    useEffect(() => {
      const cleanup = animateScrollSections();
      return () => cleanup(); // cleanup when unmounting
    }, []);
  
  return (
    <div className="">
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
      className="min-h-screen px-4 sm:px-6 lg:px-20 py-12 lg:py-16"
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          {/* Left Content */}
          <div className="flex flex-col gap-6">
            {/* Badge */}
            <div className="popin flex items-center gap-3 px-3 py-2 border border-indigo-200 rounded-xl w-max">
              <div className="w-2 h-2 bg-indigo-400"></div>
              <span className="text-sm sm:text-base font-medium text-gray-700">
                What makes us different
              </span>
            </div>

            {/* Main Heading */}
            <div className="slideup">
            <h1 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-semibold text-gray-900 leading-snug">
              More than 25 years of experience
            </h1>
            </div>

            {/* Description */}
            <div className="slideup">
            <p className="text-sm sm:text-base lg:text-lg text-gray-700 leading-relaxed max-w-full lg:max-w-xl">
              A preeminent provider of strategic marketing consulting services,
              driven by a fervent commitment to assisting businesses in unlocking
              their complete potential and attaining remarkable growth within the
              current dynamic and competitive marketplace.
            </p>
            </div>

            {/* Services */}
            <div className="flex flex-col gap-4 mt-4">
              {[
                { name: "Product Service", value: "90%" },
                { name: "Cloud Services", value: "90%" },
                { name: "Data Center", value: "70%" },
                { name: "Advertising & Marketing", value: "70%" },
              ].map((service, idx) => (
                <div key={idx} className="flex flex-col sm:flex-row sm:items-center sm:gap-4">
                  <h3 className="text-sm sm:text-base lg:text-lg font-medium text-gray-900 w-full sm:w-1/3">
                    {service.name}
                  </h3>
                  <div className="w-full sm:w-2/3 bg-gray-200 rounded-full h-2 sm:h-3 overflow-hidden">
                    <div
                      className="bg-gradient-to-r from-indigo-500 to-blue-500 h-full rounded-full"
                      style={{ width: service.value }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Image */}
          <div className="woman flex justify-center lg:justify-end mt-6 lg:mt-0">
            <img
              src={teamImage}
              alt="Team collaboration"
              className="rounded-3xl shadow-2xl w-full max-w-xs sm:max-w-sm lg:max-w-md object-cover"
            />
          </div>
        </div>
      </div>
    </div>

  <div className="w-full max-w-[1200px] mx-auto px-6 py-12">
      <div className="slideup grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {/* Experienced team */}
        <div className="bg-white rounded-3xl p-8 ">
          <div className="w-16 h-16 bg-indigo-50 rounded-2xl flex items-center justify-center mb-6">
            <Users className="w-8 h-8 text-indigo-600" strokeWidth={2} />
          </div>
          <h3 className="text-2xl font-medium text-gray-900 mb-3">Experienced team</h3>
          <p className="text-gray-600 leading-relaxed">
            We carry more than just good coding skills. Our experience makes us stand out from other.
          </p>
        </div>

        {/* Responsibility */}
        <div className="slideup bg-white rounded-3xl p-8 ">
          <div className="w-16 h-16 bg-indigo-50 rounded-2xl flex items-center justify-center mb-6">
            <MessageSquare className="w-8 h-8 text-indigo-600" strokeWidth={2} />
          </div>
          <h3 className="text-2xl font-medium text-gray-900 mb-3">Responsibility</h3>
          <p className="text-gray-600 leading-relaxed">
            Our quick turnaround time and proactive approach assist our clients to rehearse the future.
          </p>
        </div>

        {/* Project on time */}
        <div className="slideup bg-white rounded-3xl p-8 ">
          <div className="w-16 h-16 bg-indigo-50 rounded-2xl flex items-center justify-center mb-6">
            <Clock className="w-8 h-8 text-indigo-600" strokeWidth={2} />
          </div>
          <h3 className="text-2xl font-medium text-gray-900 mb-3">Project on time</h3>
          <p className="text-gray-600 leading-relaxed">
            Our flexible, reliable and efficient service delivery sets us apart from the rest.
          </p>
        </div>

        {/* Guaranteed quality */}
        <div className="slideup bg-white rounded-3xl p-8 ">
          <div className="w-16 h-16 bg-indigo-50 rounded-2xl flex items-center justify-center mb-6">
            <CheckCircle className="w-8 h-8 text-indigo-600" strokeWidth={2} />
          </div>
          <h3 className="text-2xl font-medium text-gray-900 mb-3">Guaranteed quality</h3>
          <p className="text-gray-600 leading-relaxed">
            Our machine first approach empowers you to bypass the repetitive manual tasks.
          </p>
        </div>

        {/* Quick support */}
        <div className="slideup bg-white rounded-3xl p-8 ">
          <div className="w-16 h-16 bg-indigo-50 rounded-2xl flex items-center justify-center mb-6">
            <Headphones className="w-8 h-8 text-indigo-600" strokeWidth={2} />
          </div>
          <h3 className="text-2xl font-medium text-gray-900 mb-3">Quick support</h3>
          <p className="text-gray-600 leading-relaxed">
            When we solve business challenges, we envision solutions that can be scaled.
          </p>
        </div>

        {/* Client satisfaction */}
        <div className="slideup bg-white rounded-3xl p-8">
          <div className="w-16 h-16 bg-indigo-50 rounded-2xl flex items-center justify-center mb-6">
            <Heart className="w-8 h-8 text-indigo-600" strokeWidth={2} fill="currentColor" />
          </div>
          <h3 className="text-2xl font-medium text-gray-900 mb-3">Client satisfaction</h3>
          <p className="text-gray-600 leading-relaxed">
            Keeping customers at the centre of the service delivery is in our traits.
          </p>
        </div>
      </div>

      {/* Join 500+ companies section */}
      <div className="slideup mt-6 bg-white rounded-3xl overflow-hidden shadow-sm">
        <div 
          className="relative min-h-[400px] bg-cover bg-center bg-no-repeat p-12 flex items-center"
          style={{
            backgroundImage: `linear-gradient(to right, rgba(255, 255, 255, 0.95) 0%, rgba(255, 255, 255, 0.95) 50%, rgba(255, 255, 255, 0.3) 100%), url(${teamMeetingBg})`
          }}
        >
          <div className="relative z-10 max-w-xl">
             <div className="inline-flex items-center gap-2 mb-4 px-4 py-2 bg-white/60 backdrop-blur-sm rounded-xl border border-indigo-200">
              <div className="w-2 h-2 bg-indigo-600 "></div>
              <span className="text-sm text-gray-700 font-medium">What makes us different</span>
            </div>
            <h2 className="text-5xl font-medium text-gray-900 leading-tight mb-8">
              Join 500+ companies trusting us
            </h2>
            <button className="group bg-indigo-600 hover:bg-indigo-700 text-white px-8 py-4 rounded-xl flex items-center gap-3 transition-all duration-200 shadow-md hover:shadow-lg">
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              <span className="font-medium">Get Started</span>
            </button>
          </div>
        </div>
      </div>
    </div>

    </div>
  );
};

export default CoreValuesBody;

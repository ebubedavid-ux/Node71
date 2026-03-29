import { TrendingUp, Building2, Award } from "lucide-react";
import codingWorkspace from "../../assets/coding-workspace.jpg";
import teamCollaboration from "../../assets/team-collaboration.jpg";
import { animateScrollSections } from "../../utils/animations";
import { useEffect } from "react";

const CompanyDigital = () => {
    useEffect(() => {
      const cleanup = animateScrollSections();
      return () => cleanup(); // cleanup when unmounting
    }, []);
  
  const extraText =
    "We’re a team of expert designers, web developers and marketers who’ve been delivering digital success for more than a decade. We excel at marketing websites, innovative web apps and mobile applications.";

  return (
    <div className="min-h-screen py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header Section */}
        <div className="text-center flex flex-col items-center gap-6 mb-12 sm:mb-16">
          <div className="popin flex relative right-[32rem] top-[8rem] items-center gap-3 h-10 px-2 border border-indigo-200 rounded-xl">
            <div className=" w-2  h-2 bg-indigo-400"></div>
            <span className="text-base font-medium text-gray-700">
              Highlight features
            </span>
          </div>
          <h1 className="slideup text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-medium text-black leading-tight">
            We are leader in
            <br />
            <span>digital solutions</span>
          </h1>
        </div>

        {/* Main Content Grid */}
        <div className="flex flex-col lg:flex-row gap-8 lg:gap-12 items-start">
          {/* Left Image Group */}
          <div className="relative flex flex-col gap-4 lg:w-1/2">
            {/* Top Large Image */}
            <div className=" slidedown ">
              <img
                src={codingWorkspace}
                alt="Developer workspace"
                className="w-full h-auto sm:h-[300px] md:h-[350px] lg:h-[400px] object-cover rounded-3xl shadow-lg"
              />
            </div>

            {/* Bottom Two Smaller Images */}
            <div className="w-full flex flex-col sm:flex-row gap-4">
              <div className="web w-full sm:w-1/2 h-auto sm:h-[250px] md:h-[300px] lg:h-[500px] object-cover rounded-3xl">
              <img
                src={teamCollaboration}
                alt="Team collaboration"
                className="h-auto sm:h-[250px] md:h-[300px] lg:h-[500px] rounded-3xl "
              />
              </div>
              {/* Quote Card */}
              <div className="woman w-full sm:w-1/2 bg-[#6366f1] p-6 sm:p-8 md:p-12 rounded-3xl shadow-2xl flex flex-col justify-between">
                <p className="text-white text-xl sm:text-2xl font-light mb-4 sm:mb-6 leading-relaxed">
                  We are committed to providing supportive and positive work
                </p>
                <div className="border-t border-white/20 pt-4 mt-auto">
                  <div
                    className="text-white/90 text-3xl sm:text-5xl font-signature mb-2"
                    style={{ fontFamily: "cursive" }}
                  >
                    Robert
                  </div>
                  <p className="text-white/80 text-sm sm:text-base">
                    Founder of Diteck
                  </p>
                </div>

                {/* Extra text for SM screens below the quote card */}
                <p className="text-white text-sm mt-6 sm:hidden">{extraText}</p>
              </div>
            </div>

            {/* Center Spinning SVG */}
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-32 h-32 lg:w-32 lg:h-32 bg-white rounded-full shadow-xl flex items-center justify-center z-10">
              <div className="relative w-full h-full flex items-center justify-center">
                <svg
                  className="absolute w-full h-full animate-spin-slow"
                  viewBox="0 0 128 128"
                >
                  <path
                    id="circlePath"
                    d="M 64, 64 m -50, 0 a 50,50 0 1,1 100,0 a 50,50 0 1,1 -100,0"
                    fill="none"
                  />
                  <text fontSize="9" fill="#333">
                    <textPath href="#circlePath" startOffset="0%">
                      IT SOLUTION • BUSINESS • DEVELOPMENT •
                    </textPath>
                  </text>
                </svg>
                <div className="w-12 h-12 bg-[#6366f1] rounded-xl flex items-center justify-center">
                  <div className="grid grid-cols-2 gap-1">
                    <div className="w-2 h-2 bg-white rounded-sm"></div>
                    <div className="w-2 h-2 bg-white/60 rounded-sm"></div>
                    <div className="w-2 h-2 bg-white/60 rounded-sm"></div>
                    <div className="w-2 h-2 bg-white rounded-sm"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Side - Feature Boxes */}
          <div className="slideup flex flex-col  justify-start gap-6 lg:w-1/2 mt-8 lg:mt-0">
            {/* Extra text for LG screens above first feature with spacing */}
            <p className="hidden lg:block lg:mb-[25rem] text-gray-700 lg:text-2xl mb-6">{extraText}</p>

            {/* Feature 1 */}
            <div className="flex gap-6 items-start">
              <div className="flex-shrink-0 w-16 h-16 bg-[#e8e9fc] rounded-2xl flex items-center justify-center">
                <TrendingUp className="w-8 h-8 text-[#6366f1]" />
              </div>
              <div>
                <h3 className="text-2xl font-semibold text-black mb-2">
                  Focus on driving results
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  Our quick time and proactive approach assist our clients to
                  rehearse the future and outperform the competition.
                </p>
              </div>
            </div>

            {/* Feature 2 */}
            <div className="flex gap-6 items-start">
              <div className="flex-shrink-0 w-16 h-16 bg-[#e8e9fc] rounded-2xl flex items-center justify-center">
                <Building2 className="w-8 h-8 text-[#6366f1]" />
              </div>
              <div>
                <h3 className="text-2xl font-semibold text-black mb-2">
                  Help your business grow
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  Our dynamic resourcing calibration can replicate any solution
                  for a much larger playing ground.
                </p>
              </div>
            </div>

            {/* Feature 3 */}
            <div className="flex gap-6 items-start">
              <div className="flex-shrink-0 w-16 h-16 bg-[#e8e9fc] rounded-2xl flex items-center justify-center">
                <Award className="w-8 h-8 text-[#6366f1]" />
              </div>
              <div>
                <h3 className="text-2xl font-semibold text-black mb-2">
                  Best quality customer service
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  Cognitive capabilities and data analytics bring efficiency and
                  competitive edge.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CompanyDigital;

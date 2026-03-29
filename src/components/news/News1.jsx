import { ArrowRight } from 'lucide-react';
import officeImage from '../../assets/news-social.jpg';
import { animateScrollSections } from "../../utils/animations";
import { useEffect } from "react";
const News1 = () => {
  useEffect(() => {
      const cleanup = animateScrollSections();
      return () => cleanup(); // cleanup when unmounting
    }, []); 

  return (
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
     className="min-h-screen overflow-hidden py-16 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Read our blog link */}
        <div className="popin flex items-center gap-3 border border-indigo-200 px-4 py-2 rounded-xl w-40 mb-12">
          <span className="w-2 h-2 bg-blue-600   rounded-full"></span>
          <span className="text-gray-800 text-sm font-medium">Read our blog</span>
        </div>

        {/* Main heading */}
        <div className="slideup">
        <h1 className="lg:text-7xl text-4xl  font-normal text-gray-900 text-center mb-16 leading-tight">
          Our latest news<br />and insights
        </h1>
        </div>

        {/* News card */}
        <div className="relative lg:left-[10rem] max-w-4xl mx-auto">
          {/* Image */}
          <div className="slideup rounded-3xl overflow-hidden mb-8">
            <img 
              src={officeImage} 
              alt="Office workspace" 
              className="w-full h-[500px] object-cover"
            />
          </div>

          {/* Metadata */}
          <div className="flex items-center gap-3 mb-4 text-sm">
            <span className="text-blue-600 font-semibold uppercase">Social Media</span>
            <span className="text-gray-400">•</span>
            <span className="text-gray-600">20 NOV 2024</span>
            <span className="text-gray-400">•</span>
            <span className="text-gray-600">ADMIN</span>
          </div>

          {/* Title */}
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Top Crypto Exchange Influencers<br />in Hong Kong
          </h2>

          {/* Description */}
          <p className="text-gray-600 text-lg leading-relaxed mb-8">
            We bring deep, functional expertise, but are known for our holistic perspective: we capture value across boundaries...
          </p>

          {/* Arrow button */}
          <button className="absolute bottom-0 right-0 w-14 h-14 bg-blue-600 hover:bg-blue-700 rounded-full flex items-center justify-center text-white transition-all duration-200 shadow-lg">
            <ArrowRight className="w-6 h-6" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default News1;

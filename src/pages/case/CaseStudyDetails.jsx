import { ArrowLeft, ArrowRight } from "lucide-react";
import { useParams, useNavigate } from "react-router-dom";
import heroTablet from "../../assets/hero-tablet.png";
import laptopDesign from "../../assets/laptop-design.jpg";
import mobileMockup from "../../assets/mobile-mockup.jpg";
import galileoImg from "../../assets/galileo.jpg";
import interlockImg from "../../assets/interlock.jpg";
import contentImg from "../../assets/segment.jpg";
import altshiftImg from "../../assets/alt+shift.jpg";
import boltshiftImg from "../../assets/boltshift.jpg";
import lightboxImg from "../../assets/lightbox.jpg";
import id9 from "../../assets/id9.jpg";
import id8 from "../../assets/id8.jpg";
import id7 from "../../assets/id7.jpg";
import React from "react";
import Footer from "../../components/Footer";
import Navigation from "../../components/Navigation";

const projects = [
  { id: 1, image: galileoImg, title: "Galileo", subtitle: "UI/UX Design Platform", category: "Advanced Analytics" },
  { id: 2, image: interlockImg, title: "Interlock", subtitle: "Social Media Campaigns", category: "Design" },
  { id: 3, image: contentImg, title: "Shipment", subtitle: "Content Marketing Suite", category: "Development" },
  { id: 4, image: altshiftImg, title: "Alt+Shift", subtitle: "SEO & Marketing Tools", category: "Advanced Analytics" },
  { id: 5, image: boltshiftImg, title: "BoltShift", subtitle: "Creative Branding Agency", category: "Marketing Strategy" },
  { id: 6, image: lightboxImg, title: "Lightbox", subtitle: "Video Production Hub", category: "Technology" },
  { id: 7, image: id7, title: "Layers", subtitle: "Mobile Coin View", category: "Technology" },
  { id: 8, image: id8, title: "Epicurious", subtitle: "Corporate Website", category: "Design" },
  { id: 9, image: id9, title: "GlobalBank", subtitle: "Responsive Design", category: "Development" },
];

const CaseStudyDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const projectId = parseInt(id, 10);
  const project = projects.find((p) => p.id === projectId);

  if (!project) {
    return <div className="p-10 text-center text-xl">Project not found.</div>;
  }

  const nextProject = projects.find((p) => p.id === projectId + 1);
  const prevProject = projects.find((p) => p.id === projectId - 1);

  // ✅ Scroll to top on project change
  React.useEffect(() => {
    window.scrollTo(0, 0);
  }, [projectId]);

  return (
    <div className="bg-[#f8f8ff]">
      <Navigation/>
    <div className="min-h-screen ">
      <div className="max-w-7xl mx-auto px-8 pt-16 pb-12">
        {/* Badge */}
        <div className="flex justify-center mb-8">
          <span className="inline-block px-4 py-2 bg-white/80 backdrop-blur-sm rounded-full text-sm font-medium text-gray-800 border border-gray-200">
            + {project.category}
          </span>
        </div>

        {/* Title */}
        <h1 className="text-center text-7xl font-bold mb-16 leading-tight tracking-tight">
          {project.title}
          <br />
          <span className="text-gray-600">{project.subtitle}</span>
        </h1>

        {/* Metadata */}
        <div className="grid grid-cols-4 gap-8 max-w-4xl mx-auto mb-16">
          <div className="text-center">
            <p className="text-sm text-gray-600 mb-2">Date</p>
            <p className="font-semibold text-gray-900">27 August, 2024</p>
          </div>
          <div className="text-center">
            <p className="text-sm text-gray-600 mb-2">Client</p>
            <p className="font-semibold text-gray-900">Logistic Company</p>
          </div>
          <div className="text-center">
            <p className="text-sm text-gray-600 mb-2">Category</p>
            <p className="font-semibold text-gray-900">{project.category}</p>
          </div>
          <div className="text-center">
            <p className="text-sm text-gray-600 mb-2">Location</p>
            <p className="font-semibold text-gray-900">New York, USA</p>
          </div>
        </div>

        {/* Hero Image */}
        <div className="mb-16 rounded-3xl overflow-hidden">
          <img
            src={project.image || heroTablet}
            alt={project.title}
            className="w-full h-auto"
          />
        </div>

        {/* Description */}
        <div className="max-w-4xl mx-auto mb-20">
          <p className="text-gray-700 leading-relaxed text-base">
            Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore 
            magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea 
            commodo consequat.
          </p>
        </div>

        {/* Challenge & Solution */}
        <div className="grid grid-cols-2 gap-16 max-w-5xl mx-auto mb-20">
          <div>
            <h2 className="text-4xl font-bold mb-8">
              Challenge &<br />Solution
            </h2>
          </div>
          <div>
            <p className="text-gray-700 mb-8 leading-relaxed">
              Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit, sed quia consequuntur magni dolores eos.
            </p>
            <div className="space-y-4">
              <p className="text-gray-900 font-medium">Research</p>
              <p className="text-gray-900 font-medium">Concept Design</p>
              <p className="text-gray-900 font-medium">Implementation</p>
            </div>
          </div>
        </div>

        {/* Process Images */}
        <div className="grid grid-cols-2 gap-8 mb-20">
          <div className="rounded-3xl overflow-hidden">
            <img src={laptopDesign} alt="Laptop design" className="w-full h-auto" />
          </div>
          <div className="rounded-3xl overflow-hidden">
            <img src={mobileMockup} alt="Mobile mockup" className="w-full h-auto" />
          </div>
        </div>

        {/* Result Driven */}
        <div className="grid grid-cols-2 gap-16 max-w-5xl mx-auto mb-20">
          <div>
            <h2 className="text-4xl font-bold mb-8">Result Driven</h2>
          </div>
          <div>
            <p className="text-gray-700 mb-8 leading-relaxed">
              Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit.
            </p>
            <div className="space-y-4">
              <p className="text-gray-900 font-medium">Branding and identity</p>
              <p className="text-gray-900 font-medium">Websites and digital platforms</p>
              <p className="text-gray-900 font-medium">Content strategy for social media</p>
            </div>
          </div>
        </div>

        {/* Navigation Footer */}
        <div className="flex justify-between items-center pt-12 border-t border-gray-300 max-w-5xl mx-auto">
            {/* Previous Button */}
          <button
            onClick={() => prevProject && navigate(`/casestudy/${prevProject.id}`)}
            disabled={!prevProject}
            className={`flex items-center gap-2 transition-all duration-300 ${
              prevProject
                ? "text-gray-900 hover:gap-3 hover:text-gray-700"
                : "text-gray-400 cursor-not-allowed"
            }`}
          >
            <ArrowLeft className="w-5 h-5" />
            <span className="font-medium">
              {prevProject
                ? `Previous: ${prevProject.title}`
                : "No previous project"}
            </span>
          </button>

          {/* Next Button */}
          <button
            onClick={() => nextProject && navigate(`/casestudy/${nextProject.id}`)}
            disabled={!nextProject}
            className={`flex items-center gap-2 transition-all duration-300 ${
              nextProject
                ? "text-gray-900 hover:gap-3 hover:text-gray-700"
                : "text-gray-400 cursor-not-allowed"
            }`}
          >
            <span className="font-medium">
              {nextProject ? `Next: ${nextProject.title}` : "No next project"}
            </span>
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>

    <Footer/>

    </div>
  );
};

export default CaseStudyDetail;

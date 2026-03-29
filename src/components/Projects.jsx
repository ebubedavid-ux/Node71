import galileoImg from "../assets/galileo.jpg";
import interlockImg from "../assets/interlock.jpg";
import contentImg from "../assets/segment.jpg";
import altshiftImg from "../assets/alt+shift.jpg";
import boltshiftImg from "../assets/boltshift.jpg";
import lightboxImg from "../assets/lightbox.jpg";
import { useEffect } from "react";

import { animateScrollSections } from "../utils/animations";


const Projects = () => {
  useEffect(() => {
    const cleanup = animateScrollSections();
    return () => cleanup(); // cleanup when unmounting
  }, []);

  const projects = [
    {
      id: 1,
      image: galileoImg,
      icon: "⚪",
      title: "Galileo",
      subtitle: "UI/UX Design Platform",
      category: "Advanced Analytics",
      bgColor: "bg-[hsl(210,100%,12%)]",
    },
    {
      id: 2,
      image: interlockImg,
      icon: "⚪",
      title: "Interlock",
      subtitle: "Social Media Campaigns",
      category: "Design",
      bgColor: "bg-[hsl(345,40%,25%)]",
    },
    {
      id: 3,
      image: contentImg,
      icon: "📦",
      title: "Shipment",
      subtitle: "Content Marketing Suite",
      category: "Development",
      bgColor: "bg-[hsl(80,25%,35%)]",
    },
    {
      id: 4,
      image: altshiftImg,
      icon: "⚪",
      title: "Alt+Shift",
      subtitle: "SEO & Marketing Tools",
      category: "Advanced Analytics",
      bgColor: "bg-[hsl(30,20%,30%)]",
    },
    {
      id: 5,
      image: boltshiftImg,
      icon: "⚡",
      title: "BoltShift",
      subtitle: "Creative Branding Agency",
      category: "Marketing Strategy",
      bgColor: "bg-[hsl(270,50%,20%)]",
    },
    {
      id: 6,
      image: lightboxImg,
      icon: "📦",
      title: "Lightbox",
      subtitle: "Video Production Hub",
      category: "Technology",
      bgColor: "bg-[hsl(0,40%,25%)]",
    },
  ];

  return (
    <section
  className="slideup  min-h-screen py-20 px-8 m-2 rounded-t-[3rem] overflow-hidden"
    style={{
    backgroundImage: `
      linear-gradient(
        to bottom,
        rgb(255, 237, 242) 0%,      /* pink-100 */
        rgb(250, 245, 255, 1) 10%,     /* purple-50 */
        rgba(217, 207, 254, 1) 20%,     /* cyan-100 */
        transparent 100%
      )
    `,
  }}
>


      <div className="max-w-[1400px] mx-auto">
      {/* Header Section */}
<div className="flex flex-col md:flex-row md:items-center md:justify-between mb-20 md:mb-40 gap-6 md:gap-0 relative">
  {/* Selected Works Badge */}
  <div className="popin flex items-center gap-3 border border-indigo-200 p-2 px-4 rounded-xl self-start md:self-auto">
    <div className="w-2 h-2 bg-indigo-400"></div>
    <span className="text-sm md:text-base font-medium text-gray-700">Selected works</span>
  </div>

  {/* Main Heading */}
  <h1 className="slideup text-3xl sm:text-4xl md:text-7xl font-normal tracking-tight text-gray-900 leading-snug md:leading-tight text-center md:text-left">
    Our finished<br className="block" />projects
  </h1>

  {/* Description */}
  <div className="slideup text-gray-600 text-sm sm:text-md md:text-md max-w-full md:max-w-[280px] text-center md:text-right">
    Read how we've helped some of the biggest brands transform their business.
  </div>
</div>



        {/* Projects Grid */}
        <div className="slideup grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project) => (
            <div
              key={project.id}
              className="group relative overflow-hidden rounded-[24px] bg-white shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2"
            >
              {/* Image Container */}
              <div className="relative h-[320px] overflow-hidden bg-gray-200">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>

              {/* Content Footer */}
              <div className={`${project.bgColor} p-8 text-white relative min-h-[180px] flex flex-col justify-between`}>
                {/* Icon/Logo */}
                <div className="absolute top-8 right-8 w-12 h-12 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center text-2xl">
                  {project.icon}
                </div>

                {/* Text Content */}
                <div>
                  <h3 className="text-3xl font-bold mb-3">{project.title}</h3>
                  <p className="text-lg font-medium mb-2 opacity-90">{project.subtitle}</p>
                  <p className="text-sm opacity-75">{project.category}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;

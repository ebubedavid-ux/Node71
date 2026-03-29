import { Link } from "react-router-dom";
import galileoImg from "../../assets/galileo.jpg";
import interlockImg from "../../assets/interlock.jpg";
import contentImg from "../../assets/segment.jpg";
import altshiftImg from "../../assets/alt+shift.jpg";
import boltshiftImg from "../../assets/boltshift.jpg";
import lightboxImg from "../../assets/lightbox.jpg";
import id7 from "../../assets/id7.jpg";
import id8 from "../../assets/id8.jpg";
import id9 from "../../assets/id9.jpg";
import { animateScrollSections } from "../../utils/animations";
import { useEffect } from "react";

const CaseStudies1 = () => {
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
      icon: "🔗",
      title: "Interlock",
      subtitle: "Social Media Campaigns",
      category: "Design",
      bgColor: "bg-[hsl(345,40%,25%)]",
    },
    {
      id: 3,
      image: contentImg,
      icon: "🚚",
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
    {
      id: 7,
      image: id7,
      icon: "🧩",
      title: "Layers",
      subtitle: "Mobile Coin View",
      category: "Technology",
      bgColor: "bg-[hsl(230,35%,18%)]", // indigo blue
    },
    {
      id: 8,
      image: id8,
      icon: "🍽️",
      title: "Epicurious",
      subtitle: "Corporate Website",
      category: "Design",
      bgColor: "bg-[hsl(145,45%,30%)]", // deep green
    },
    {
      id: 9,
      image: id9,
      icon: "🏦",
      title: "GlobalBank",
      subtitle: "Responsive Design",
      category: "Development",
      bgColor: "bg-[hsl(30,15%,35%)]", // gray brown
    },
  ];

  return (
    <section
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
     className="min-h-screen bg-gradient-to-br from-[hsl(50,70%,90%)] to-[hsl(270,60%,85%)] py-20 px-8  ">
      <div className="max-w-[1400px] mx-auto">
              {/* Header Section */}
          <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between mb-10 sm:mb-12 lg:mb-16">
            <div className="popin flex items-center border border-indigo-200 px-4 py-2 gap-2 rounded-xl mb-4 lg:mb-0">
              <div className="w-2 h-2 bg-[#5b7cff]"></div>
              <span className="text-gray-700 text-sm sm:text-base">
                
Selected works
              </span>
            </div>
            <div className="slideup relative lg:right-[18rem]">
              <h1 className="text-4xl sm:text-4xl md:text-5xl lg:text-8xl font-medium tracking-tight text-black leading-tight">
                

Our finished  {" "}
                <br className="hidden sm:ml-2 sm:block" />
                projects
              </h1>
            </div>
          </div>

        {/* Projects Grid */}
        <div className="slideup grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project) => (
            <Link
              to={`/casestudy/${project.id}`}
              key={project.id}
              className="group relative overflow-hidden rounded-[24px] bg-white shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 block"
            >
              {/* Image */}
              <div className="relative h-[320px] overflow-hidden bg-gray-200">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>

              {/* Card Footer */}
              <div
                className={`${project.bgColor} p-8 text-white relative min-h-[180px] flex flex-col justify-between`}
              >
                {/* Icon */}
                <div className="absolute top-8 right-8 w-12 h-12 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center text-2xl">
                  {project.icon}
                </div>

                {/* Text */}
                <div>
                  <h3 className="text-3xl font-bold mb-3">
                    {project.title}
                  </h3>
                  <p className="text-lg font-medium mb-2 opacity-90">
                    {project.subtitle}
                  </p>
                  <p className="text-sm opacity-75">{project.category}</p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CaseStudies1;

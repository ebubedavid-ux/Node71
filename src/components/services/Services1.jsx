import { useNavigate, Link } from "react-router-dom";
import {
  PieChart,
  TrendingUp,
  Settings,
  Lightbulb,
  Code,
  Briefcase,
  Palette,
} from "lucide-react";

import marketing from "../../assets/marketing-strategy.jpg";
import system from "../../assets/System-and-Software.jpg";
import Digital from "../../assets/Digital.jpg";
import web from "../../assets/Web.jpg";
import brand from "../../assets/Brand.jpg";
import ux from "../../assets/UX-UI.jpg";
import officeMeeting from "../../assets/office-meeting.jpg";
import { animateScrollSections } from "../../utils/animations";
import { useEffect } from "react";

const Services1 = () => {
  const navigate = useNavigate();

useEffect(() => {
      const cleanup = animateScrollSections();
      return () => cleanup(); // cleanup when unmounting
    }, []); 
  const services = [
    {
      id: 1,
      icon: PieChart,
      title: "Advanced Analystics",
      description:
        "Our strategic solutions unlock opportunities and solve business problems.",
      image: officeMeeting,
    },
    {
      id: 2,
      icon: TrendingUp,
      title: "Marketing Strategy",
      description:
        "We combine audience insights with our strategic expertise.",
      image: marketing,
    },
    {
      id: 3,
      icon: Settings,
      title: "System and Software",
      description:
        "We prototype interaction, animation and experiences to bring UI to life.",
      image: system,
    },
    {
      id: 4,
      icon: Lightbulb,
      title: "Digital Strategy",
      description:
        "Design is at the heart of everything we do, with every solution tailored to the needs of each client.",
      image: Digital,
    },
    {
      id: 5,
      icon: Code,
      title: "Web Development",
      description:
        "Creative and functional, we develop comprehensive Design Systems.",
      image: web,
    },
    {
      id: 6,
      icon: Briefcase,
      title: "Brand Identity",
      description:
        "Visuals and aesthetics are the best tools to communicate effectively.",
      image: brand,
    },
    {
      id: 7,
      icon: Palette,
      title: "UX/UI Design",
      description:
        "We elevate user experiences through meticulous research and creative design.",
      image: ux,
    },
  ];

  // Split arrays based on your layout requirement
  const array1 = services.slice(0, 2); // first 2
  const array2 = services.slice(2, 3); // next 1 (full width)
  const array3 = services.slice(3); // remaining 4

const ServiceCard = ({ service, fullWidthImage = false }) => {
  const Icon = service.icon;
  return (
    <Link
      to={`/services/${service.id}`}
      className="bg-white block bg-card rounded-3xl shadow-sm hover:shadow-xl transition-all duration-300 group overflow-hidden"
    >
      <div className="flex flex-col lg:flex-row gap-6 items-start">
        {/* Left Content */}
        <div className="flex-1 space-y-6 m-8">
          <div className="w-12 h-12 rounded-full bg-secondary flex items-center justify-center group-hover:bg-primary group-hover:text-primary-foreground transition-colors duration-300">
            <Icon className="w-6 h-6" />
          </div>

          <div>
            <h3 className="text-2xl font-bold text-card-foreground mb-3">
              {service.title}
            </h3>
            <p className="text-muted-foreground leading-relaxed">
              {service.description}
            </p>
          </div>

          <button className="flex items-center gap-2 text-primary hover:gap-4 transition-all duration-300 font-medium">
            <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center group-hover:bg-accent transition-colors duration-300">
              <svg
                className="w-5 h-5 text-primary-foreground"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 5l7 7-7 7"
                />
              </svg>
            </div>
            <span className="text-card-foreground">Learn More</span>
          </button>
        </div>

        {/* Right Image */}
        <div
          className={`h-120 rounded-2xl overflow-hidden group-hover:scale-105 transition-transform duration-300 ${
            fullWidthImage ? "lg:w-150 w-full" : "lg:w-64 w-full"
          }`}
        >
          <img
            src={service.image}
            alt={service.title}
            className="w-full h-full object-cover"
          />
        </div>
      </div>
    </Link>
  );
};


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
      className="min-h-screen bg-background py-16 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-7xl mx-auto">
        {/* Header Section */}
          <div className="popin flex flex-col lg:flex-row items-start lg:items-center justify-between mb-10 sm:mb-12 lg:mb-16">
            <div className="flex items-center border border-indigo-300 px-4 py-2 gap-2 rounded-lg mb-4 lg:mb-0">
              <div className="w-2 h-2 bg-[#5b7cff]"></div>
              <span className="text-gray-700 text-sm sm:text-base">
                
What we do
              </span>
            </div>
            <div className="slideup relative lg:right-[10rem]">
              <h1 className="text-4xl sm:text-4xl md:text-5xl lg:text-8xl font-medium tracking-tight text-black leading-tight">
                


Innovative digital  {" "}
                <br className="hidden sm:ml-2 sm:block" />
                 solution services
              </h1>
            </div>
          </div>

        {/* === Row 1 (2 items) === */}
        <div className="slideup grid grid-cols-1 lg:grid-cols-2 gap-6 mb-10">
          {array1.map((service) => (
            <ServiceCard key={service.id} service={service} />
          ))}
        </div>

       {/* === Row 2 (1 full-width item) === */}
<div className="grid grid-cols-1 gap-6 mb-10">
  {array2.map((service) => (
    <ServiceCard key={service.id} service={service} fullWidthImage />
  ))}
</div>

        {/* === Row 3 (4 items, 2 per row) === */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {array3.map((service) => (
            <ServiceCard key={service.id} service={service} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Services1;

import '../index.css'; 
import Navigation from "../components/Navigation";
import HeroSection from "../components/HeroSection";
import AboutSection from "../components/AboutSection";
//import ServicesSection from "../components/ServicesSection";
//import StatsSection from "../components/StatsSection";
//import CTASection from "../components/CTASection";
import Footer from "../components/Footer";
import DigitalServices from "../components/DigitalServices";
import Results from "../components/Results";
import Projects from "../components/Projects";
import Team from "../components/Team";
import News from "../components/News";


const Index = () => {
  return (
    <div className="min-h-screen bg-[#f8f8ff]">
     <Navigation
  bgStyle={{
    backgroundImage: `
      linear-gradient(90deg, #EEF2FF 20%, #DDF4F8 50%, #F6E9EB 60%),
      linear-gradient(to bottom, rgba(255,255,255,1) 60%, rgba(255,255,255,0) 100%)
    `,
    backgroundBlendMode: "multiply",
  }}
/>

      <HeroSection />
      <AboutSection />
      <DigitalServices/>
      <Results/>
      <Projects/>
      <Team/>
      <News/>
     
      <Footer />
    </div>
  );
};

export default Index;

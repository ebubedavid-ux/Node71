import Services1 from "../../components/services/Services1";
import Services2 from "../../components/services/Services2";

import ServicesHero from "../../components/services/ServicesHero";
import Navigation from "../../components/Navigation";
import Footer from "../../components/Footer";

const Services= () => {
  return (
    <div className="bg-[#f8f8ff]">
      <Navigation />
       <ServicesHero />
      <Services1/>
       <Services2/>
        
      <Footer/>
    </div>
  )
}

export default Services;

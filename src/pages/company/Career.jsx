import CareerBody from "../../components/company/CareerBody";
import CareerHero from "../../components/company/CareerHero";
import Navigation from "../../components/Navigation";
import Footer from "../../components/Footer";

const Career = () => {
  return (
    <div>
      <Navigation className="bg-[#f8f8ff]" />
      <CareerHero />
      <CareerBody/>
      <Footer />
    </div>
  )
}

export default Career

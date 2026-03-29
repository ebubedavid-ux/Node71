import FaqsHero from "../../components/company/FaqsHero";
import FaqsBody from "../../components/company/FaqsBody";
import Navigation from "../../components/Navigation";
import Footer from "../../components/Footer";

const Faqs = () => {
  return (
    <div className="bg-[#f8f8ff]" >
      <Navigation />
      <FaqsHero />
      <FaqsBody/>
      <Footer />
    </div>
  )
}

export default Faqs

import CoreValuesBody from "../../components/company/CoreValuesBody";
import CoreValuesHero from "../../components/company/CoreValuesHero";
import Navigation from "../../components/Navigation";
import Footer from "../../components/Footer";

const CoreValues = () => {
  return (
    <div className="bg-[#f8f8ff]">
       <Navigation />
      <CoreValuesHero/>
      <CoreValuesBody/>
      
      <Footer />
    </div>
  )
}

export default CoreValues;

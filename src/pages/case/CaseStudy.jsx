import CaseStudy1 from "../../components/case/CaseStudies1";


import CaseStudyHero from "../../components/case/CaseStudiesHero";
import Footer from "../../components/Footer";
import Navigation from "../../components/Navigation";
const CaseStudy = () => {
  return (
    <div className="bg-[#f8f8ff]">
      <Navigation />
      <CaseStudyHero/>
      <CaseStudy1/>
     
     
      <Footer/>
    </div>
  )
}

export default CaseStudy

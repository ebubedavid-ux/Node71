import Footer from "../../components/Footer";
import CompanyHero from "../../components/company/CompanyHero";
import CompanyBusiness from "../../components/company/CompanyBusiness";
import CompanyDigital from "../../components/company/CompanyDigital";
import CompanyTestimonial from "../../components/company/CompanyTestimonial";
import CompanyGetStarted from "../../components/company/CompanyGetStarted";
import CompanyAwards from "../../components/company/CompanyAwards";
import Navigation from "../../components/Navigation";
const Company = () => {
  return (
    <div className="bg-[#f8f8ff]">
      <Navigation  />
      <CompanyHero />
      <CompanyBusiness />
      <CompanyDigital />
      <CompanyTestimonial />
      <CompanyAwards />
      <CompanyGetStarted />
      <Footer />
    </div>
  );
};

export default Company;

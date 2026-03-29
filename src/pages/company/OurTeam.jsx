import OurTeamHero from "../../components/company/OurTeamHero";
import OurTeamBody from "../../components/company/OurTeamTheTeam";
import Navigation from "../../components/Navigation";
import Footer from "../../components/Footer";

const OurTeam = () => {
  return (
    <div className="bg-gray-50">
      <Navigation />
      <OurTeamHero />
      <OurTeamBody/>
      <Footer />
    </div>
  )
}

export default OurTeam

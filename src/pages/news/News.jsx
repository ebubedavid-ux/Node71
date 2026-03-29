import News1 from "../../components/news/News1";
import News2 from "../../components/news/News2";
import NewsHero from "../../components/news/NewsHero";
import Navigation from "../../components/Navigation";
import Footer from "../../components/Footer";

const News = () => {
  return (
    <div className="bg-[#f8f8ff]">
      <Navigation />
       <NewsHero/>
      <News1/>
      <News2/>
      
      <Footer/>
    </div>
  )
}

export default News;

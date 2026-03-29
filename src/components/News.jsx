import { ArrowRight } from "lucide-react";
import featuredImage from "../assets/news-featured.jpg";
import lifestyle1Image from "../assets/news-lifestyle1.jpg";
import socialImage from "../assets/news-social.jpg";
import lifestyle2Image from "../assets/news-lifestyle2.jpg";
import { useEffect } from "react";
import { animateScrollSections } from "../utils/animations";

const News = () => {
      useEffect(() => {
        const cleanup = animateScrollSections();
        return () => cleanup(); // cleanup when unmounting
      }, []);

  const articles = [
    {
      id: 1,
      category: "LIFESTYLE",
      categoryColor: "text-[#5B6EF5]",
      date: "20 NOV 2024",
      author: "ADMIN",
      title: "Why Personalization is the Future of Digital Advertising",
      image: lifestyle1Image,
    },
    {
      id: 2,
      category: "SOCIAL MEDIA",
      categoryColor: "text-[#5B6EF5]",
      date: "20 NOV 2024",
      author: "ADMIN",
      title: "Top Crypto Exchange Influencers in Hong Kong",
      image: socialImage,
    },
    {
      id: 3,
      category: "LIFESTYLE",
      categoryColor: "text-[#5B6EF5]",
      date: "20 NOV 2024",
      author: "ADMIN",
      title: "Top UI/UX Design Trends for 2024",
      image: lifestyle2Image,
    },
  ];

  return (
    <section className="min-h-screen py-16 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      <div className="max-w-5xl mx-auto relative">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Sidebar */}
          <div className="popin lg:col-span-2 flex items-start border border-indigo-200 rounded-xl h-10 justify-center py-2 gap-2 mb-4 lg:mb-0 ">
          <aside className=" lg:col-span-2 flex items-center gap-2 mb-4 lg:mb-0">
            <div className="w-2 h-2 bg-[#5B6EF5] rounded-full"></div>
            <span className="text-sm text-gray-700 font-medium">Recent post</span>
          </aside>
          </div>

          {/* Main Content */}
          <main className="lg:col-span-10">
            {/* Heading */}
            <div className="slideup">
            <h1 className=" text-3xl sm:text-4xl lg:text-7xl font-medium text-gray-900 mb-8 lg:mb-12 leading-snug lg:leading-tight">
              Latest news and<br />
              industry insights
            </h1>
            </div>

            {/* Featured Article */}
            <div className=" bg-transparent rounded-3xl overflow-hidden mb-8 group cursor-pointer transition-all duration-300 relative">
              <div className="slideup relative">
                <div className="aspect-[16/9] overflow-hidden rounded-3xl">
                  <img
                    src={featuredImage}
                    alt="Top Digital Agency Case Studies in Web3 Marketing"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
              </div>

              <div className="p-6 sm:p-8 md:p-10 relative">
                <div className="flex flex-wrap items-center gap-3 text-sm mb-4">
                  <span className="text-[#5B6EF5] font-medium uppercase tracking-wide">COMPANY</span>
                  <span className="text-gray-400">•</span>
                  <span className="text-gray-500">20 NOV 2024</span>
                  <span className="text-gray-400">•</span>
                  <span className="text-gray-500 uppercase text-xs tracking-wide">ADMIN</span>
                </div>

                <h2 className="text-2xl sm:text-3xl md:text-4xl font-medium text-gray-900 mb-4 pr-0 md:pr-16">
                  Top Digital Agency Case Studies in Web3 Marketing
                </h2>

                <p className="text-gray-600 text-base sm:text-lg leading-relaxed max-w-full md:max-w-3xl">
                  We bring deep, functional expertise, but are known for our holistic perspective: we capture value across boundaries...
                </p>

                {/* Arrow Button */}
                <button 
                  className="absolute md:bottom-8 md:right-8 bottom-4 right-4 w-12 h-12 sm:w-14 sm:h-14 bg-[#5B6EF5] rounded-full flex items-center justify-center text-white transition-all duration-300 hover:bg-[#4A5DD8] hover:scale-110 shadow-lg"
                  aria-label="Read more"
                >
                  <ArrowRight className="w-5 h-5 sm:w-6 sm:h-6" />
                </button>
              </div>
            </div>

            {/* Article List */}
            <div className="space-y-6">
              {articles.map((article) => (
                <article
                  key={article.id}
                  className="bg-transparent border-t border-gray-300 overflow-hidden group cursor-pointer transition-all duration-300"
                >
                  <div className="grid grid-cols-1 sm:grid-cols-12 gap-6 p-4 sm:p-6">
                    {/* Image */}
                    <div className="sm:col-span-4">
                      <div className="aspect-[4/3] rounded-xl overflow-hidden">
                        <img
                          src={article.image}
                          alt={article.title}
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                      </div>
                    </div>

                    {/* Content */}
                    <div className="sm:col-span-8 flex flex-col justify-center mt-4 sm:mt-0">
                      <div className="flex flex-wrap items-center gap-3 text-sm mb-2">
                        <span className={`${article.categoryColor} font-medium uppercase tracking-wide`}>
                          {article.category}
                        </span>
                        <span className="text-gray-400">•</span>
                        <span className="text-gray-500">{article.date}</span>
                        <span className="text-gray-400">•</span>
                        <span className="text-gray-500 uppercase text-xs tracking-wide">{article.author}</span>
                      </div>

                      <h3 className="text-xl sm:text-2xl md:text-3xl font-medium text-gray-900 leading-tight group-hover:text-[#5B6EF5] transition-colors duration-300">
                        {article.title}
                      </h3>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </main>
        </div>
      </div>
    </section>
  );
};

export default News;

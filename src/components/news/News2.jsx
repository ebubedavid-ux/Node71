import React, { useState } from "react";
import { Link } from "react-router-dom";
import news1 from "../../assets/news-1.jpg";
import news2 from "../../assets/news-2.jpg";
import news3 from "../../assets/news-3.jpg";
import news4 from "../../assets/news-4.jpg";
import news5 from "../../assets/news-5.jpg";
import news6 from "../../assets/news-6.jpg";
import news7 from "../../assets/news-7.jpg";
import news8 from "../../assets/news-8.jpg";
import news9 from "../../assets/news-9.jpg";
import { animateScrollSections } from "../../utils/animations";
import { useEffect } from "react";
const News2 = () => {
  const [activeCategory, setActiveCategory] = useState("All");
useEffect(() => {
      const cleanup = animateScrollSections();
      return () => cleanup(); // cleanup when unmounting
    }, []); 

  const categories = ["All", "Company", "Lifestyle", "Social Media", "Uncategorized"];

  const articles = [
    {
      id: 1,
      image: news1,
      category: "COMPANY",
      date: "20 NOV 2024",
      author: "ADMIN",
      title: "Top Digital Agency Case Studies in Web3 Marketing",
      description:
        "We bring deep, functional expertise, but are known for our holistic perspective: we capture value across...",
      hero: news1,
    },
    {
      id: 2,
      image: news2,
      category: "LIFESTYLE",
      date: "20 NOV 2024",
      author: "ADMIN",
      title: "Why Personalization is the Future of Digital...",
      description:
        "We bring deep, functional expertise, but are known for our holistic perspective: we capture value across...",
      hero: news2,
    },
    {
      id: 3,
      image: news3,
      category: "LIFESTYLE",
      date: "20 NOV 2024",
      author: "ADMIN",
      title: "Top UI/UX Design Trends for 2024",
      description:
        "We bring deep, functional expertise, but are known for our holistic perspective: we capture value across...",
      hero: news3,
    },
    {
      id: 4,
      image: news4,
      category: "COMPANY",
      date: "20 NOV 2024",
      author: "ADMIN",
      title: "LinkedIn Marketing Insights in Southeast Asia",
      description:
        "We bring deep, functional expertise, but are known for our holistic perspective: we capture value across...",
      hero: news4,
    },
    {
      id: 5,
      image: news5,
      category: "LIFESTYLE",
      date: "20 NOV 2024",
      author: "ADMIN",
      title: "Top Insider Tips to Master Twitch Marketing",
      description:
        "We bring deep, functional expertise, but are known for our holistic perspective: we capture value across...",
      hero: news5,
    },
    {
      id: 6,
      image: news6,
      category: "SOCIAL MEDIA",
      date: "20 NOV 2024",
      author: "ADMIN",
      title: "Top Digital Agencies Transforming E-...",
      description:
        "We bring deep, functional expertise, but are known for our holistic perspective: we capture value across...",
      hero: news6,
    },
    {
      id: 7,
      image: news7,
      category: "LIFESTYLE",
      date: "20 NOV 2024",
      author: "ADMIN",
      title: "10 Must-Know SEO Strategies for 2024 from...",
      description:
        "We bring deep, functional expertise, but are known for our holistic perspective: we capture value across...",
      hero: news7,
    },
    {
      id: 8,
      image: news8,
      category: "COMPANY",
      date: "20 NOV 2024",
      author: "ADMIN",
      title: "Top TikTok Campaigns That Dominated Social...",
      description:
        "We bring deep, functional expertise, but are known for our holistic perspective: we capture value across...",
      hero: news8,
    },
    {
      id: 9,
      image: news9,
      category: "LIFESTYLE",
      date: "20 NOV 2024",
      author: "ADMIN",
      title: "How AI is Shaping Content Marketing in the Digital...",
      description:
        "We bring deep, functional expertise, but are known for our holistic perspective: we capture value across...",
      hero: news9,
    },
  ];

  const filteredArticles =
    activeCategory === "All"
      ? articles
      : articles.filter(
          (article) =>
            article.category.toLowerCase() === activeCategory.toLowerCase()
        );

  return (
    <div className="w-full border-t-1 min-h-screen  py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-12">
          <h1 className="text-5xl lg:text-6xl font-medium text-gray-900 mb-6 lg:mb-0">
            Top Picks
          </h1>

          {/* Category Buttons */}
          <div className="slideup flex flex-wrap gap-3">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                  activeCategory === category
                    ? "bg-gray-900 text-white"
                    : "bg-white text-gray-600 hover:bg-gray-100 border border-gray-200"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Articles Grid */}
        <div className="slideup grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredArticles.map((article) => (
            <Link
              key={article.id}
              to={`/news/${article.id}`}
              state={{ article }}
            >
              <article className=" rounded-2xl overflow-hidden   transition-shadow duration-300 cursor-pointer group">
                <div className="relative rounded-xl h-80 overflow-hidden">
                  <img
                    src={article.image}
                    alt={article.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>

                <div className="p-6">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs font-bold text-indigo-600 tracking-wider">
                      {article.category}
                    </span>
                    <span className="text-xs text-gray-500">
                      {article.date} • {article.author}
                    </span>
                  </div>

                  <h2 className="text-xl font-bold text-gray-900 mb-3 leading-tight group-hover:text-indigo-600 transition-colors duration-200">
                    {article.title}
                  </h2>

                  <p className="text-gray-600 text-sm leading-relaxed">
                    {article.description}
                  </p>
                </div>
              </article>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};

export default News2;

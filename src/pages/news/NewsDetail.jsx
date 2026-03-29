import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import Navigation from "../../components/Navigation";
import {
  Facebook,
  Twitter,
  Linkedin,
  Link2,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

import Footer from "../../components/Footer";
import news1 from "../../assets/news-1.jpg";
import news2 from "../../assets/news-2.jpg";
import news3 from "../../assets/news-3.jpg";
import news4 from "../../assets/news-4.jpg";
import news5 from "../../assets/news-5.jpg";
import news6 from "../../assets/news-6.jpg";
import news7 from "../../assets/news-7.jpg";
import news8 from "../../assets/news-8.jpg";
import news9 from "../../assets/news-9.jpg";

import newsImage1 from "../../assets/news-image-1.jpg";
import newsImage2 from "../../assets/news-image-2.jpg";

// Example article data (should match IDs and content from News2.jsx)
const articles = [
  {
    id: 1,
    category: "Company",
    date: "20 NOV 2024",
    author: "ADMIN",
    title: "Top Digital Agency Case Studies in Web3 Marketing",
    image: news1,
    content: [
      "Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium. Lorem ipsum dolor sit amet, lorem ornare ipsum duis lacus ac elit in interdum veritis et quas architecto beatae vitae dicta sunt explicabo.",
      "Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam.",
      "Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium. Lorem ipsum dolor sit amet, lorem ornare ipsum duis lacus ac elit in interdum veritis et quas architecto beatae vitae dicta sunt explicabo.",
    ],
  },
  {
    id: 2,
    category: "Lifestyle",
    date: "20 NOV 2024",
    author: "ADMIN",
    title: "Why Personalization is the Future of Digital Advertising",
    image: news2,
    content: [
      "In the modern marketing landscape, personalization isn't optional — it's essential. Brands that tailor experiences to users' preferences see higher engagement and retention.",
      "Using machine learning and behavioral analytics, businesses can now deliver content that resonates uniquely with each customer.",
    ],
  },
  {
    id: 3,
    category: "Lifestyle",
    date: "20 NOV 2024",
    author: "ADMIN",
    title: "Top UI/UX Design Trends for 2024",
    image:  news3,
    content: [
      "Design trends for 2024 focus on accessibility, microinteractions, and immersive storytelling. Simplicity and motion-driven interfaces dominate the landscape.",
      "From 3D interfaces to AI-assisted design tools, the goal is to humanize digital interaction like never before.",
    ],
  },
  {
    id: 4,
    category: "Company",
    date: "20 NOV 2024",
    author: "ADMIN",
    title: "LinkedIn Marketing Insights in Southeast Asia",
    image: news4,
    content: [
      "LinkedIn continues to grow as a B2B powerhouse in Southeast Asia, enabling brands to connect with industry professionals.",
      "Understanding engagement algorithms and localized campaigns can drive incredible visibility for startups and agencies alike.",
    ],
  },
  {
    id: 5,
    category: "Lifestyle",
    date: "20 NOV 2024",
    author: "ADMIN",
    title: "Top Insider Tips to Master Twitch Marketing",
    image: news5,
    content: [
      "Twitch isn't just for gamers anymore — it’s a thriving hub for creators and marketers.",
      "Brands that engage authentically with streamers can tap into loyal communities and boost conversions.",
    ],
  },
  {
    id: 6,
    category: "Social Media",
    date: "20 NOV 2024",
    author: "ADMIN",
    title: "Top Digital Agencies Transforming E-Commerce in 2024",
    image: news6,
    content: [
      "Digital agencies are reshaping how e-commerce brands scale globally through advanced analytics, content automation, and influencer strategy.",
      "Learn how to build sustainable brand loyalty by leveraging storytelling and omnichannel engagement.",
    ],
  },
  {
    id: 7,
    category: "Lifestyle",
    date: "20 NOV 2024",
    author: "ADMIN",
    title: "10 Must-Know SEO Strategies for 2024",
    image: news7,
    content: [
      "SEO continues to evolve with AI-driven updates, user intent optimization, and voice search.",
      "These strategies will help ensure your brand remains discoverable and competitive across all major search engines.",
    ],
  },
  {
    id: 8,
    category: "Company",
    date: "20 NOV 2024",
    author: "ADMIN",
    title: "Top TikTok Campaigns That Dominated Social Media",
    image: news8,
    content: [
      "TikTok has become a creative goldmine for brand storytelling.",
      "We break down the campaigns that went viral and the psychology behind their success.",
    ],
  },
  {
    id: 9,
    category: "Lifestyle",
    date: "20 NOV 2024",
    author: "ADMIN",
    title: "How AI is Shaping Content Marketing in the Digital Age",
    image: news9,
    content: [
      "AI tools are revolutionizing how marketers create, analyze, and distribute content at scale.",
      "From predictive analytics to auto-generated copy, discover how AI is redefining digital strategy in 2024 and beyond.",
    ],
  },
];

const NewsDetail = () => {
  const { id } = useParams();
  const article = articles.find((a) => a.id === Number(id));

  const [comments] = useState([
    {
      id: 1,
      author: "Jax Doe",
      date: "6 March 2023",
      content:
        "There is more try what I am, looking for thank you so much! for these tutorials!",
      replies: [
        {
          id: 2,
          author: "Mike",
          date: "7 March 2023",
          content: "It would be great to try this theme on my businesses.",
        },
      ],
    },
    {
      id: 3,
      author: "Elicia",
      date: "12 March 2023",
      content: "What a nice article & it keeps me reading more and more!",
    },
  ]);

  if (!article) {
    return (
      <div className="min-h-screen flex items-center justify-center text-gray-600 text-lg">
        Article not found.
      </div>
    );
  }

  const currentIndex = articles.findIndex((a) => a.id === article.id);
  const prevArticle = articles[currentIndex - 1];
  const nextArticle = articles[currentIndex + 1];

  return (
    <div className="bg-[#f8f8ff]">
      <Navigation/>
    <div className="min-h-screen lg:w-screen ">
      <article className="w-full px-4 lg:px-16 py-12 mx-auto">
        {/* Header Meta */}
        <div className="flex items-center gap-4 text-sm mb-6">
          <span className="text-gray-600 uppercase tracking-wide">
            {article.category}
          </span>
          <span className="text-gray-400">{article.date}</span>
          <span className="text-gray-400">{article.author}</span>
        </div>

        {/* Title */}
        <h1 className="text-5xl md:text-6xl font-bold mb-12 leading-tight text-gray-900">
          {article.title}
        </h1>

        {/* Hero Image */}
        <div className="mb-12">
          <img
            src={article.image}
            alt={article.title}
            className="w-full h-auto rounded-2xl object-cover"
          />
        </div>

        {/* Content Paragraphs */}
        {article.content.map((para, i) => (
          <p key={i} className="text-gray-700 text-base leading-relaxed mb-8">
            {para}
          </p>
        ))}

        {/* Quote Block */}
        <div className="bg-white rounded-2xl p-10 mb-10 border border-gray-200">
          <div className="flex gap-4">
            <div className="text-[#4169E1] text-6xl font-serif leading-none">
              "
            </div>
            <div className="flex-1">
              <p className="text-gray-900 text-xl font-medium mb-4 leading-relaxed">
                African décor reflects harmony with nature which is reflected in
                its materials.
              </p>
              <p className="text-gray-500 text-sm uppercase tracking-wider">
                — JANE COOPER
              </p>
            </div>
          </div>
        </div>

        {/* Image Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
          <img
            src={newsImage1}
            alt="Related visual 1"
            className="w-full h-auto rounded-2xl object-cover"
          />
          <img
            src={newsImage2}
            alt="Related visual 2"
            className="w-full h-auto rounded-2xl object-cover"
          />
        </div>

        {/* Tags & Share */}
        <div className="flex flex-wrap items-center justify-between gap-4 py-8 border-t border-b border-gray-300 mb-12">
          <div className="flex flex-wrap gap-2 sm:gap-3">
  {["Event", "Planning", "Trends", "Strategy"].map((tag) => (
    <span
      key={tag}
      className="px-4 py-2 border border-gray-300 rounded-full text-sm text-gray-600 hover:bg-white transition-colors cursor-pointer"
    >
      {tag}
    </span>
  ))}
</div>

          <div className="flex items-center gap-3">
            <span className="text-sm font-medium text-gray-900 uppercase tracking-wide">
              SHARE
            </span>
            {[Facebook, Twitter, Linkedin, Link2].map((Icon, i) => (
              <button
                key={i}
                className="p-2 hover:bg-white rounded-full transition-colors"
              >
                <Icon className="w-4 h-4 text-gray-600" />
              </button>
            ))}
          </div>
        </div>

        {/* Post Navigation */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          {prevArticle && (
            <Link to={`/news/${prevArticle.id}`} className="group cursor-pointer">
              <div className="flex items-center gap-2 text-xs text-gray-500 uppercase tracking-wider mb-3">
                <ChevronLeft className="w-4 h-4" />
                <span>Previous Post</span>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 group-hover:text-[#4169E1] transition-colors">
                {prevArticle.title}
              </h3>
            </Link>
          )}

          {nextArticle && (
            <Link
              to={`/news/${nextArticle.id}`}
              className="group cursor-pointer text-left md:text-right"
            >
              <div className="flex items-center justify-start md:justify-end gap-2 text-xs text-gray-500 uppercase tracking-wider mb-3">
                <span>Next Post</span>
                <ChevronRight className="w-4 h-4" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 group-hover:text-[#4169E1] transition-colors">
                {nextArticle.title}
              </h3>
            </Link>
          )}
        </div>

        {/* Comments Section */}
        <div className="mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-8">
            {comments.length} Comments
          </h2>

          {comments.map((comment) => (
            <div key={comment.id} className="mb-8">
              <div className="flex gap-4">
                <div className="w-12 h-12 rounded-full bg-gray-300"></div>
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <h4 className="font-semibold text-gray-900">
                      {comment.author}
                    </h4>
                    <span className="text-sm text-gray-500">
                      {comment.date}
                    </span>
                  </div>
                  <p className="text-gray-700 mb-3">{comment.content}</p>
                  <button className="text-sm font-semibold text-gray-900 hover:text-[#4169E1] underline">
                    Reply
                  </button>

                  {comment.replies &&
                    comment.replies.map((reply) => (
                      <div key={reply.id} className="mt-6 ml-12 flex gap-4">
                        <div className="w-12 h-12 rounded-full bg-gray-300"></div>
                        <div className="flex-1">
                          <div className="flex items-center gap-3 mb-2">
                            <h4 className="font-semibold text-gray-900">
                              {reply.author}
                            </h4>
                            <span className="text-sm text-gray-500">
                              {reply.date}
                            </span>
                          </div>
                          <p className="text-gray-700 mb-3">{reply.content}</p>
                          <button className="text-sm font-semibold text-gray-900 hover:text-[#4169E1] underline">
                            Reply
                          </button>
                        </div>
                      </div>
                    ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Comment Form */}
        <div className=" rounded-2xl p-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">
            Leave A Reply
          </h2>
          <p className="text-gray-600 text-sm mb-6">
            Your email address will not be published. Required fields are marked
            *
          </p>

          <form className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <input
                type="text"
                placeholder="Your Name*"
                className="px-4 py-3  bg-white rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#4169E1]"
              />
              <input
                type="email"
                placeholder="Email Address*"
                className="px-4 py-3 bg-white rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#4169E1]"
              />
              <input
                type="text"
                placeholder="Your Website"
                className="px-4 py-3 bg-white rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#4169E1]"
              />
            </div>

            <textarea
              placeholder="Comment"
              rows={6}
              className="w-full px-4 py-3 bg-white rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#4169E1] resize-none"
            ></textarea>

            <div className="flex items-start gap-2">
              <input
                type="checkbox"
                id="save-info"
                className="mt-1 w-4 h-4 rounded border-gray-300 text-[#4169E1] focus:ring-[#4169E1]"
              />
              <label htmlFor="save-info" className="text-sm text-gray-600">
                Save my info for next time.
              </label>
            </div>

            <button
              type="submit"
              className="flex items-center gap-2 px-6 py-3 bg-[#4169E1] text-white rounded-full font-semibold hover:bg-[#3558c7]"
            >
              <span className="w-5 h-5 bg-white text-[#4169E1] rounded-full flex items-center justify-center text-xs">
                ➜
              </span>
              Post Comment
            </button>
          </form>
        </div>
      </article>
    </div>

<Footer/>
    </div>


  );
};

export default NewsDetail;

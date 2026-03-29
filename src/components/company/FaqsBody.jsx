import { useState } from 'react';
import { animateScrollSections } from "../../utils/animations";
import { useEffect } from "react";

const FaqsBody = () => {
    useEffect(() => {
      const cleanup = animateScrollSections();
      return () => cleanup(); // cleanup when unmounting
    }, []);
  
  const [activeCategory, setActiveCategory] = useState('General Questions');
  const [expandedQuestion, setExpandedQuestion] = useState(0);

  const categories = [
    'General Questions',
    'Careers Questions',
    'Projects & Customer Support'
  ];

  const faqData = {
    'General Questions': [
      {
        question: 'What is it that makes you stand out in the industry?',
        answer: 'Anything we do we are swift and thorough. We get our inspiration and motivation from our plethora of product thinking management teams. Our mid-level management not only takes care of the assigned work but goes one step beyond in power-consulting our customers at the right time and on the right aspect. Every employee of Terralogic zeal to find solutions be it internal or for our partners.'
      },
      {
        question: 'In which countries can I find your company?',
        answer: 'We have offices in multiple countries across the globe, including the United States, India, and several European locations.'
      },
      {
        question: 'Which industries does your company provide its services?',
        answer: 'We serve a wide range of industries including technology, healthcare, finance, retail, and manufacturing sectors.'
      },
      {
        question: 'What does your services provide for its customers?',
        answer: 'Our services provide comprehensive solutions including consulting, development, implementation, and ongoing support tailored to your business needs.'
      },
      {
        question: 'What is your service expertise?',
        answer: 'We specialize in digital transformation, cloud solutions, AI integration, and custom software development with over 20 years of industry experience.'
      }
    ],
    'Careers Questions': [
      {
        question: 'What career opportunities are available?',
        answer: 'We offer various positions across different departments including engineering, design, marketing, and operations.'
      },
      {
        question: 'What is the application process?',
        answer: 'Our application process includes submitting your resume, initial screening, technical assessment, and final interviews with the team.'
      }
    ],
    'Projects & Customer Support': [
      {
        question: 'How do you handle project timelines?',
        answer: 'We work closely with clients to establish realistic timelines and provide regular updates throughout the project lifecycle.'
      },
      {
        question: 'What support do you offer after project completion?',
        answer: 'We provide comprehensive post-launch support including maintenance, updates, and technical assistance as needed.'
      }
    ]
  };

  const currentFaqs = faqData[activeCategory ] || [];

  return (
    <div
     style={{
    backgroundImage: `
      linear-gradient(
        to bottom,
        rgb(255, 237, 242) 0%,      /* pink-100 */
        rgb(250, 245, 255) 10%,     /* purple-50 */
        rgba(217, 207, 254, 1) 20%,     /* cyan-100 */
        transparent 100%
      )
    `,
  }}
     className="min-h-screen  px-6 py-16">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="slideup text-center mb-20">
          <h1 className="text-6xl md:text-7xl  text-black leading-tight">
            Read most<br />frequent questions
          </h1>
        </div>

        <div className="flex flex-col lg:flex-row gap-12">
          {/* Sidebar */}
          <div className="lg:w-80 flex-shrink-0">
            <div className="bg-transprent backdrop-blur-sm rounded-3xl p-6 ">
              {/* Find your answer button */}
              <div className="popin lg:absolute bottom-[30rem] lg:border p-2 lg:border-indigo-300 rounded-lg h-10">
              <button className="w-full text-left mb-8 flex items-center gap-2 text-base font-medium text-black">
                <span className="w-2 h-2 bg-indigo-600 rounded-full"></span>
                Find your answer
              </button>
              </div>

              {/* Categories */}
              <div className="space-y-4 mb-12">
                {categories.map((category, index) => (
                  <button
                    key={category}
                    onClick={() => setActiveCategory(category)}
                    className={`block w-full text-left text-lg transition-colors ${
                      activeCategory === category
                        ? 'text-black font-medium'
                        : 'text-gray-400 font-normal'
                    }`}
                  >
                    {category}
                  </button>
                ))}
              </div>

              {/* Contact section */}
              <div className="pt-6 border-t border-gray-300">
                <p className="text-sm text-gray-600 mb-2">
                  Haven't found an answer to your query?
                </p>
                <button className="text-sm font-semibold text-black underline hover:no-underline">
                  Contact Us
                </button>
              </div>
            </div>
          </div>

          {/* Main content */}
          <div className="flex-1">
            <div className="space-y-6">
              {currentFaqs.map((faq, index) => (
                <div key={index} className="bg-transparent">
                  <button
                    onClick={() => setExpandedQuestion(expandedQuestion === index ? -1 : index)}
                    className="w-full text-left"
                  >
                    <div className="flex items-start gap-3 group">
                      <div className="flex-shrink-0 mt-1">
                        <svg
                          width="24"
                          height="24"
                          viewBox="0 0 24 24"
                          fill="none"
                          className="text-indigo-600"
                        >
                          <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2" />
                          <path
                            d="M12 16C12.8284 16 13.5 15.3284 13.5 14.5C13.5 13.6716 12.8284 13 12 13C11.1716 13 10.5 13.6716 10.5 14.5C10.5 15.3284 11.1716 16 12 16Z"
                            fill="currentColor"
                          />
                          <path
                            d="M12 12C12.5523 12 13 11.5523 13 11V8C13 7.44772 12.5523 7 12 7C11.4477 7 11 7.44772 11 8V11C11 11.5523 11.4477 12 12 12Z"
                            fill="currentColor"
                          />
                        </svg>
                      </div>
                      <div className="flex-1">
                        <h3 className="text-2xl md:text-3xl  text-black mb-4 group-hover:text-indigo-600 transition-colors">
                          {faq.question}
                        </h3>
                        {expandedQuestion === index && (
                          <p className="text-base md:text-lg text-gray-700 leading-relaxed pr-8 animate-in fade-in slide-in-from-top-2 duration-300">
                            {faq.answer}
                          </p>
                        )}
                      </div>
                    </div>
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FaqsBody;

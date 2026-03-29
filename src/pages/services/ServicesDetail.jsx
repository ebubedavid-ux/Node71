import { useState } from "react";
import { ChevronRight, Check, Plus, X, Download } from "lucide-react";
import { useParams, useNavigate } from "react-router-dom";
import consultantPortrait from "../../assets/consultant-portrait.jpg";
import brochurePreview from "../../assets/brochure-preview.jpg";
import officeMeeting from "../../assets/office-meeting.jpg";
import marketing from "../../assets/marketing-strategy.jpg";
import system from "../../assets/System-and-Software.jpg";
import Digital from "../../assets/Digital.jpg";
import web from "../../assets/Web.jpg";
import brand from "../../assets/Brand.jpg";
import ux from "../../assets/UX-UI.jpg";
import Footer from "../../components/Footer";
import Navigation from "../../components/Navigation";

const ServicesDetail = () => {
  const [expandedProblem, setExpandedProblem] = useState(null);
  const [expandedFaq, setExpandedFaq] = useState(0);
  const { id } = useParams();
  const navigate = useNavigate();

  const services = [
    { id: 1, title: "Advanced Analytics", description: "Our strategic solutions unlock opportunities and solve business problems.", image: officeMeeting },
    { id: 2, title: "Marketing Strategy", description: "We combine audience insights with our strategic expertise.", image: marketing },
    { id: 3, title: "System and Software", description: "We prototype interaction, animation and experiences to bring UI to life.", image: system },
    { id: 4, title: "Digital Strategy", description: "Design is at the heart of everything we do, with every solution tailored to the needs of each client.", image: Digital },
    { id: 5, title: "Web Development", description: "Creative and functional, we develop comprehensive Design Systems.", image: web },
    { id: 6, title: "Brand Identity", description: "Visuals and aesthetics are the best tools to communicate effectively.", image: brand },
    { id: 7, title: "UX/UI Design", description: "We elevate user experiences through meticulous research and creative design.", image: ux },
  ];

  const service = services.find((s) => s.id === Number(id));
  if (!service) return <div className="min-h-screen flex items-center justify-center bg-gray-50"><h1 className="text-3xl font-bold text-gray-700">Service not found</h1></div>;

  const features = [
    { title: "Quality & Reliable", description: "Our rigorous quality checks ensure consistency and excellence." },
    { title: "Licensed & Insured", description: "Our marketing and software solutions are certified and compliant." },
    { title: "Skilled Staff", description: "Our experienced professionals deliver innovation with precision." },
    { title: "Warranty & Maintenance", description: "We ensure your solution stays updated and efficient over time." },
  ];

  const problems = [
    { title: "Launching a New Product", items: ["Fast-paced turnaround times", "Data-driven audience insights", "Tailored strategies for growth", "Custom reporting and analytics"] },
    { title: "Incomplete eCommerce Sales", items: ["Optimized sales funnels", "Conversion-focused campaigns", "Customer retention strategies", "Quarterly performance tracking"] },
    { title: "Database Growth", items: ["Email automation setup", "User segmentation strategy", "Performance-based outreach", "Advanced analytics integration"] },
  ];

  const faqs = [
    { question: "How to soft launch your business?", answer: "A soft launch helps you test your idea with a small audience. We help craft strategies for scalable rollouts and feedback-driven adjustments." },
    { question: "What is the transfer application process?", answer: "We provide a step-by-step guide for transferring or scaling your digital assets smoothly." },
    { question: "Where should I incorporate my business?", answer: "We advise on jurisdictions, tax implications, and strategic benefits for different regions." },
    { question: "How can SEO optimization help my business?", answer: "SEO increases your visibility, attracts organic traffic, and boosts conversions through improved rankings." },
    { question: "Why do I need branding strategies for startups?", answer: "Branding builds trust, defines your identity, and establishes a strong presence in competitive markets." },
  ];

  return (
    <div className="bg-[#f8f8ff]">
      <Navigation />

      <div className="flex flex-col lg:flex-row min-h-screen">
        {/* Sidebar */}
        <aside className="lg:w-[240px] w-full p-4 lg:p-6 border-b lg:border-b-0 lg:border-r border-gray-100 flex flex-col gap-3">
          <nav className="flex flex-row lg:flex-col overflow-x-auto lg:overflow-x-visible gap-2 lg:gap-2">
            {services.map((s) => (
              <button
                key={s.id}
                onClick={() => navigate(`/services/${s.id}`)}
                className={`flex items-center justify-between px-4 py-3 rounded-xl text-sm font-medium transition-all whitespace-nowrap ${
                  s.id === Number(id)
                    ? "bg-[#6366f1] text-white shadow-lg shadow-indigo-200"
                    : "text-gray-700 hover:bg-gray-50"
                }`}
              >
                <span className="text-left">{s.title}</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            ))}
          </nav>

        <div className="hidden sm:block mt-6 bg-[#6366f1] rounded-2xl p-5 text-white">
  <p className="text-xs mb-3 opacity-90">Just starting out?</p>
  <h3 className="text-base font-bold mb-4 leading-tight">
    Download a company brochure
  </h3>
  <img
    src={brochurePreview}
    alt="Brochure Preview"
    className="w-full rounded-lg mb-4"
  />
  <button className="w-full bg-white text-[#6366f1] rounded-lg py-2.5 px-4 text-sm font-semibold flex items-center justify-center gap-2 hover:bg-gray-50 transition-colors">
    <Download className="w-4 h-4" />
    Get A Copy
  </button>
</div>

        </aside>

        {/* Main Content */}
        <main className="flex-1 p-4 sm:p-6 lg:p-12">
          <div className="max-w-5xl mx-auto">
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">{service.title}</h1>
            <p className="text-gray-700 text-sm sm:text-base leading-relaxed mb-6">{service.description}</p>
            <img src={service.image} alt={service.title} className="w-full h-auto sm:h-[280px] object-cover rounded-3xl mb-8" />

            {/* Features */}
            <section className="mb-12">
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4">Service features</h2>
              <p className="text-gray-600 text-sm sm:text-base leading-relaxed mb-6">
                Discover how our expertise in {service.title.toLowerCase()} can help your business grow through innovation and precision-driven results.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
                {features.map((feature, index) => (
                  <div key={index} className="flex gap-3 sm:gap-4 items-start">
                    <div className="flex-shrink-0 w-10 h-10 rounded-full bg-indigo-50 flex items-center justify-center">
                      <Check className="w-5 h-5 text-[#6366f1]" />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-gray-900 mb-1">{feature.title}</h3>
                      <p className="text-sm text-gray-600 leading-relaxed">{feature.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Problems */}
            <section className="mb-12">
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4">Problems we solve</h2>
              <p className="text-gray-600 text-sm sm:text-base leading-relaxed mb-6">
                From strategy to execution, we help you overcome challenges in <span className="text-[#6366f1] font-medium">{service.title.toLowerCase()}</span>.
              </p>
              <div className="space-y-4">
                {problems.map((problem, index) => (
                  <div key={index} className="border-b border-gray-200 pb-4">
                    <button
                      onClick={() => setExpandedProblem(expandedProblem === index ? null : index)}
                      className="w-full flex items-start justify-between text-left"
                    >
                      <div className="flex gap-2 items-center">
                        <span className="text-[#6366f1] font-bold text-lg">•</span>
                        <h3 className="text-lg font-bold text-gray-900">{problem.title}</h3>
                      </div>
                    </button>
                    {expandedProblem === index && (
                      <div className="mt-2 ml-6 grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {problem.items.map((item, i) => (
                          <p key={i} className="text-sm text-gray-600">{item}</p>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </section>

            {/* FAQs */}
            <section className="mb-12">
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4">Popular questions</h2>
              <p className="text-gray-600 text-sm sm:text-base leading-relaxed mb-6">
                Here are some of the most common questions we get about our <span className="text-[#6366f1] font-medium">{service.title.toLowerCase()}</span> process and results.
              </p>
              <div className="flex flex-col lg:flex-row gap-4 lg:gap-8">
                <div className="flex-shrink-0 lg:w-[280px]">
                  <img src={consultantPortrait} alt="Consultant" className="w-full h-auto lg:h-[500px] object-cover rounded-3xl" />
                </div>
                <div className="flex-1 space-y-3">
                  {faqs.map((faq, index) => (
                    <div key={index} className="bg-white rounded-2xl overflow-hidden">
                      <button
                        onClick={() => setExpandedFaq(expandedFaq === index ? null : index)}
                        className="w-full flex items-center justify-between p-4 sm:p-5 text-left hover:bg-gray-50 transition-colors"
                      >
                        <h3 className="text-sm sm:text-base font-bold text-gray-900 pr-2">{faq.question}</h3>
                        {expandedFaq === index ? <X className="w-5 h-5 text-gray-400 flex-shrink-0" /> : <Plus className="w-5 h-5 text-gray-400 flex-shrink-0" />}
                      </button>
                      {expandedFaq === index && (
                        <div className="px-4 sm:px-5 pb-4 sm:pb-5">
                          <p className="text-sm sm:text-base text-gray-600 leading-relaxed">{faq.answer}</p>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* Help Section */}
            <section className="mt-8 sm:mt-12 bg-gradient-to-br from-indigo-50 to-purple-50 rounded-3xl p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 sm:gap-8">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-[#6366f1] rounded-full flex items-center justify-center">
                  <span className="text-white text-xl sm:text-2xl">?</span>
                </div>
                <h3 className="text-lg sm:text-2xl font-bold text-gray-900">Do you need any help?</h3>
              </div>
              <div className="text-left sm:text-right">
                <p className="text-sm text-gray-600 mb-1">support@example.com</p>
                <p className="text-lg sm:text-2xl font-bold text-[#6366f1]">+ (406) 555-0120</p>
              </div>
              <button className="bg-[#6366f1] text-white px-6 sm:px-8 py-2.5 sm:py-3 rounded-xl font-semibold hover:bg-[#5558e3] transition-colors">
                Get An Appointment
              </button>
            </section>

          </div>
        </main>
      </div>

      <Footer />
    </div>
  );
};

export default ServicesDetail;

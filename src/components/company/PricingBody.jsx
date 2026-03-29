import { ArrowRight } from "lucide-react";
import { Check } from "lucide-react";
import { animateScrollSections } from "../../utils/animations";
import { useEffect } from "react";

const PricingBody = () => {
    useEffect(() => {
        const cleanup = animateScrollSections();
        return () => cleanup(); // cleanup when unmounting
      }, []);
    
  const pricingPlans = [
    {
      name: "Basic",
      description: "Perfect for small businesses or startups looking to establish their brand presence.",
      price: "$499",
      features: [
        "Fast project turn around time",
        "Substantial cost savings",
        "International quality standards",
        "Customized project",
        "Increase in business revenue"
      ]
    },
    {
      name: "Advanced",
      description: "Ideal for growing brands ready to expand their reach and enhance engagement.",
      price: "$699",
      features: [
        "A dedicated Project Management",
        "Strategic delivery locations",
        "Basic social media strategy",
        "Quarterly performance reports",
        "Press release drafting and distribution"
      ]
    },
    {
      name: "Premier",
      description: "A solution for established brands needing management and strategy.",
      price: "$999",
      features: [
        "Fast project turn around time",
        "Substantial cost savings",
        "International quality standards",
        "Customized project",
        "Increase in business revenue"
      ]
    }
  ];

    const features = [
    {
      title: "Protect your business",
      description: "We provide all types of business & financial consultations."
    },
    {
      title: "Optimize your systems",
      description: "Professional management structure will assist you with daily tasks."
    },
    {
      title: "Valuable ideas",
      description: "Finding the right approach is key to successful communication."
    },
    {
      title: "Super support",
      description: "Top-rated financial advisors & marketersread"
    },
    {
      title: "Creative design",
      description: "Keep you informed and prepared, we do the research & analysis."
    },
    {
      title: "Search optimization",
      description: "Detailed business analysis and the best solutions"
    }
  ];

  return (
    <div className="">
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
     className="min-h-screen  px-4 py-16 md:py-24">
      <div className="max-w-7xl mx-auto">
        {/* Header Section */}
          <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between mb-10 sm:mb-12 lg:mb-16">
            <div className="popin flex items-center border border-indigo-300 px-4 py-2 gap-2 rounded-lg mb-4 lg:mb-0">
              <div className="w-2 h-2 bg-[#5b7cff]"></div>
              <span className="text-gray-700 text-sm sm:text-base">
                Our packages
              </span>
            </div>
            <div className="slideup relative lg:right-[20rem]">
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-8xl font-medium tracking-tight text-black leading-tight">
                Choose your{" "}
                <br className="hidden sm:ml-2 sm:block" />
                 best plan
              </h1>
            </div>
          </div>

        {/* Pricing Cards */}
        <div className="slideup grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {pricingPlans.map((plan, index) => (
            <div
              key={index}
              className="bg-white/80 backdrop-blur-sm rounded-3xl p-8 shadow-lg hover:shadow-xl transition-shadow duration-300"
            >
              {/* Plan Header */}
              <div className="mb-6">
                <div className="w-2 h-2 bg-indigo-600 rounded-full mb-6"></div>
                <h2 className="text-3xl font-medium text-black mb-4">{plan.name}</h2>
                <p className="text-gray-600 text-sm leading-relaxed">
                  {plan.description}
                </p>
              </div>

              {/* Divider */}
              <div className="h-px bg-indigo-600 my-6"></div>

              {/* Pricing */}
              <div className="mb-6">
                <div className="flex items-baseline">
                  <span className="text-5xl md:text-6xl font-medium text-black">{plan.price}</span>
                  <span className="text-2xl text-black ml-1">/mo</span>
                </div>
              </div>

              {/* CTA Button */}
              <button className="w-full flex items-center justify-between bg-white hover:bg-gray-50 text-black font-medium py-4 px-6 rounded-2xl shadow-md transition-all duration-300 mb-8 group">
                <span className="text-lg">Get Started</span>
                <div className="bg-indigo-600 rounded-xl p-2 group-hover:bg-indigo-700 transition-colors">
                  <ArrowRight className="w-5 h-5 text-white" />
                </div>
              </button>

              {/* Features */}
              <div>
                <h3 className="text-xl font-medium text-black mb-4">What is included?</h3>
                <ul className="space-y-3">
                  {plan.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-start gap-3">
                      <div className="w-1.5 h-1.5 bg-indigo-600 rounded-full mt-2 flex-shrink-0"></div>
                      <span className="text-gray-700 text-sm leading-relaxed">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>

   <div className="min-h-screen border-t-1 m-12  py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-start gap-12 mb-20">
          <div className="popin flex items-center gap-3 px-4 py-2  border border-indigo-200 rounded-lg">
            <div className="w-2 h-2 bg-indigo-600 "></div>
            <span className="text-gray-700 font-medium">Pricing features</span>
          </div>
        </div>

        <div className="slideup text-center mb-24">
          <h1 className="text-6xl md:text-7xl lg:text-8xl font-medium  text-gray-900 leading-tight">
            Simple pricing
            <br />
            unbeatable value
          </h1>
        </div>

        <div className="slideup  grid grid-cols-1 md:grid-cols-2 gap-x-32 gap-y-16 max-w-5xl mx-auto">
          {features.map((feature, index) => (
            <div key={index} className="border-t-1 pt-10 border-gray-200 flex items-start gap-6">
              <div className="flex-shrink-0 w-16 h-16 bg-indigo-100 rounded-2xl flex items-center justify-center">
                <Check className="w-7 h-7 text-indigo-600 stroke-[2.5]" />
              </div>
              <div className="flex-1 pt-1">
                <h3 className="text-2xl font-medium text-gray-900 mb-3">
                  {feature.title}
                </h3>
                <p className="text-gray-500 text-base leading-relaxed">
                  {feature.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
    </div>
  );
};

export default PricingBody;

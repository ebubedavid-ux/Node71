import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";

import Company from "./pages/company/Company";
import OurTeam from "./pages/company/OurTeam";
import CoreValues from "./pages/company/CoreValues";
import PricingPlans from "./pages/company/PricingPlans";
import Career from "./pages/company/Career";
import Testimonials from "./pages/company/Testimonials";
import Faqs from "./pages/company/Faqs";

import News from "./pages/news/News";
import NewsDetail from "./pages/news/NewsDetail";

import Services from "./pages/services/Services";
import ServicesDetail from "./pages/services/ServicesDetail"

import CaseStudy from "./pages/case/CaseStudy";
import CaseStudyDetails from "./pages/case/CaseStudyDetails";

import "./index.css";

const App = () => (
  <BrowserRouter>
    <Routes>
      <Route path="/" element={<Index />} />

      <Route path="/company/about" element={<Company />} />
      <Route path="/company/ourteam" element={<OurTeam />} />
      <Route path="/company/corevalues" element={<CoreValues />} />
      <Route path="/company/pricing" element={<PricingPlans />} />
      <Route path="/company/career" element={<Career />} />
      <Route path="/company/testimonials" element={<Testimonials/>} />
      <Route path="/company/faqs" element={<Faqs />} />

      <Route path="/services" element={<Services />} />
      <Route path="/services/:id" element={<ServicesDetail />} />

      <Route path="/casestudy" element={<CaseStudy />} />
      <Route path="/casestudy/:id" element={<CaseStudyDetails />} />

      <Route path="/news" element={<News/>} />
      <Route path="/news/:id" element={<NewsDetail/>} />
      
    </Routes>
  </BrowserRouter>
);

export default App;

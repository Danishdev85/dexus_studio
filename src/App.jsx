import { useEffect } from "react";
import { Routes, Route, Link, useLocation } from "react-router-dom";
import { FaWhatsapp } from "react-icons/fa";

import Navbar from "./Components/Home/navbar";
import Hero from "./Components/Home/hero";
import Stats from "./Components/Home/stats";
import Services from "./Components/Home/services";
import TechStrip from "./Components/Home/techstrip";
import Industries from "./Components/Home/industries";
import Approach from "./Components/Home/approach";
import AIInnovation from "./Components/Home/AIinnovation";
import Reviews from "./Components/Home/reviews";
import CTA from "./Components/Home/CTA";
import Footer from "./Components/Home/footer";


import About from "./Pages/About";
import ServicesPage from "./Pages/services";
import PrivacyPolicy from "./Pages/privacypolicy";
import TermsOfService from "./Pages/termsofservice";
import Contact from "./Pages/contact";
import IndustriesPage from "./Pages/industries";
import { usePageMeta } from "./seo";

/* Scrolls to the top whenever the route changes, so a new page never
   opens at the previous page's scroll position. */
function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function NotFound() {
  return (
    <>
      <Navbar />
      <main className="flex min-h-screen flex-col items-center justify-center bg-[#FAF9FE] px-6 pt-20 text-center">
        <p className="text-sm font-semibold uppercase tracking-[0.35em] text-[#7F77DD]">
          404
        </p>
        <h1 className="mt-6 text-4xl font-bold text-[#3C3489] sm:text-5xl">
          Page not found
        </h1>
        <p className="mt-6 max-w-xl text-lg leading-8 text-gray-600">
          The page you are looking for does not exist or has moved. Let&apos;s
          get you back to where the work happens.
        </p>
        <Link
          to="/"
          className="mt-10 rounded-2xl bg-gradient-to-r from-[#7F77DD] to-[#D4537E] px-8 py-4 font-semibold text-white shadow-xl transition hover:scale-105"
        >
          Back to Home
        </Link>
      </main>
      <Footer />
    </>
  );
}

function Home() {
  usePageMeta("Dexus Studios — Websites, AI Agents & Custom Software", "Dexus Studios builds websites, AI agents, online stores and custom software for small businesses. Complete online solutions — designed, built and managed for you.");
  return (
    <>
      <Navbar />
      <Hero />
      <Stats />
      <Services />
      <TechStrip />
      <Industries />
      <Approach />
      <AIInnovation />
      <Reviews />
      <CTA />
      <Footer />
    </>
  );
}

export default function App() {
  return (
    <>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/industries" element={<IndustriesPage />} />
        <Route path="/services" element={<ServicesPage />} />
        <Route path="/privacy-policy" element={<PrivacyPolicy />} />
        <Route path="/terms-of-service" element={<TermsOfService />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
      <a
        href="https://wa.me/923359200510?text=Hi%20Dexus%20Studios%2C%20I%20want%20to%20discuss%20a%20project."
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Dexus Studios on WhatsApp"
        className="fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-[#7F77DD] to-[#D4537E] text-white shadow-2xl transition hover:scale-110"
      >
        <FaWhatsapp size={28} />
      </a>
    </>
  );
}

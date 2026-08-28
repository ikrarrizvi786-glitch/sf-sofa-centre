import React from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Services } from './components/Services';
import { BeforeAfter } from './components/BeforeAfter';
import { WhyChooseUs } from './components/WhyChooseUs';
import { Reviews } from './components/Reviews';
import { ServiceArea } from './components/ServiceArea';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { StickyContact } from './components/StickyContact';

export default function App() {
  return (
    <div className="min-h-screen bg-[#FAF8F5] text-[#1E1E1E] flex flex-col selection:bg-[#C5A059]/20 selection:text-[#1A1A1A] pb-16 sm:pb-0">
      {/* Sticky Navigation Header */}
      <Navbar />

      {/* Main Content Area */}
      <main id="main-content" className="flex-grow">
        {/* 1. Hero Section */}
        <Hero />

        {/* 2. About & Brand Philosophy Section */}
        <About />

        {/* 3. Exactly 4 Services */}
        <Services />

        {/* 4. Exactly 3 Before & After Transformations */}
        <BeforeAfter />

        {/* 5. Why Choose Us Trust Section */}
        <WhyChooseUs />

        {/* 6. Customer Reviews (Exactly 3) */}
        <Reviews />

        {/* 7. Service Area (Delhi & Noida) */}
        <ServiceArea />

        {/* 8. Contact Hub & Quick Inquiry */}
        <Contact />
      </main>

      {/* Luxury Footer */}
      <Footer />

      {/* Mobile Sticky Bar & Desktop Floating Actions */}
      <StickyContact />
    </div>
  );
}

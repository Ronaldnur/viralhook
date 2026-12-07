import React from 'react';
import Navbar from '../components/common/navbar';
import HeroSection from '../components/landing/hero-section';
import MockupPreview from '../components/landing/mockup-preview';
import HowItWorks from '../components/landing/how-it-works';
import Footer from '../components/common/footer';

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 selection:bg-violet-500 selection:text-white font-sans overflow-x-hidden">
      <Navbar />
      <main>
        <HeroSection />
        <MockupPreview />
        <HowItWorks />
      </main>
      <Footer />
    </div>
  );
}

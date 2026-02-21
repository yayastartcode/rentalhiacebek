import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Features from './components/Features';
import Warning from './components/Warning';
import Fleet from './components/Fleet';
import Routes from './components/Routes';
import CallToAction from './components/CallToAction';
import About from './components/About';
import WhyUs from './components/WhyUs';
import FAQ from './components/FAQ';
import Footer from './components/Footer';
import FloatingWhatsApp from './components/FloatingWhatsApp';

function App() {
  return (
    <div className="font-sans text-gray-800">
      <Header />
      <Hero />
      <Features />
      <Fleet />
      <Routes />
      <CallToAction />
      <About />
      <WhyUs />
      <FAQ />
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}

export default App;

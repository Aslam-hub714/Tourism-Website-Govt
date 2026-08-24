import React from 'react';
import Header from './components/Header';
import NoticeBar from './components/NoticeBar';
import Hero from './components/Hero';
import About from './components/About';
import Destinations from './components/Destinations';
import Activities from './components/Activities';
import TripPlanner from './components/TripPlanner';
import Stats from './components/Stats';
import News from './components/News';
import Gallery from './components/Gallery';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-white font-sans text-gray-900 selection:bg-crimson-600 selection:text-white">
      <Header />
      <Hero />
      <NoticeBar />
      <About />
      <Destinations />
      <Activities />
      <TripPlanner />
      <Stats />
      <News />
      <Gallery />
      <Contact />
      <Footer />
    </div>
  );
}

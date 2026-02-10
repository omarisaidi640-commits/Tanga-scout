
import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Activities from './components/Activities';
import Gallery from './components/Gallery';
import RegistrationForm from './components/RegistrationForm';
import ScoutBot from './components/ScoutBot';
import Footer from './components/Footer';

const App: React.FC = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-grow">
        <Hero />
        <About />
        <Activities />
        <Gallery />
        <RegistrationForm />
      </main>
      <ScoutBot />
      <Footer />
    </div>
  );
};

export default App;

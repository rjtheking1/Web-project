import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Services from './components/Services';
import Presence from './components/Presence';
import Pricing from './components/Pricing';
import Team from './components/Team';
import CaseStudies from './components/CaseStudies';
import Resources from './components/Resources';
import RequestDemo from './components/RequestDemo';
import Footer from './components/Footer';
import { ThemeProvider } from './contexts/ThemeContext';

const App: React.FC = () => {
  return (
    <ThemeProvider>
      <div className="min-h-screen bg-background dark:bg-background-dark text-text-primary dark:text-text-primary-dark font-sans px-4 sm:px-6 lg:px-8">
        <Header />
        <main>
          <Hero />
          <Services />
          <Presence />
          <Pricing />
          <Team />
          <CaseStudies />
          <Resources />
          <RequestDemo />
        </main>
        <Footer />
      </div>
    </ThemeProvider>
  );
};

export default App;
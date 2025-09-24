import React from 'react';
import Header from './components/Header';
import BookingBar from './components/BookingBar';
import Hero from './components/Hero';
import RoomsAndSuites from './components/RoomsAndSuites';
import Amenities from './components/Amenities';
import HotelInformation from './components/HotelInformation';
import FeatureSlider from './components/FeatureSlider';
import FeatureBlock from './components/FeatureBlock';
import Location from './components/Location';
import Awards from './components/Awards';
import PropertyDetails from './components/PropertyDetails';
import AppPromo from './components/AppPromo';
import Footer from './components/Footer';
import { featureSlides, featureBlocks } from './constants';

const App: React.FC = () => {
  return (
    <div className="bg-brand-offwhite font-sans text-brand-charcoal">
      <Header />
      <main>
        <Hero />
        <BookingBar />
        <div className="text-center py-16 px-4">
            <p className="text-sm tracking-widest text-gray-500 mb-4">WELCOME TO THE WESTIN DENARAU ISLAND RESORT & SPA, FIJI</p>
            <h1 className="font-serif text-5xl md:text-6xl text-brand-charcoal leading-tight mb-6">Immerse yourself in serenity at our<br />resort in Nadi, Fiji</h1>
            <p className="max-w-3xl mx-auto text-gray-600">
                Lounge under the warm tropical sun amidst 30 acres of exclusive oceanfront space at The Westin Denarau Island Resort & Spa, Fiji. Our stunning, island-style hotel on Denarau offers an ideal ambiance for... <a href="#" className="underline font-semibold">See More</a>
            </p>
        </div>
        <RoomsAndSuites />
        <div className="py-16 bg-white">
          <Amenities />
          <HotelInformation />
        </div>
        <FeatureSlider slides={featureSlides} />
        
        {featureBlocks.map((block, index) => (
          <FeatureBlock key={index} {...block} />
        ))}

        <Location />
        <Awards />
        <PropertyDetails />
      </main>
      <AppPromo />
      <Footer />
    </div>
  );
};

export default App;
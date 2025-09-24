import React, { useState, useEffect } from 'react';

const images = [
  'https://picsum.photos/seed/hero1/1920/600',
  'https://picsum.photos/seed/hero2/1920/600',
  'https://picsum.photos/seed/hero3/1920/600',
];

const Hero: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextSlide = () => {
    const isLastSlide = currentIndex === images.length - 1;
    const newIndex = isLastSlide ? 0 : currentIndex + 1;
    setCurrentIndex(newIndex);
  };

  useEffect(() => {
    const timer = setTimeout(nextSlide, 5000);
    return () => clearTimeout(timer);
  }, [currentIndex]);

  const prevSlide = () => {
    const isFirstSlide = currentIndex === 0;
    const newIndex = isFirstSlide ? images.length - 1 : currentIndex - 1;
    setCurrentIndex(newIndex);
  };
  
  const progress = ((currentIndex + 1) / images.length) * 100;

  return (
    <div className="relative w-full h-[500px] overflow-hidden">
        {images.map((image, index) => (
             <div
                key={image}
                className="absolute top-0 left-0 w-full h-full bg-cover bg-center transition-opacity duration-1000"
                style={{ backgroundImage: `url(${image})`, opacity: index === currentIndex ? 1 : 0 }}
            ></div>
        ))}
      
      <div className="absolute inset-0 bg-black bg-opacity-20"></div>

      <div className="absolute bottom-0 left-0 right-0 p-8 text-white">
          <div className="max-w-screen-xl mx-auto flex items-center space-x-4">
            <button onClick={prevSlide} className="font-semibold text-lg">
                Previous
            </button>
            <div className="w-full h-0.5 bg-white bg-opacity-30">
                <div className="h-full bg-white transition-all duration-300" style={{ width: `${progress}%` }}></div>
            </div>
            <button onClick={nextSlide} className="font-semibold text-lg">
                Next
            </button>
          </div>
      </div>
    </div>
  );
};

export default Hero;

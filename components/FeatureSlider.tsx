import React, { useState } from 'react';
import { FeatureSlide } from '../types';
import Button from './Button';

interface FeatureSliderProps {
    slides: FeatureSlide[];
}

const FeatureSlider: React.FC<FeatureSliderProps> = ({ slides }) => {
    // Using simple state for the slider as it has minimal logic.
    const [currentIndex, setCurrentIndex] = useState(0);

    const next = () => {
        setCurrentIndex(prev => (prev + 1) % slides.length);
    };

    const prev = () => {
        setCurrentIndex(prev => (prev - 1 + slides.length) % slides.length);
    };

    const currentSlide = slides[currentIndex];

    return (
        <section className="bg-brand-charcoal text-white">
            <div className="max-w-screen-2xl mx-auto grid grid-cols-1 lg:grid-cols-2">
                <div className="p-12 md:p-24 flex flex-col justify-center">
                    <h2 className="font-serif text-5xl mb-4">{currentSlide.title}</h2>
                    <p className="text-gray-300 mb-8 max-w-md">{currentSlide.description}</p>
                    <Button variant="secondary" className="self-start">
                        Explore
                    </Button>
                    
                    <div className="flex items-center mt-auto pt-12">
                        <button onClick={prev} className="font-semibold">Prev</button>
                        <div className="flex-grow text-center">
                            <span>{String(currentIndex + 1).padStart(2, '0')}</span>
                            <span className="mx-2">/</span>
                            <span>{String(slides.length).padStart(2, '0')}</span>
                        </div>
                        <button onClick={next} className="font-semibold">Next</button>
                    </div>
                </div>
                <div className="min-h-[400px] lg:min-h-0">
                    <img src={currentSlide.imageUrl} alt={currentSlide.title} className="w-full h-full object-cover"/>
                </div>
            </div>
        </section>
    );
};

export default FeatureSlider;
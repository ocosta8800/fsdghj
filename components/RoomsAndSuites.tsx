import React from 'react';
import { rooms } from '../constants';
import { Room } from '../types';
import { useCarousel } from './useCarousel';
import Button from './Button';

const RoomCard: React.FC<{ room: Room }> = ({ room }) => (
    <div className="flex-shrink-0 w-full sm:w-1/2 lg:w-1/3 p-3">
        <div className="bg-white rounded-lg overflow-hidden shadow-md group transition-shadow duration-300 hover:shadow-xl h-full flex flex-col">
            <img src={room.imageUrl} alt={room.title} className="w-full h-64 object-cover" />
            <div className="p-6 flex justify-between items-center mt-auto">
                <h3 className="font-serif text-2xl text-brand-charcoal">{room.title}</h3>
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6 text-brand-sage group-hover:text-brand-sage-dark transition-colors">
                    <path strokeLinecap="round" strokeLinejoin="round" d="m8.25 4.5 7.5 7.5-7.5 7.5" />
                </svg>
            </div>
        </div>
    </div>
);

const RoomsAndSuites: React.FC = () => {
    const totalSlides = rooms.length;
    const { currentIndex, slidesInView, next, prev, isAtStart, isAtEnd } = useCarousel(totalSlides);
    
    const progress = totalSlides > 0 ? ((currentIndex + slidesInView) / totalSlides) * 100 : 0;
    const cardWidthPercentage = 100 / slidesInView;

    return (
        <section className="py-16 bg-brand-offwhite">
            <div className="max-w-screen-xl mx-auto px-4">
                <h2 className="font-serif text-5xl mb-4">Rooms & Suites</h2>
                
                <div className="flex justify-between items-center mb-8">
                    <div className="flex items-center w-full max-w-sm">
                        <span>{String(Math.min(currentIndex + slidesInView, totalSlides)).padStart(2, '0')}</span>
                        <div className="w-full h-1 bg-gray-200 mx-4 rounded-full">
                            <div className="h-1 bg-brand-sage rounded-full" style={{ width: `${progress}%` }}></div>
                        </div>
                        <span>{String(totalSlides).padStart(2, '0')}</span>
                    </div>
                    <div className="flex space-x-4">
                        <Button variant="text" onClick={prev} disabled={isAtStart}>Prev</Button>
                        <Button variant="text" onClick={next} disabled={isAtEnd}>Next</Button>
                    </div>
                </div>

                <div className="overflow-hidden">
                    <div className="flex transition-transform duration-500 ease-in-out" style={{ transform: `translateX(-${currentIndex * cardWidthPercentage}%)` }}>
                        {rooms.map((room, index) => (
                            <RoomCard key={index} room={room} />
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default RoomsAndSuites;
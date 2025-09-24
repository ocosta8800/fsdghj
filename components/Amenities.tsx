import React from 'react';
import { LeafIcon, RestaurantIcon, FitnessIcon, SpaIcon, GolfIcon, PoolIcon } from './Icons';

const amenities = [
    { name: 'Sustainability', icon: <LeafIcon className="w-6 h-6 text-brand-sage"/> },
    { name: 'Restaurant', icon: <RestaurantIcon className="w-6 h-6 text-brand-sage"/> },
    { name: 'Fitness Center', icon: <FitnessIcon className="w-6 h-6 text-brand-sage"/> },
    { name: 'Spa', icon: <SpaIcon className="w-6 h-6 text-brand-sage"/> },
    { name: 'On-Site Golf', icon: <GolfIcon className="w-6 h-6 text-brand-sage"/> },
    { name: 'Outdoor Pool', icon: <PoolIcon className="w-6 h-6 text-brand-sage"/> },
];

const Amenities: React.FC = () => {
    return (
        <div className="max-w-screen-xl mx-auto px-4 pb-12">
            <h3 className="font-serif text-3xl mb-8">FEATURED AMENITIES ON-SITE</h3>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-8">
                {amenities.map(amenity => (
                    <div key={amenity.name} className="flex items-center space-x-4">
                        {amenity.icon}
                        <span className="text-lg">{amenity.name}</span>
                    </div>
                ))}
            </div>
            <a href="#" className="inline-block mt-8 text-brand-charcoal font-semibold underline">See More</a>
        </div>
    );
};

export default Amenities;
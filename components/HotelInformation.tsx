import React from 'react';
import { ClockIcon, PetIcon, ParkingIcon, AccessibilityIcon } from './Icons';

const HotelInformation: React.FC = () => {
    return (
        <div className="max-w-screen-xl mx-auto px-4 pt-12 border-t border-gray-200">
            <h3 className="font-serif text-3xl mb-8">HOTEL INFORMATION</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="flex space-x-4">
                    <ClockIcon className="w-6 h-6 text-brand-sage flex-shrink-0 mt-1"/>
                    <div>
                        <p><strong>Check-in:</strong> 3:00 pm</p>
                        <p><strong>Check-out:</strong> 11:00 am</p>
                    </div>
                </div>
                <div className="flex space-x-4">
                    <PetIcon className="w-6 h-6 text-brand-sage flex-shrink-0 mt-1"/>
                    <div>
                        <p><strong>Pet Policy</strong></p>
                        <p>Pets Not Allowed</p>
                    </div>
                </div>
                <div className="flex space-x-4">
                    <ParkingIcon className="w-6 h-6 text-brand-sage flex-shrink-0 mt-1"/>
                     <div>
                        <p><strong>Parking</strong></p>
                        <p>Complimentary On-Site Parking</p>
                        <p className="text-sm text-gray-500">Denarau Golf & Raquet Club .5 KM</p>
                    </div>
                </div>
            </div>
             <a href="#" className="inline-flex items-center mt-8 text-brand-charcoal font-semibold underline space-x-2">
                <AccessibilityIcon className="w-5 h-5"/>
                <span>See Accessibility Features</span>
            </a>
        </div>
    );
};

export default HotelInformation;
import React from 'react';
import { ArrowRightIcon } from './Icons';

const AppPromo: React.FC = () => {
    return (
        <a href="#" className="bg-black text-white py-4 px-4 sm:px-6 lg:px-8 block hover:bg-gray-800 transition-colors">
            <div className="max-w-screen-xl mx-auto flex justify-center items-center space-x-4">
                <div className="border-2 border-white rounded-lg px-2 py-1 text-center font-bold">
                    <span>BON</span>
                    <span className="block -mt-1">VOY</span>
                </div>
                <p>Unlock your stay with the Marriott Bonvoy™ App</p>
                <ArrowRightIcon className="w-6 h-6"/>
            </div>
        </a>
    );
};

export default AppPromo;
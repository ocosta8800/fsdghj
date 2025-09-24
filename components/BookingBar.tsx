import React from 'react';
import { CalendarIcon, ChevronDownIcon, ArrowRightIcon } from './Icons';
import Button from './Button';

const BookingBar: React.FC = () => {
  return (
    <div className="bg-white shadow-lg py-4 px-6 relative z-10 -mt-24 mx-4 lg:mx-auto max-w-screen-xl">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 items-center">
        <div className="col-span-1 md:col-span-1">
            <div className="flex items-center space-x-2 text-sm text-gray-500 mb-1">
                <CalendarIcon className="w-4 h-4" />
                <span>DATES (1 NIGHT)</span>
            </div>
            <div className="flex items-center space-x-2 font-semibold text-lg">
                <span>Thu, Sep 01</span>
                <ArrowRightIcon className="w-5 h-5 text-gray-400" />
                <span>Fri, Sep 02</span>
            </div>
        </div>
        
        <div className="col-span-1 md:col-span-1 border-t md:border-t-0 md:border-l border-gray-200 pt-4 md:pt-0 md:pl-4">
             <div className="text-sm text-gray-500 mb-1">ROOMS & GUESTS</div>
             <div className="flex items-center justify-between font-semibold text-lg">
                <span>1 Room, 1 Adult</span>
                <ChevronDownIcon className="w-5 h-5" />
             </div>
        </div>
        
        <div className="col-span-1 md:col-span-1 border-t md:border-t-0 md:border-l border-gray-200 pt-4 md:pt-0 md:pl-4">
            <div className="text-sm text-gray-500 mb-1">SPECIAL RATES</div>
            <div className="flex items-center justify-between font-semibold text-lg">
                <span>Lowest Regular Rate</span>
                <ChevronDownIcon className="w-5 h-5" />
            </div>
        </div>

        <div className="col-span-1 md:col-span-1">
            <Button className="w-full text-lg">
                View Rates
            </Button>
        </div>
      </div>
    </div>
  );
};

export default BookingBar;
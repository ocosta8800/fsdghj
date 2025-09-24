import React from 'react';
import { PlaneIcon, CarIcon } from './Icons';
import { Accordion, AccordionItem } from './Accordion';

const Location: React.FC = () => {
    return (
        <section className="bg-brand-charcoal text-white">
            <div className="max-w-screen-2xl mx-auto grid grid-cols-1 lg:grid-cols-2">
                <div className="p-12 md:p-20">
                    <p className="text-sm tracking-widest text-gray-400 mb-2">OUR LOCATION</p>
                    <h2 className="font-serif text-5xl mb-6">GETTING HERE</h2>
                    <p className="text-gray-300 mb-4">The Westin Denarau Island Resort & Spa, Fiji</p>
                    <p className="text-gray-300 mb-4">Denarau Island North, P.O. Box 9081, Nadi, Fiji</p>
                    <p className="text-gray-300 mb-12">Tel: +679 675-0000</p>

                    <Accordion>
                        <AccordionItem 
                            id="airport" 
                            title="Nadi International Airport" 
                            icon={<PlaneIcon className="w-6 h-6"/>}
                            className="border-gray-700"
                            titleClassName="font-sans !text-white"
                        >
                            <p className="!text-gray-400">Details about airport transportation, distance, and travel time will be shown here.</p>
                        </AccordionItem>
                        <AccordionItem 
                            id="transport" 
                            title="Other Transportation" 
                            icon={<CarIcon className="w-6 h-6"/>}
                            className="border-gray-700"
                            titleClassName="font-sans !text-white"
                        >
                            <p className="!text-gray-400">Information on car rentals, taxi services, and local transportation options.</p>
                        </AccordionItem>
                    </Accordion>
                </div>
                 <div className="min-h-[400px] lg:min-h-0 bg-gray-700">
                    {/* Placeholder for map. In a real app, this would be an embedded map. */}
                    <img src="https://picsum.photos/seed/map/1000/800" alt="Map to hotel" className="w-full h-full object-cover opacity-70"/>
                </div>
            </div>
        </section>
    );
};

export default Location;
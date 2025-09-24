import React from 'react';
import { propertyDetailsItems } from '../constants';
import { Accordion, AccordionItem } from './Accordion';

const PropertyDetails: React.FC = () => {
    return (
        <div className="max-w-screen-md mx-auto px-4 py-16">
            <h2 className="font-serif text-3xl mb-6">Property Details</h2>
            <Accordion>
                {propertyDetailsItems.map((item, index) => (
                    <AccordionItem
                        key={index}
                        id={`detail-${index}`}
                        title={item.title}
                    >
                        <p>{item.content}</p>
                    </AccordionItem>
                ))}
            </Accordion>
        </div>
    );
};

export default PropertyDetails;
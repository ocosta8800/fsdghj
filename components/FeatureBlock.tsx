import React from 'react';
import { FeatureBlockData } from '../types';
import Button from './Button';

const FeatureBlock: React.FC<FeatureBlockData> = ({ subtitle, title, imageUrl, reversed }) => {
    const textContent = (
        <div className="flex flex-col justify-center items-center text-center p-8 md:p-16">
            <p className="text-sm tracking-widest text-gray-500 mb-2">{subtitle}</p>
            <h2 className="font-serif text-4xl md:text-5xl text-brand-charcoal mb-6">{title}</h2>
            <Button>
                Learn More
            </Button>
        </div>
    );

    const imageContent = (
        <div className="w-full h-80 md:h-auto">
            <img src={imageUrl} alt={title} className="w-full h-full object-cover" />
        </div>
    );
    
    return (
        <section className={`bg-white grid grid-cols-1 md:grid-cols-2 items-center`}>
            {reversed ? (
                <>
                    {imageContent}
                    {textContent}
                </>
            ) : (
                <>
                    {textContent}
                    {imageContent}
                </>
            )}
        </section>
    );
};

export default FeatureBlock;
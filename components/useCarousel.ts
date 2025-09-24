import { useState, useEffect, useCallback } from 'react';

/**
 * Calculates the number of slides to show based on the window width.
 * This is a common pattern for creating responsive components in JavaScript.
 * @returns {number} The number of slides to display.
 */
const getSlidesInView = (): number => {
    // On the server (SSR), window is not defined, so we return a default.
    if (typeof window === 'undefined') return 3;
    if (window.innerWidth >= 1024) return 3;
    if (window.innerWidth >= 640) return 2;
    return 1;
};

/**
 * A custom React hook to manage the state and logic of a carousel.
 *
 * @param {number} itemCount - The total number of items in the carousel.
 * @param {'responsive' | number} [slidesInViewConfig='responsive'] - Config for slides in view.
 * @returns An object with carousel state and control functions.
 */
export const useCarousel = (itemCount: number, slidesInViewConfig: 'responsive' | number = 'responsive') => {
    const [currentIndex, setCurrentIndex] = useState(0);
    
    const resolveSlidesInView = useCallback(() => {
        return slidesInViewConfig === 'responsive' ? getSlidesInView() : slidesInViewConfig;
    }, [slidesInViewConfig]);
    
    const [slidesInView, setSlidesInView] = useState(resolveSlidesInView());

    // Effect to handle window resizing for responsive carousels.
    useEffect(() => {
        if (slidesInViewConfig !== 'responsive') return;
        
        const handleResize = () => {
            const newSlidesInView = getSlidesInView();
            // Adjust current index if it becomes invalid after resizing,
            // preventing the view from showing empty space.
            const newMaxIndex = Math.max(0, itemCount - newSlidesInView);
            if (currentIndex > newMaxIndex) {
                setCurrentIndex(newMaxIndex);
            }
            setSlidesInView(newSlidesInView);
        };

        window.addEventListener('resize', handleResize);
        // Initial call to set the correct number of slides on mount.
        handleResize();

        // Cleanup function to remove the event listener.
        return () => window.removeEventListener('resize', handleResize);
    }, [itemCount, slidesInViewConfig, currentIndex]);

    const maxIndex = Math.max(0, itemCount - slidesInView);
    const isAtStart = currentIndex === 0;
    const isAtEnd = currentIndex >= maxIndex;

    const next = useCallback(() => {
        setCurrentIndex(prev => Math.min(prev + 1, maxIndex));
    }, [maxIndex]);

    const prev = useCallback(() => {
        setCurrentIndex(prev => Math.max(prev - 1, 0));
    }, []);

    const goTo = useCallback((index: number) => {
        const newIndex = Math.max(0, Math.min(index, maxIndex));
        setCurrentIndex(newIndex);
    }, [maxIndex]);

    return {
        currentIndex,
        slidesInView,
        next,
        prev,
        goTo,
        isAtStart,
        isAtEnd,
    };
};

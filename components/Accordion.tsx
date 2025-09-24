import React, { createContext, useContext, useState, useCallback, ReactNode } from 'react';
import { ChevronDownIcon } from './Icons';

interface AccordionContextType {
    openItem: string | null;
    toggleItem: (id: string) => void;
}

const AccordionContext = createContext<AccordionContextType | null>(null);

/**
 * Custom hook to access the accordion's state and methods.
 * Must be used within an <Accordion> component.
 */
const useAccordion = () => {
    const context = useContext(AccordionContext);
    if (!context) {
        throw new Error('Accordion components must be used within an Accordion provider');
    }
    return context;
};

/**
 * Accordion container that provides state management for its children.
 */
export const Accordion: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [openItem, setOpenItem] = useState<string | null>(null);

    const toggleItem = useCallback((id: string) => {
        setOpenItem(currentOpenItem => (currentOpenItem === id ? null : id));
    }, []);

    return (
        <AccordionContext.Provider value={{ openItem, toggleItem }}>
            {children}
        </AccordionContext.Provider>
    );
};

interface AccordionItemProps {
    id: string;
    title: string;
    icon?: ReactNode;
    children: ReactNode;
    className?: string;
    titleClassName?: string;
}

/**
 * An individual item within the Accordion, containing a trigger and content panel.
 */
export const AccordionItem: React.FC<AccordionItemProps> = ({ id, title, icon, children, className, titleClassName }) => {
    const { openItem, toggleItem } = useAccordion();
    const isOpen = openItem === id;

    // The content panel is conditionally rendered for performance and to ensure
    // animations can be applied on mount/unmount if CSS transitions are used.
    return (
        <div className={`border-b border-gray-300 ${className || ''}`}>
            <button
                id={`accordion-button-${id}`}
                aria-controls={`accordion-panel-${id}`}
                aria-expanded={isOpen}
                onClick={() => toggleItem(id)}
                className="w-full flex justify-between items-center py-6 text-left"
            >
                <div className="flex items-center space-x-4">
                    {icon}
                    <span className={`text-xl font-serif ${titleClassName || ''}`}>{title}</span>
                </div>
                <ChevronDownIcon className={`w-6 h-6 text-brand-sage transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} />
            </button>
            {isOpen && (
                <div
                    id={`accordion-panel-${id}`}
                    role="region"
                    aria-labelledby={`accordion-button-${id}`}
                    className="pb-6 pr-10 text-gray-600"
                >
                    {children}
                </div>
            )}
        </div>
    );
};

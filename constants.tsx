import { Room, FeatureSlide, FeatureBlockData, AccordionItem } from './types';

export const rooms: Room[] = [
    { title: 'Ocean View', imageUrl: 'https://picsum.photos/seed/room1/800/600' },
    { title: 'Ocean Breeze', imageUrl: 'https://picsum.photos/seed/room2/800/600' },
    { title: 'Ocean Front', imageUrl: 'https://picsum.photos/seed/room3/800/600' },
    { title: 'Garden View', imageUrl: 'https://picsum.photos/seed/room4/800/600' },
    { title: 'Lagoon Access', imageUrl: 'https://picsum.photos/seed/room5/800/600' },
    { title: 'Royal Suite', imageUrl: 'https://picsum.photos/seed/room6/800/600' },
    { title: 'Presidential Suite', imageUrl: 'https://picsum.photos/seed/room7/800/600' },
    { title: 'Family Room', imageUrl: 'https://picsum.photos/seed/room8/800/600' },
    { title: 'Deluxe King', imageUrl: 'https://picsum.photos/seed/room9/800/600' },
];

export const featureSlides: FeatureSlide[] = [
    {
        title: 'Kitchen Grill',
        description: 'Admire our chefs\' modern grilling techniques and theatrical flair as you sip cocktails by the beach at Kitchen Grill. Savour succulent steaks, local seafood, tender chicken or tempting shared plates amidst the splendour of Denarau Island.',
        imageUrl: 'https://picsum.photos/seed/grill/1200/800',
    },
    {
        title: 'Sunset Bar',
        description: 'Enjoy handcrafted cocktails and breathtaking sunsets over the Pacific Ocean. Our Sunset Bar offers a relaxed atmosphere perfect for unwinding after a day of island adventures. Light snacks and a premium beverage menu are available.',
        imageUrl: 'https://picsum.photos/seed/sunsetbar/1200/800',
    }
];

export const featureBlocks: FeatureBlockData[] = [
    {
        subtitle: 'AT THIS HOTEL',
        title: 'Heavenly Spa by Westin™',
        imageUrl: 'https://picsum.photos/seed/spa/1000/700',
        reversed: false,
    },
    {
        subtitle: 'AT THIS HOTEL',
        title: 'DENARAU GOLF & RACQUET CLUB',
        imageUrl: 'https://picsum.photos/seed/golf/1600/900',
        reversed: true,
    },
    {
        subtitle: 'AT THIS HOTEL',
        title: 'WestinWORKOUT® Fitness Studio',
        imageUrl: 'https://picsum.photos/seed/fitness/1000/700',
        reversed: false,
    },
];

export const propertyDetailsItems: AccordionItem[] = [
    { title: 'General Information', content: 'Detailed general information about the resort policies, services, and facilities will be displayed here.'},
    { title: 'Accessibility Information', content: 'Information regarding accessibility features for guests with special needs, including wheelchair access and other accommodations.'},
    { title: 'Sustainability Information', content: 'Our commitment to sustainability, including our environmental practices, conservation efforts, and community involvement.'},
];
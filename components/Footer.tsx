
import React from 'react';

const footerLinks = [
    { name: 'Overview', href: '#' },
    { name: 'Gallery', href: '#' },
    { name: 'Accommodations', href: '#' },
    { name: 'Dining', href: '#' },
    { name: 'Wellness', href: '#' },
    { name: 'Events', href: '#' },
    { name: 'Tracking Preferences', href: '#' },
    { name: 'Do Not Sell My Personal Information', href: '#' },
];

const Footer: React.FC = () => {
    return (
        <footer className="bg-brand-sage text-brand-charcoal py-16 px-4 sm:px-6 lg:px-8">
            <div className="max-w-screen-xl mx-auto">
                <h2 className="font-serif text-4xl mb-8">THE WESTIN® DENARAU ISLAND RESORT & SPA, FIJI</h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    <div className="md:col-span-2 grid grid-cols-2 gap-8">
                        {footerLinks.map(link => (
                            <a key={link.name} href={link.href} className="underline hover:no-underline">{link.name}</a>
                        ))}
                    </div>
                    <div className="text-sm">
                        <p>DENARAU ISLAND NORTH, P.O. BOX 9081,</p>
                        <p>NADI, FIJI</p>
                        <p className="mt-4">TOLL FREE: +679-675-8341</p>
                        <p>FAX: +679 675-0259</p>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;

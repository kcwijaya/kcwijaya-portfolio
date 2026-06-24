'use client';

import { EnvelopeIcon, ArrowDownTrayIcon } from '@heroicons/react/24/solid';
import { Button } from './common/Button';
import { useEffect, useState } from 'react';

const NavBarItem = ({ label, href }: { label: string; href: string }) => {
    return (
        <a href={href} className="hover:text-primary">
            {label}
        </a>
    );
};

const ITEMS = [
    { label: 'About', href: '#about' },
    { label: 'Experience', href: '#experience' },
    { label: 'Education', href: '#education' },
    { label: 'Projects', href: '#projects' },
];

export const Navbar = () => {
    const [visible, setVisible] = useState(false);
    useEffect(() => {
        console.log('mounted');

        const handleScroll = () => {
            const y = window.scrollY;
            const h = window.innerHeight;

            setVisible(y > h * 0.8);
        };
        window.addEventListener('scroll', handleScroll);

        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <div
            className={`w-full flex flex-row gap-8 items-center justify-between ${visible ? '' : 'hidden'} fixed top-0  bg-background  border-b border-gray-100 z-1000 py-4 px-12`}
        >
            <div className="flex flex-row gap-8 items-center">
                {ITEMS.map((item) => (
                    <NavBarItem key={item.label} label={item.label} href={item.href} />
                ))}
            </div>

            <div className="flex flex-row gap-4 items-center">
                <Button
                    icon={<EnvelopeIcon className="text-white w-4 h-4" />}
                    label="Say hello"
                    onClick={() => window.open('mailto:kimcwijaya@gmail.com')}
                    variant="primary"
                />
                <Button
                    icon={<ArrowDownTrayIcon className="text-primary w-4 h-4" />}
                    label="Resume"
                    onClick={() => window.open('/resume.pdf', '_blank')}
                    variant="secondary"
                />
            </div>
        </div>
    );
};

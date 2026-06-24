'use client';

import { ArrowDownTrayIcon } from '@heroicons/react/24/solid';
import { Button } from './common/Button';
import { useEffect, useState } from 'react';
import { track } from '@vercel/analytics';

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
      className={`w-full flex flex-row gap-4 items-center justify-between ${visible ? '' : 'hidden'} fixed top-0 bg-background border-b border-gray-100 z-50 py-4 px-6 md:px-12`}
    >
      <div className="flex flex-row gap-4 md:gap-8 items-center text-sm md:text-base">
        {ITEMS.map((item) => (
          <NavBarItem key={item.label} label={item.label} href={item.href} />
        ))}
      </div>
      <Button
        icon={<ArrowDownTrayIcon className="text-white w-4 h-3" />}
        label="Resume"
        onClick={() => {
          track('download_resume', {
            location: 'navbar',
          });
          window.open('/resume.pdf', '_blank');
        }}
        variant="primary"
      />
    </div>
  );
};

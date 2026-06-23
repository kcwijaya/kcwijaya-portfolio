'use client';

import ArrowDownTrayIcon from '@heroicons/react/24/solid/esm/ArrowDownTrayIcon';
import { Button } from './Button';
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
    const handleScroll = () =>
      setVisible(window.scrollY > window.innerHeight * 0.8);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div
      className={`w-full flex flex-row gap-4 justify-end items-center ${visible ? '' : 'hidden'}`}
    >
      {ITEMS.map((item) => (
        <NavBarItem key={item.label} label={item.label} href={item.href} />
      ))}
      <Button
        icon={<ArrowDownTrayIcon className="text-white w-4 h-4" />}
        label="Resume"
        onClick={() => window.open('/resume.pdf', '_blank')}
        variant="primary"
      />
    </div>
  );
};

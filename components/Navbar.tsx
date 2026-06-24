'use client';

import {
  ArrowDownTrayIcon,
  XMarkIcon,
  Bars3Icon,
} from '@heroicons/react/24/solid';
import { Button } from './common/Button';
import { useEffect, useState } from 'react';
import { track } from '@vercel/analytics';

const ITEMS = [
  { label: 'About', href: '#about' },
  { label: 'Experience', href: '#experience' },
  { label: 'Education', href: '#education' },
  { label: 'Projects', href: '#projects' },
];

export const Navbar = () => {
  const [visible, setVisible] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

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
    <>
      <div
        className={`w-full flex flex-row gap-4 items-center justify-between ${visible ? '' : 'hidden'} fixed top-0 bg-background border-b border-gray-100 z-50 py-4 px-6 md:px-12`}
      >
        <div className="hidden md:flex flex-row gap-8 items-center">
          {ITEMS.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="text-sm hover:text-primary"
              onClick={() => {
                track('nav_click', {
                  label: item.label,
                });
              }}
            >
              {item.label}
            </a>
          ))}
        </div>

        {/* Mobile: name on left */}
        <p className="md:hidden text-sm font-semibold">Kimberly Wijaya</p>

        <div className="flex flex-row gap-2 md:gap-4 items-center">
          <div className="hidden md:flex flex-row gap-2 items-center">
            <Button
              icon={'💌'}
              label="Say hello"
              onClick={() => {
                track('contact', {
                  location: 'navbar',
                });
                window.open('mailto:kimcwijaya@gmail.com');
              }}
              variant="primary"
            />
            <Button
              icon={<ArrowDownTrayIcon className="text-primary w-4 h-4" />}
              label="Resume"
              onClick={() => {
                track('download_resume', {
                  location: 'navbar',
                });
                window.open('/resume.pdf', '_blank');
              }}
              variant="secondary"
            />
          </div>
        </div>

        {/* Mobile hamburger */}
        <button
          className="md:hidden p-1"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          {menuOpen ? (
            <XMarkIcon className="w-6 h-6 text-gray-700" />
          ) : (
            <Bars3Icon className="w-6 h-6 text-gray-700" />
          )}
        </button>
      </div>
      {visible && menuOpen && (
        <div className="md:hidden fixed top-[57px] left-0 right-0 bg-background border-b border-gray-100 z-40 flex flex-col py-4 px-6 gap-4">
          {ITEMS.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="text-sm hover:text-primary py-1"
              onClick={() => {
                track('nav_click', {
                  label: item.label,
                });
                setMenuOpen(false);
              }}
            >
              {item.label}
            </a>
          ))}
          <div className="flex flex-row gap-3 pt-2 border-t border-gray-100">
            <Button
              icon={'💌'}
              label="Say hello"
              onClick={() => {
                track('contact', {
                  location: 'navbar',
                });
                window.open('mailto:kimcwijaya@gmail.com');
              }}
              variant="primary"
            />
            <Button
              icon={<ArrowDownTrayIcon className="text-primary w-4 h-4" />}
              label="Resume"
              onClick={() => {
                track('download_resume', {
                  location: 'navbar',
                });
                window.open('/resume.pdf', '_blank');
              }}
              variant="secondary"
            />
          </div>
        </div>
      )}
    </>
  );
};

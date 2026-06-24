'use client';

import Image from 'next/image';
import { Button } from './common/Button';
import { MapPinIcon, AcademicCapIcon } from '@heroicons/react/16/solid';
import { FaLinkedin, FaGithub } from 'react-icons/fa';
import { track } from '@vercel/analytics';

const InfoChip = ({
  icon,
  label,
}: {
  icon: React.ReactNode;
  label: string;
}) => (
  <div className="flex flex-row gap-2 items-center">
    {icon}
    <p className="text-sm text-primary font-semibold">{label}</p>
  </div>
);

const InfoChips = () => (
  <div className="flex flex-row gap-4 flex-wrap">
    <InfoChip
      icon={<div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />}
      label="Open to Work"
    />
    <InfoChip
      icon={<MapPinIcon className="text-primary w-4 h-4" />}
      label="San Francisco, CA"
    />
    <InfoChip
      icon={<AcademicCapIcon className="text-primary w-4 h-4" />}
      label="Stanford B.S & M.S."
    />
  </div>
);

export const HeroBanner = () => {
  return (
    <div className="flex flex-col md:flex-row items-center mx-auto max-w-7xl w-full min-h-[600px] px-6 md:px-16 py-8 gap-8">
      <div className="flex flex-col gap-6 z-10 w-full md:w-auto">
        <h1 className="text-6xl md:text-9xl font-bold leading-none md:mr-[-100px]">
          Hi, I'm <br />
          <span className="text-primary">
            Kimberly
            <br />
            Wijaya.
          </span>
        </h1>
        <p className="text-base md:text-lg max-w-md leading-snug">
          Staff software engineer, builder of thoughtful, high-impact products
          for real people, and{' '}
          <span className="text-primary">(almost always)</span> the most excited
          person in the room.
        </p>
        <InfoChips />
        <div className="flex flex-row gap-4 items-center flex-wrap">
          <Button
            icon={<span>👋🏻</span>}
            label="Get to know me"
            onClick={() => {
              track('about-click', {
                location: 'hero',
              });
              document
                .getElementById('about')
                ?.scrollIntoView({ behavior: 'smooth' });
            }}
            variant="primary"
          />
          <Button
            icon={<span>💌</span>}
            label="Say hello"
            onClick={() => {
              track('contact', {
                location: 'hero',
              });
              window.open('mailto:kimcwijaya@gmail.com');
            }}
            variant="secondary"
          />
          <a
            href="https://www.linkedin.com/in/kimberlywijaya/"
            target="_blank"
            onClick={() => {
              track('linkedin-click', {
                location: 'hero',
              });
            }}
          >
            <FaLinkedin className="w-6 h-6 text-primary hover:opacity-80" />
          </a>
          <a
            href="https://github.com/kcwijaya"
            target="_blank"
            onClick={() => {
              track('github-click', {
                location: 'hero',
              });
            }}
          >
            <FaGithub className="w-6 h-6 text-primary hover:opacity-80" />
          </a>
        </div>
      </div>

      <div className="relative w-full md:w-3/5 h-[400px] md:h-[700px] shrink-0">
        <Image
          src="/headshot.jpg"
          alt="Kimberly Wijaya"
          fill
          priority
          className="object-cover object-top rounded-xl"
        />
        <div className="absolute inset-y-0 left-0 w-32 md:w-50 bg-gradient-to-r from-[#F7F5F2] to-transparent" />
      </div>
    </div>
  );
};

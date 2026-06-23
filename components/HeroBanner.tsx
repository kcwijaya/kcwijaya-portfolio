'use client';

import Image from 'next/image';
import { Button } from './Button';
import {
    ArrowDownTrayIcon,
    EnvelopeIcon,
    GlobeAmericasIcon,
    MapPinIcon,
    AcademicCapIcon,
} from '@heroicons/react/16/solid';
import { FaLinkedin, FaGithub } from 'react-icons/fa';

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
    <div className="flex flex-row gap-8 flex-wrap">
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
        <div className="flex flex-row items-center mx-auto max-w-7xl w-full min-h-[600px] px-16 py-8">
            <div className="flex flex-col gap-6">
                <h1 className="text-9xl font-bold leading-none relative mr-[-100px] z-10">
                    Hi, I'm <br />
                    <span className="text-primary">
                        Kimberly
                        <br />
                        Wijaya.
                    </span>
                </h1>

                <p className="text-lg max-w-md leading-snug">
                    Staff software engineer, builder of thoughtful, high-impact products
                    for real people, and     <span className="text-primary">(almost always)</span>{" "}
                    the most excited person in the
                    room.
                </p>
                <InfoChips />

                <div className="flex flex-row gap-4 items-center">
                    <Button
                        icon={<span>👋🏻</span>}
                        label="Get to know me"
                        onClick={() => window.open('mailto:kimcwijaya@gmail.com')}
                        variant="primary"
                    />
                    <Button
                        icon={<span>💌</span>}
                        label="Say hello"
                        onClick={() => window.open('mailto:kimcwijaya@gmail.com')}
                        variant="secondary"
                    />
                    <a href="#">
                        <FaLinkedin className="w-6 h-6 text-primary hover:opacity-80" />
                    </a>
                    <a href="#">
                        <FaGithub className="w-6 h-6 text-primary hover:opacity-80" />
                    </a>
                </div>
            </div>

            <div className="relative w-3/5 h-[700px] shrink-0">
                <Image
                    src="/headshot.jpg"
                    alt="Kimberly Wijaya"
                    fill
                    priority
                    className="object-cover object-top rounded-xl"
                />
                <div className="absolute inset-y-0 left-0 w-50 bg-gradient-to-r from-[#F7F5F2] to-transparent" />
            </div>
        </div>
    );
};

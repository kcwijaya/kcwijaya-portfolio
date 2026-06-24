'use client';

import { Button } from './common/Button';
import { ArrowDownTrayIcon, EnvelopeIcon } from '@heroicons/react/16/solid';
import { FaLinkedin, FaGithub } from 'react-icons/fa';
import Image from 'next/image';
import { track } from '@vercel/analytics';

export const Footer = () => {
  return (
    <footer className="w-full bg-white" id="contact">
      <div className="w-full py-16 md:py-24 px-6 md:px-16 bg-[#F7F5F2]">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-12">
          <div className="flex flex-col gap-8 flex-1">
            <div className="flex flex-col gap-3">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                <p className="text-xs font-semibold text-green-600">
                  Open to new opportunities
                </p>
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
                Let's build something together.
              </h2>
              <p className="text-base md:text-lg text-gray-500 max-w-xl">
                I'm actively looking for my next role. If you're working on
                something meaningful, I'd love to hear about it.
              </p>
            </div>
            <div className="flex flex-row gap-4 items-center flex-wrap">
              <Button
                icon={'💌'}
                label="Say hello"
                onClick={() => {
                  track('contact', {
                    location: 'footer',
                  });
                  window.open('mailto:kimcwijaya@gmail.com');
                }}
                variant="primary"
              />
              <Button
                icon={<ArrowDownTrayIcon className="w-4 h-4" />}
                label="Download Resume"
                onClick={() => {
                  track('download_resume', {
                    location: 'footer',
                  });
                  window.open('/resume.pdf');
                }}
                variant="secondary"
              />
              <a
                href="https://linkedin.com/in/kimberlywijaya"
                className="text-primary hover:opacity-80"
                onClick={() => {
                  track('linkedin_click', {
                    location: 'footer',
                  });
                }}
              >
                <FaLinkedin className="w-6 h-6" />
              </a>
              <a
                href="https://github.com/kcwijaya"
                className="text-primary hover:opacity-80"
                onClick={() => {
                  track('github_click', {
                    location: 'footer',
                  });
                }}
              >
                <FaGithub className="w-6 h-6" />
              </a>
            </div>
          </div>

          <div className="relative w-48 h-48 md:w-64 md:h-64 shrink-0 ring-4 ring-primary/20 rounded-full">
            <Image
              src="/footer-img.png"
              alt="Kimberly Wijaya"
              fill
              className="object-cover object-top rounded-full"
            />
          </div>
        </div>
      </div>

      <div className="w-full py-6 px-6 md:px-16 border-t border-gray-100">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-xs text-gray-400">
            © 2026 Kimberly Wijaya. All rights reserved.
          </p>
          <div className="flex flex-row gap-6 items-center">
            <a
              href="https://linkedin.com/in/kimberlywijaya"
              className="text-gray-400 hover:text-primary transition-colors"
              onClick={() => {
                track('linkedin_click', {
                  location: 'footer-bar',
                });
              }}
            >
              <FaLinkedin className="w-4 h-4" />
            </a>
            <a
              href="https://github.com/kcwijaya"
              className="text-gray-400 hover:text-primary transition-colors"
              onClick={() => {
                track('github_click', {
                  location: 'footer-bar',
                });
              }}
            >
              <FaGithub className="w-4 h-4" />
            </a>
            <a
              href="mailto:kimcwijaya@gmail.com"
              className="text-gray-400 hover:text-primary transition-colors text-xs"
              onClick={() => {
                track('contact', {
                  location: 'footer-bar',
                });
              }}
            >
              kimcwijaya at gmail dot com
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

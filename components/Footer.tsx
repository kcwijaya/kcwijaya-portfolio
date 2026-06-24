'use client';

import { Button } from './common/Button';
import { ArrowDownTrayIcon, EnvelopeIcon } from '@heroicons/react/16/solid';
import { FaLinkedin, FaGithub } from 'react-icons/fa';
import Image from 'next/image';

export const Footer = () => {
  return (
    <footer className="w-full bg-white" id="contact">
      <div className="max-w-4xl mx-auto flex flex-row justify-between items-center">
        <div className="w-full py-24 px-16 bg-white">
          <div className="max-w-6xl mx-auto flex flex-col gap-8">
            <div className="flex flex-col gap-3">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                <p className="text-xs font-semibold text-green-600">
                  Open to new opportunities
                </p>
              </div>
              <h2 className="text-4xl font-bold text-gray-900">
                Let's build something together.
              </h2>
              <p className="text-lg text-gray-500 max-w-xl">
                I'm actively looking for my next role. If you're working on
                something meaningful, I'd love to hear about it.
              </p>
            </div>

            <div className="flex flex-row gap-4 items-center">
              <Button
                icon={<EnvelopeIcon className="w-4 h-4" />}
                label="Say hello"
                onClick={() => window.open('mailto:kimcwijaya@gmail.com')}
                variant="primary"
              />
              <Button
                icon={<ArrowDownTrayIcon className="w-4 h-4" />}
                label="Download Resume"
                onClick={() => window.open('/resume.pdf')}
                variant="secondary"
              />
              <a
                href="https://linkedin.com/in/kimberlywijaya"
                className="text-primary hover:opacity-80"
              >
                <FaLinkedin className="w-6 h-6" />
              </a>
              <a
                href="https://github.com/kimberlywijaya"
                className="text-primary hover:opacity-80"
              >
                <FaGithub className="w-6 h-6" />
              </a>
            </div>
          </div>
        </div>
        <div className="relative w-64 h-64 shrink-0">
          <Image
            src="/footer-img.png"
            alt="Kimberly Wijaya"
            fill
            className="object-cover object-top rounded-full"
          />
        </div>
      </div>

      <div className="w-full py-6 px-16 border-t border-gray-100">
        <div className="max-w-6xl mx-auto flex flex-row justify-between items-center">
          <p className="text-xs text-gray-400">
            © 2026 Kimberly Wijaya. All rights reserved.
          </p>
          <div className="flex flex-row gap-6 items-center">
            <a
              href="https://linkedin.com/in/kimberlywijaya"
              className="text-gray-400 hover:text-primary transition-colors"
            >
              <FaLinkedin className="w-4 h-4" />
            </a>
            <a
              href="https://github.com/kimberlywijaya"
              className="text-gray-400 hover:text-primary transition-colors"
            >
              <FaGithub className="w-4 h-4" />
            </a>
            <a
              href="mailto:kimcwijaya@gmail.com"
              className="text-gray-400 hover:text-primary transition-colors text-xs"
            >
              kimcwijaya at gmail dot com
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

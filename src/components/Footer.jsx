import React from 'react';
import { Github, Instagram } from 'lucide-react';
import { CONTACT, PROFILE } from '../data/portfolioData';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative z-10 border-t border-white/10 bg-[#09090b]/95 px-4 py-8 backdrop-blur-md sm:px-6">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 sm:flex-row">
        <div className="text-center sm:text-left">
          <p className="font-display text-sm font-semibold text-zinc-200">
            {PROFILE.name} <span className="text-zinc-600">•</span>{' '}
            <span className="font-normal text-zinc-400">{PROFILE.role}</span>
          </p>
          <p className="mt-1 font-mono text-xs text-zinc-500">
            © {year} • Desarrollado con React, Tailwind CSS y Framer Motion
          </p>
        </div>

        <div className="flex items-center gap-3">
          <a
            href={CONTACT.github.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub de Maycol Sacari"
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-zinc-400 transition-colors hover:border-white/25 hover:text-zinc-100"
          >
            <Github className="h-4 w-4" />
          </a>
          <a
            href={CONTACT.instagram.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram de Maycol Sacari"
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-zinc-400 transition-colors hover:border-white/25 hover:text-zinc-100"
          >
            <Instagram className="h-4 w-4" />
          </a>
        </div>
      </div>
    </footer>
  );
}

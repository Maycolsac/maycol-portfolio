import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';

const NAV_LINKS = [
  { label: 'Inicio', href: '#hero' },
  { label: 'Lo que hago', href: '#about' },
  { label: 'Proyectos', href: '#projects' },
  { label: 'Contacto', href: '#contact' },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 pt-3 sm:px-6">
      <div className="mx-auto max-w-7xl">
        <div className="anime-glass flex items-center justify-between rounded-2xl px-4 py-2.5 shadow-xl sm:px-5">
          {/* Identidad Formal con ícono de Okarun */}
          <a
            href="#hero"
            className="group flex items-center gap-3 focus:outline-none"
            aria-label="Ir al inicio"
          >
            <span className="flex h-9 w-9 items-center justify-center overflow-hidden rounded-xl border border-white/15 bg-zinc-900 transition-all duration-300 group-hover:scale-105 group-hover:border-white/30">
              <img
                src="./images/okarun.png"
                alt="Okarun"
                className="h-full w-full object-cover object-top"
              />
            </span>
            <div className="leading-tight">
              <span className="block font-display text-sm font-semibold text-zinc-100">
                Maycol Sacari
              </span>
              <span className="hidden font-mono text-[10px] tracking-wider text-zinc-400 sm:block">
                Ingeniería de Software
              </span>
            </div>
          </a>

          {/* Navegación Desktop */}
          <nav className="hidden items-center gap-1 md:flex" aria-label="Navegación principal">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="rounded-lg px-3.5 py-1.5 text-sm font-medium text-zinc-400 transition-colors hover:bg-white/5 hover:text-zinc-100"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Botón Menú Móvil */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-zinc-200 md:hidden"
            aria-label={mobileOpen ? 'Cerrar menú' : 'Abrir menú'}
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>

        {/* Menú Desplegable Móvil */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.nav
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
              className="anime-glass mt-2 flex flex-col gap-1 rounded-2xl p-3 md:hidden"
            >
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-xl px-3 py-2.5 text-sm font-medium text-zinc-200 transition-colors hover:bg-white/10"
                >
                  {link.label}
                </a>
              ))}
            </motion.nav>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}

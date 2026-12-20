import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  Check,
  Copy,
  Github,
  Instagram,
  Linkedin,
  Mail,
  Phone,
  Share2,
} from 'lucide-react';
import { CONTACT } from '../data/portfolioData';

export default function ContactSection() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    if (!CONTACT.email?.address) return;
    try {
      await navigator.clipboard.writeText(CONTACT.email.address);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      const tempInput = document.createElement('input');
      tempInput.value = CONTACT.email.address;
      document.body.appendChild(tempInput);
      tempInput.select();
      document.execCommand('copy');
      document.body.removeChild(tempInput);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    }
  };

  const hasLinkedIn = typeof CONTACT.linkedin?.url === 'string' && CONTACT.linkedin.url.trim() !== '';
  const hasEmail =
    Boolean(CONTACT.email?.active) &&
    typeof CONTACT.email?.address === 'string' &&
    CONTACT.email.address.trim() !== '';
  const hasPhone =
    Boolean(CONTACT.phone?.active) &&
    typeof CONTACT.phone?.display === 'string' &&
    CONTACT.phone.display.trim() !== '' &&
    typeof CONTACT.phone?.href === 'string' &&
    CONTACT.phone.href.trim() !== '';

  const copyPortfolioLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // Ignorar si no está disponible
    }
  };

  return (
    <section id="contact" className="relative px-4 py-24 sm:px-6 lg:py-32">
      <div className="mx-auto max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="anime-glass relative overflow-hidden rounded-3xl p-8 sm:p-12"
        >
          <div className="bg-halftone pointer-events-none absolute inset-0 opacity-20" />

          <div className="relative z-10 text-center">
            <span className="inline-block rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-1 font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-zinc-400">
              Contacto y Redes
            </span>

            <h2 className="mt-5 font-display text-3xl font-bold tracking-tight text-zinc-100 sm:text-4xl">
              {CONTACT.heading}
            </h2>

            <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-zinc-400 sm:text-base">
              {CONTACT.subheading}
            </p>
          </div>

          <div className="relative z-10 mt-10 grid gap-4 sm:grid-cols-2">
            {/* GitHub */}
            <motion.a
              whileHover={{ y: -3 }}
              href={CONTACT.github.url}
              target="_blank"
              rel="noopener noreferrer"
              className="chromatic-box-hover group flex items-center justify-between rounded-2xl border border-white/10 bg-[#09090b]/85 p-5"
            >
              <div className="flex items-center gap-4">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-zinc-200">
                  <Github className="h-5 w-5" />
                </div>
                <div>
                  <span className="block font-mono text-[11px] uppercase tracking-wider text-zinc-500">
                    {CONTACT.github.label}
                  </span>
                  <span className="font-display text-base font-semibold text-zinc-100">
                    {CONTACT.github.username}
                  </span>
                </div>
              </div>
              <ArrowUpRight className="h-5 w-5 text-zinc-500 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-zinc-200" />
            </motion.a>

            {/* Instagram */}
            <motion.a
              whileHover={{ y: -3 }}
              href={CONTACT.instagram.url}
              target="_blank"
              rel="noopener noreferrer"
              className="chromatic-box-hover group flex items-center justify-between rounded-2xl border border-white/10 bg-[#09090b]/85 p-5"
            >
              <div className="flex items-center gap-4">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-zinc-200">
                  <Instagram className="h-5 w-5" />
                </div>
                <div>
                  <span className="block font-mono text-[11px] uppercase tracking-wider text-zinc-500">
                    {CONTACT.instagram.label}
                  </span>
                  <span className="font-display text-base font-semibold text-zinc-100">
                    {CONTACT.instagram.username}
                  </span>
                </div>
              </div>
              <ArrowUpRight className="h-5 w-5 text-zinc-500 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-zinc-200" />
            </motion.a>

            {/* LinkedIn (se muestra automáticamente al añadir la URL en portfolioData.js) */}
            {hasLinkedIn && (
              <motion.a
                whileHover={{ y: -3 }}
                href={CONTACT.linkedin.url}
                target="_blank"
                rel="noopener noreferrer"
                className="chromatic-box-hover group flex items-center justify-between rounded-2xl border border-white/10 bg-[#09090b]/85 p-5"
              >
                <div className="flex items-center gap-4">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-zinc-200">
                    <Linkedin className="h-5 w-5" />
                  </div>
                  <div>
                    <span className="block font-mono text-[11px] uppercase tracking-wider text-zinc-500">
                      {CONTACT.linkedin.label}
                    </span>
                    <span className="font-display text-base font-semibold text-zinc-100">
                      {CONTACT.linkedin.username}
                    </span>
                  </div>
                </div>
                <ArrowUpRight className="h-5 w-5 text-zinc-500 group-hover:text-zinc-200" />
              </motion.a>
            )}

            {/* Correo con Botón de Copia Rápida o Compartir Perfil */}
            {hasEmail ? (
              <motion.div
                whileHover={{ y: -3 }}
                className={`chromatic-box-hover flex items-center justify-between gap-3 rounded-2xl border border-white/10 bg-[#09090b]/85 p-5 ${
                  hasLinkedIn || hasPhone ? '' : 'sm:col-span-2'
                }`}
              >
                <div className="flex min-w-0 items-center gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-zinc-200">
                    <Mail className="h-5 w-5" />
                  </div>
                  <div className="min-w-0">
                    <span className="block font-mono text-[11px] uppercase tracking-wider text-zinc-500">
                      {CONTACT.email.label}
                    </span>
                    <span className="block truncate font-display text-base font-semibold text-zinc-100">
                      {CONTACT.email.address}
                    </span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-xl bg-zinc-100 px-3.5 py-2 font-sans text-xs font-semibold text-zinc-950 transition-colors hover:bg-white active:scale-95"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5" />
                      <span>Copiado</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>Copiar</span>
                    </>
                  )}
                </button>
              </motion.div>
            ) : (
              <motion.div
                whileHover={{ y: -2 }}
                className={`chromatic-box-hover flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-white/10 bg-[#09090b]/85 p-5 ${
                  hasLinkedIn || hasPhone ? '' : 'sm:col-span-2'
                }`}
              >
                <div className="flex items-center gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-zinc-200">
                    <Share2 className="h-5 w-5" />
                  </div>
                  <div>
                    <span className="block font-mono text-[11px] uppercase tracking-wider text-zinc-500">
                      Compartir perfil
                    </span>
                    <span className="font-display text-base font-semibold text-zinc-100">
                      Copiar enlace directo del portafolio
                    </span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={copyPortfolioLink}
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-xl bg-zinc-100 px-4 py-2 font-sans text-xs font-semibold text-zinc-950 transition-colors hover:bg-white active:scale-95"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5" />
                      <span>Enlace copiado</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>Copiar enlace</span>
                    </>
                  )}
                </button>
              </motion.div>
            )}

            {/* Número telefónico: abre la aplicación de llamadas del dispositivo */}
            {hasPhone && (
              <motion.a
                whileHover={{ y: -3 }}
                href={CONTACT.phone.href}
                className="chromatic-box-hover group flex items-center justify-between rounded-2xl border border-white/10 bg-[#09090b]/85 p-5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-300"
                aria-label={`Llamar al ${CONTACT.phone.display}`}
              >
                <div className="flex items-center gap-4">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-zinc-200">
                    <Phone className="h-5 w-5" />
                  </div>
                  <div>
                    <span className="block font-mono text-[11px] uppercase tracking-wider text-zinc-500">
                      {CONTACT.phone.label}
                    </span>
                    <span className="font-display text-base font-semibold text-zinc-100">
                      {CONTACT.phone.display}
                    </span>
                  </div>
                </div>
                <ArrowUpRight className="h-5 w-5 text-zinc-500 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-zinc-200" />
              </motion.a>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

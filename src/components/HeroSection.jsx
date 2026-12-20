import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowDownRight, Github, Layers } from 'lucide-react';
import { CONTACT, PROFILE, SPLINE_SCENES } from '../data/portfolioData';
import { useAura } from '../context/AuraContext';
import SplineScene from './SplineScene';

export default function HeroSection() {
  const { auraId, theme } = useAura();
  const { scrollY } = useScroll();

  const textY = useTransform(scrollY, [0, 600], [0, 50]);
  const sceneY = useTransform(scrollY, [0, 600], [0, -35]);
  const heroOpacity = useTransform(scrollY, [0, 580], [1, 0.35]);

  const activeSceneUrl = SPLINE_SCENES.byAura?.[auraId] || SPLINE_SCENES.heroDefault;

  return (
    <section
      id="hero"
      className="relative flex min-h-screen items-center overflow-hidden px-4 pb-16 pt-28 sm:px-6 lg:pt-24"
    >
      <motion.div
        style={{ opacity: heroOpacity }}
        className="mx-auto grid w-full max-w-7xl items-center gap-10 lg:grid-cols-12 lg:gap-10"
      >
        {/* Columna Izquierda: Presentación Formal */}
        <motion.div
          style={{ y: textY }}
          className="relative z-10 flex flex-col items-start lg:col-span-6"
        >
          {/* Badge sobrio */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="mb-5 inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-1.5 backdrop-blur-md"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-zinc-300" />
            <span className="font-mono text-[11px] font-medium tracking-wider text-zinc-300">
              {PROFILE.badge}
            </span>
          </motion.div>

          {/* Nombre Principal formal en color neutro */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.08 }}
            className="font-display text-4xl font-bold leading-[1.05] tracking-tight text-zinc-100 sm:text-6xl xl:text-7xl"
          >
            {PROFILE.name}
          </motion.h1>

          {/* Subtítulo / Rol */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.14 }}
            className="mt-4 flex items-center gap-3"
          >
            <span className="h-[1px] w-8 bg-zinc-500" />
            <p className="font-sans text-base font-medium tracking-wide text-zinc-300 sm:text-lg">
              {PROFILE.role}
            </p>
          </motion.div>

          {/* Descripción breve */}
          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.2 }}
            className="mt-5 max-w-xl text-base leading-relaxed text-zinc-400 sm:text-lg"
          >
            {PROFILE.heroTagline}
          </motion.p>

          {/* Frase sutil del modo activo */}
          <motion.p
            key={theme.id}
            initial={{ opacity: 0, x: -8 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.3 }}
            className="mt-4 border-l border-zinc-700 pl-3 font-sans text-xs italic text-zinc-400"
          >
            &ldquo;{theme.quote}&rdquo; — <span className="text-zinc-300">{theme.name}</span>
          </motion.p>

          {/* Botones de Acción Neutros y Formales */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.26 }}
            className="mt-8 flex flex-wrap items-center gap-3.5"
          >
            <a
              href="#projects"
              className="group inline-flex items-center gap-2 rounded-xl bg-zinc-100 px-6 py-3 text-sm font-semibold text-zinc-950 transition-all hover:bg-white"
            >
              <Layers className="h-4 w-4" />
              <span>Ver proyectos</span>
              <ArrowDownRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
            </a>

            <a
              href={CONTACT.github.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/[0.04] px-6 py-3 text-sm font-semibold text-zinc-200 backdrop-blur-md transition-colors hover:border-white/30 hover:bg-white/[0.08]"
            >
              <Github className="h-4 w-4 text-zinc-300" />
              <span>GitHub</span>
            </a>
          </motion.div>

          {/* Stack resumido neutro */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.65, delay: 0.38 }}
            className="mt-10 flex flex-wrap items-center gap-5 border-t border-white/10 pt-5 font-mono text-xs text-zinc-500"
          >
            <span>React • TypeScript • Python</span>
            <span>PostgreSQL • React Native</span>
          </motion.div>
        </motion.div>

        {/* Columna Derecha: Retrato Interactivo (Maycol -> Okarun/Personaje al pasar cursor) o Spline */}
        <motion.div
          style={{ y: sceneY }}
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.65, delay: 0.14 }}
          className="relative h-[430px] w-full sm:h-[500px] lg:col-span-6 lg:h-[560px]"
        >
          <SplineScene sceneUrl={activeSceneUrl} />
        </motion.div>
      </motion.div>
    </section>
  );
}

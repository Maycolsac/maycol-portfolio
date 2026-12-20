import React from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { ExternalLink, Github } from 'lucide-react';
import SplineScene from './SplineScene';

export default function ProjectCard({ project, index }) {
  const mouseX = useMotionValue(0.5);
  const mouseY = useMotionValue(0.5);
  const springX = useSpring(mouseX, { stiffness: 220, damping: 26 });
  const springY = useSpring(mouseY, { stiffness: 220, damping: 26 });

  const rotateY = useTransform(springX, [0, 1], [-1.5, 1.5]);
  const rotateX = useTransform(springY, [0, 1], [1.5, -1.5]);
  const hasLiveDemo = typeof project.liveUrl === 'string' && project.liveUrl.trim().length > 0;
  const hasSpline =
    typeof project.splinePreviewUrl === 'string' && project.splinePreviewUrl.trim().length > 0;
  const hasImage = typeof project.previewImage === 'string' && project.previewImage.trim().length > 0;

  const handleMouseMove = (event) => {
    const rect = event.currentTarget.getBoundingClientRect();
    mouseX.set((event.clientX - rect.left) / rect.width);
    mouseY.set((event.clientY - rect.top) / rect.height);
  };

  const resetTilt = () => {
    mouseX.set(0.5);
    mouseY.set(0.5);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      style={{ perspective: '1400px' }}
    >
      <motion.article
        onMouseMove={handleMouseMove}
        onMouseLeave={resetTilt}
        style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
        className="anime-glass chromatic-box-hover group relative overflow-hidden rounded-[2rem] border border-teal-300/15 shadow-[0_28px_90px_-56px_rgba(45,212,191,0.28)]"
      >
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-teal-300/[0.045] via-transparent to-transparent" />

        <div className="relative grid lg:grid-cols-[minmax(0,0.86fr)_minmax(0,1.14fr)]">
          <div className="relative flex min-h-[390px] items-center justify-center overflow-hidden border-b border-white/[0.07] bg-[#07131b] px-5 py-10 sm:min-h-[470px] lg:border-b-0 lg:border-r">
            <div className="bg-anime-grid pointer-events-none absolute inset-0 opacity-40" />
            <div className="pointer-events-none absolute left-1/2 top-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-teal-300/10 blur-[90px]" />

            <div className="absolute left-5 top-5 z-20 flex items-center gap-2 rounded-full border border-teal-200/15 bg-[#07131b]/80 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-teal-100/80 backdrop-blur sm:left-7 sm:top-7">
              <span className="h-1.5 w-1.5 rounded-full bg-teal-300 shadow-[0_0_12px_rgba(45,212,191,0.8)]" />
              {project.episode}
            </div>

            {hasSpline ? (
              <SplineScene sceneUrl={project.splinePreviewUrl} compact className="relative z-10 h-full w-full rounded-none border-0" />
            ) : hasImage ? (
              <img
                src={project.previewImage}
                alt={`Vista de referencia de la aplicación ${project.title}`}
                loading="lazy"
                className="relative z-10 max-h-[355px] w-auto max-w-full object-contain drop-shadow-[0_28px_36px_rgba(0,0,0,0.55)] transition-transform duration-500 group-hover:scale-[1.025] sm:max-h-[425px]"
              />
            ) : (
              <div className="relative z-10 flex h-64 w-48 items-center justify-center rounded-[2.5rem] border border-teal-200/20 bg-slate-950 text-center text-teal-100">
                <span className="font-display text-xl font-semibold">{project.title}</span>
              </div>
            )}

            <div className="absolute bottom-5 left-5 z-20 flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.14em] text-slate-400 sm:bottom-7 sm:left-7">
              <span className="h-px w-7 bg-teal-300/60" />
              {project.accentHint}
            </div>
          </div>

          <div className="relative flex flex-col justify-center p-6 sm:p-9 lg:p-11">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full border border-teal-200/20 bg-teal-300/[0.08] px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.12em] text-teal-100">
                {project.status}
              </span>
              {project.context && (
                <span className="rounded-full border border-white/10 bg-white/[0.035] px-3 py-1.5 font-mono text-[10px] text-zinc-300">
                  {project.context}
                </span>
              )}
            </div>

            <div className="mt-6">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-teal-300/75">
                Aplicación móvil · Android
              </p>
              <h3 className="mt-2 font-display text-3xl font-bold tracking-tight text-zinc-50 sm:text-4xl">
                {project.title}
              </h3>
              <p className="mt-2 font-display text-lg font-medium text-teal-100/90 sm:text-xl">
                {project.subtitle}
              </p>
              <p className="mt-5 max-w-2xl text-sm leading-7 text-zinc-300/80 sm:text-[15px]">
                {project.description}
              </p>
            </div>

            {Array.isArray(project.highlights) && project.highlights.length > 0 && (
              <div className="mt-7 grid gap-3 sm:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3">
                {project.highlights.map((highlight, highlightIndex) => (
                  <div
                    key={highlight.label}
                    className="rounded-2xl border border-white/[0.07] bg-white/[0.025] p-4 transition-colors group-hover:border-teal-200/10"
                  >
                    <div className="mb-2 flex items-center gap-2">
                      <span className="font-mono text-[10px] text-teal-300/60">
                        0{highlightIndex + 1}
                      </span>
                      <span className="h-px w-4 bg-teal-300/35" />
                    </div>
                    <h4 className="text-xs font-semibold text-zinc-100">{highlight.label}</h4>
                    <p className="mt-1.5 text-[11px] leading-5 text-zinc-400">
                      {highlight.description}
                    </p>
                  </div>
                ))}
              </div>
            )}

            <div className="mt-7">
              <p className="mb-3 font-mono text-[10px] uppercase tracking-[0.17em] text-zinc-500">
                Tecnologías
              </p>
              <div className="flex flex-wrap gap-2">
                {project.technologies.map((technology) => (
                  <span
                    key={technology}
                    className="rounded-lg border border-white/[0.08] bg-[#10171c] px-2.5 py-1.5 font-mono text-[10px] text-zinc-300"
                  >
                    {technology}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-white/[0.08] pt-6">
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-teal-300 px-4 py-3 text-xs font-bold text-[#06201f] transition-colors hover:bg-teal-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-200"
              >
                <Github className="h-4 w-4" />
                <span>Ver repositorio</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
              {hasLiveDemo && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/10 px-4 py-3 text-xs font-semibold text-zinc-200 transition-colors hover:border-teal-200/30 hover:text-teal-100"
                >
                  <span>Ver demo</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              )}
            </div>
          </div>
        </div>
      </motion.article>
    </motion.div>
  );
}

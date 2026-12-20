import React from 'react';
import { motion } from 'framer-motion';
import { FolderGit2 } from 'lucide-react';
import { CONTACT, PROJECTS } from '../data/portfolioData';
import ProjectCard from './ProjectCard';

export default function ProjectsSection() {
  return (
    <section id="projects" className="relative px-4 py-24 sm:px-6 lg:py-32">
      <div className="mx-auto max-w-7xl">
        {/* Encabezado de Sección */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="flex flex-col justify-between gap-6 md:flex-row md:items-end"
        >
          <div>
            <div className="mb-3 flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-teal-300/80">
              <span className="inline-block h-1.5 w-1.5 rounded-full bg-teal-300" />
              <span>Trabajo seleccionado • {String(PROJECTS.length).padStart(2, '0')} Proyecto</span>
            </div>

            <h2 className="font-display text-3xl font-bold tracking-tight text-zinc-100 sm:text-4xl">
              Proyectos Destacados
            </h2>

            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-zinc-400 sm:text-base">
              Tecnología accesible para conectar ideas con necesidades reales.
            </p>
          </div>

          <a
            href={CONTACT.github.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-fit items-center gap-2 rounded-xl border border-teal-300/20 bg-teal-300/[0.06] px-4 py-2.5 font-sans text-xs font-medium text-teal-100 transition-colors hover:border-teal-300/40 hover:bg-teal-300/[0.1]"
          >
            <FolderGit2 className="h-4 w-4 text-teal-300" />
            <span>Ver todos en GitHub</span>
          </a>
        </motion.div>

        {/* Galería Dinámica desde portfolioData.js */}
        <div className="mt-12">
          {PROJECTS.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}

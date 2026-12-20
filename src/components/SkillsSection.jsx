import React from 'react';
import { motion } from 'framer-motion';
import {
  Atom,
  Code2,
  Database,
  GitBranch,
  Smartphone,
  Terminal,
} from 'lucide-react';
import { PROFILE, SKILLS } from '../data/portfolioData';
import InteractivePortraitCard from './InteractivePortraitCard';

const SKILL_ICONS = {
  react: Atom,
  code: Code2,
  python: Terminal,
  database: Database,
  smartphone: Smartphone,
  git: GitBranch,
};

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.07 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] },
  },
};

export default function SkillsSection() {
  return (
    <section id="about" className="relative px-4 py-24 sm:px-6 lg:py-32">
      <div className="mx-auto max-w-7xl">
        {/* Cabecera Editorial + Retrato de Perfil con revelación de Okarun */}
        <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-7"
          >
            <div className="mb-3 flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-zinc-400">
              <span className="inline-block h-1.5 w-1.5 rounded-full bg-zinc-400" />
              <span>Perfil profesional</span>
            </div>

            <h2 className="font-display text-3xl font-bold tracking-tight text-zinc-100 sm:text-4xl">
              {PROFILE.aboutTitle}
            </h2>

            <p className="mt-4 text-lg font-medium text-zinc-200">
              {PROFILE.aboutLead}
            </p>

            <div className="mt-4 space-y-3 text-sm leading-relaxed text-zinc-400 sm:text-base">
              {PROFILE.aboutParagraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>

            {/* 3 Pilares Técnicos */}
            <div className="mt-8 grid gap-3 sm:grid-cols-3">
              {PROFILE.pillars.map((pillar) => (
                <div
                  key={pillar.code}
                  className="anime-glass chromatic-box-hover rounded-2xl p-4"
                >
                  <span className="font-mono text-xs font-medium text-zinc-500">
                    {pillar.code}
                  </span>
                  <h3 className="mt-1.5 font-display text-sm font-semibold text-zinc-100">
                    {pillar.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-zinc-400">
                    {pillar.description}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Foto de perfil ("Lo que hago") donde al pasar el cursor aparece Okarun.3 */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="h-[360px] lg:col-span-5 lg:h-[420px]"
          >
            <InteractivePortraitCard
              avatarImage={PROFILE.aboutAvatarImage}
              characterImageOverride={PROFILE.aboutCharacterImage}
              forceCharacterId="okarun"
              showFiller={false}
              compact
            />
          </motion.div>
        </div>

        {/* Cuadrícula de Stack Técnico en tonos neutros */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
        >
          {SKILLS.map((skill) => {
            const Icon = SKILL_ICONS[skill.iconKey] || Code2;
            return (
              <motion.article
                key={skill.id}
                variants={cardVariants}
                whileHover={{ y: -4 }}
                className="anime-glass chromatic-box-hover group relative overflow-hidden rounded-2xl p-6"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-zinc-300 transition-colors group-hover:text-white">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <span className="block font-mono text-[11px] text-zinc-500">
                        {skill.category}
                      </span>
                      <h3 className="font-display text-base font-semibold text-zinc-100">
                        {skill.name}
                      </h3>
                    </div>
                  </div>

                  <span className="rounded-md border border-white/10 bg-white/[0.04] px-2 py-0.5 font-mono text-[10px] font-medium text-zinc-300">
                    {skill.rank}
                  </span>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-zinc-400">
                  {skill.summary}
                </p>

                {/* Barra de nivel neutra */}
                <div className="mt-5">
                  <div className="mb-1.5 flex items-center justify-between font-mono text-[11px] text-zinc-500">
                    <span>Dominio</span>
                    <span className="font-medium text-zinc-300">{skill.level}%</span>
                  </div>
                  <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${skill.level}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.85, ease: 'easeOut' }}
                      className="h-full rounded-full bg-zinc-300"
                    />
                  </div>
                </div>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {skill.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md border border-white/10 bg-[#09090b]/70 px-2 py-0.5 font-mono text-[11px] text-zinc-400"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </motion.article>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}

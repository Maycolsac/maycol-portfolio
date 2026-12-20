import React, { useState } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useSpring,
  useTransform,
} from 'framer-motion';
import { AURA_THEMES, PROFILE } from '../data/portfolioData';
import { useAura } from '../context/AuraContext';

/**
 * Tarjeta de retrato interactiva en 3D (60 FPS):
 * - La foto de Maycol permanece fija en el cuadro central.
 * - Al pasar el cursor sobre la foto de Maycol, aparece únicamente el personaje
 *   activo (Okarun por defecto).
 * - Al hacer clic en cualquiera de los cuadros laterales, los cuadros y las fotos
 *   de los personajes hacen una transición suave de intercambio, mientras la foto
 *   de Maycol permanece fija en el centro.
 */
export default function InteractivePortraitCard({
  avatarImage = null,
  characterImageOverride = null,
  forceCharacterId = null,
  showFiller = true,
  compact = false,
  className = '',
}) {
  const { theme, setAuraId } = useAura();
  const [isHovered, setIsHovered] = useState(false);

  const mainPhoto = avatarImage || PROFILE.avatarImage;
  const activeCharacter = forceCharacterId
    ? AURA_THEMES[forceCharacterId] || theme
    : theme;
  const activeCharacterImage =
    characterImageOverride || activeCharacter.characterImage;

  // Los otros dos personajes actúan como relleno lateral clicable
  const fillerCharacters = Object.values(AURA_THEMES).filter(
    (item) => item.id !== activeCharacter.id
  );

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothX = useSpring(mouseX, { stiffness: 160, damping: 20 });
  const smoothY = useSpring(mouseY, { stiffness: 160, damping: 20 });

  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-10, 10]);
  const rotateX = useTransform(smoothY, [-0.5, 0.5], [10, -10]);

  const handlePointerMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handlePointerLeave = () => {
    setIsHovered(false);
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <div
      className={`relative flex h-full w-full items-center justify-center overflow-hidden rounded-3xl border border-white/10 bg-[#0d0d10] p-4 sm:p-8 ${className}`}
      style={{ perspective: '1100px' }}
    >
      {/* Fondo sutil neutro con transición suave */}
      <div className="bg-halftone pointer-events-none absolute inset-0 opacity-30" />
      <motion.div
        key={`glow-${activeCharacter.id}`}
        initial={{ opacity: 0.4 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className="pointer-events-none absolute inset-0"
        style={{
          background: `radial-gradient(circle at 50% 45%, ${activeCharacter.glow}, transparent 65%)`,
        }}
      />

      {/* Cuadros laterales clicables con movimiento suave al cambiar de personaje */}
      {showFiller && fillerCharacters.length >= 2 && (
        <div className="pointer-events-none absolute inset-0 z-10 flex items-center justify-between px-3 sm:px-6">
          <AnimatePresence mode="wait">
            <motion.button
              key={`left-${fillerCharacters[0].id}`}
              type="button"
              onClick={() => setAuraId(fillerCharacters[0].id)}
              aria-label={`Cambiar a ${fillerCharacters[0].characterName}`}
              initial={{ opacity: 0, x: -24, rotate: -10, scale: 0.92 }}
              animate={{
                opacity: isHovered ? 0.25 : 0.48,
                x: 0,
                rotate: -6,
                scale: 1,
              }}
              exit={{ opacity: 0, x: 28, rotate: 0, scale: 0.92 }}
              whileHover={{ scale: 1.05, y: -4, opacity: 0.92 }}
              whileTap={{ scale: 0.96 }}
              transition={{ type: 'spring', stiffness: 220, damping: 24 }}
              className="group pointer-events-auto relative h-52 w-32 cursor-pointer overflow-hidden rounded-2xl border border-white/10 bg-zinc-900/85 shadow-2xl transition-colors duration-300 hover:border-white/30 sm:h-72 sm:w-44"
            >
              <img
                src={fillerCharacters[0].characterImage}
                alt={fillerCharacters[0].characterName}
                className="h-full w-full object-contain object-bottom pt-3 grayscale transition-all duration-300 group-hover:grayscale-0"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#09090b] via-transparent to-transparent" />
              <span className="pointer-events-none absolute bottom-2.5 left-3 font-mono text-[10px] tracking-wider text-zinc-400 transition-colors group-hover:text-zinc-100">
                {fillerCharacters[0].characterName}
              </span>
            </motion.button>
          </AnimatePresence>

          <AnimatePresence mode="wait">
            <motion.button
              key={`right-${fillerCharacters[1].id}`}
              type="button"
              onClick={() => setAuraId(fillerCharacters[1].id)}
              aria-label={`Cambiar a ${fillerCharacters[1].characterName}`}
              initial={{ opacity: 0, x: 24, rotate: 10, scale: 0.92 }}
              animate={{
                opacity: isHovered ? 0.25 : 0.48,
                x: 0,
                rotate: 6,
                scale: 1,
              }}
              exit={{ opacity: 0, x: -28, rotate: 0, scale: 0.92 }}
              whileHover={{ scale: 1.05, y: -4, opacity: 0.92 }}
              whileTap={{ scale: 0.96 }}
              transition={{ type: 'spring', stiffness: 220, damping: 24 }}
              className="group pointer-events-auto relative h-52 w-32 cursor-pointer overflow-hidden rounded-2xl border border-white/10 bg-zinc-900/85 shadow-2xl transition-colors duration-300 hover:border-white/30 sm:h-72 sm:w-44"
            >
              <img
                src={fillerCharacters[1].characterImage}
                alt={fillerCharacters[1].characterName}
                className="h-full w-full object-contain object-bottom pt-3 grayscale transition-all duration-300 group-hover:grayscale-0"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#09090b] via-transparent to-transparent" />
              <span className="pointer-events-none absolute bottom-2.5 right-3 font-mono text-[10px] tracking-wider text-zinc-400 transition-colors group-hover:text-zinc-100">
                {fillerCharacters[1].characterName}
              </span>
            </motion.button>
          </AnimatePresence>
        </div>
      )}

      {/* Cuadro central: la foto de Maycol permanece fija ahí; solo cambia la capa de personaje */}
      <motion.div
        onMouseEnter={() => setIsHovered(true)}
        onMouseMove={handlePointerMove}
        onMouseLeave={handlePointerLeave}
        style={{
          rotateX,
          rotateY,
          transformStyle: 'preserve-3d',
        }}
        className={`relative z-20 overflow-hidden rounded-2xl border border-white/15 bg-gradient-to-b from-zinc-900/90 to-[#09090b] shadow-2xl transition-colors duration-300 hover:border-white/30 ${
          compact ? 'h-full w-full' : 'h-[320px] w-[240px] sm:h-[420px] sm:w-[310px]'
        }`}
      >
        {/* Foto fija de Maycol */}
        <img
          src={mainPhoto}
          alt="Maycol Sacari"
          className={`absolute inset-0 h-full w-full object-contain object-bottom px-2 pt-4 transition-all duration-500 ${
            isHovered ? 'scale-105 opacity-0' : 'scale-100 opacity-100'
          }`}
        />

        {/* Capa de personaje con transición suave al cambiar entre Okarun, Spider-Man y Denji */}
        <AnimatePresence mode="wait">
          <motion.img
            key={`center-char-${activeCharacter.id}-${activeCharacterImage}`}
            src={activeCharacterImage}
            alt={activeCharacter.characterName}
            initial={{ opacity: 0, scale: 1.04 }}
            animate={{
              opacity: isHovered ? 1 : 0,
              scale: isHovered ? 1 : 1.04,
            }}
            exit={{ opacity: 0, scale: 0.97 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-0 h-full w-full object-contain object-bottom px-2 pt-4"
          />
        </AnimatePresence>

        {/* Gradiente inferior sutil para legibilidad */}
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, transparent 60%, rgba(9,9,11,0.88) 100%)',
          }}
        />

        {/* Nombre formal discreto en la base */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 p-4">
          <span className="block font-mono text-[10px] uppercase tracking-[0.18em] text-zinc-400">
            {isHovered ? activeCharacter.series : 'Desarrollador'}
          </span>
          <p className="mt-0.5 font-display text-sm font-semibold text-zinc-100 sm:text-base">
            {isHovered ? activeCharacter.characterName : PROFILE.name}
          </p>
        </div>
      </motion.div>
    </div>
  );
}

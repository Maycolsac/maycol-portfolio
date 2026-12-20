import React from 'react';
import { motion, useScroll, useSpring, useTransform, useVelocity } from 'framer-motion';
import { useAura } from '../context/AuraContext';

/**
 * Fondo atmosférico neutro con textura sutil y líneas reactivas al scroll.
 */
export default function AuraBackground() {
  const { theme } = useAura();
  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(scrollVelocity, { damping: 45, stiffness: 300 });

  const speedOpacity = useTransform(smoothVelocity, [-2400, 0, 2400], [0.22, 0.02, 0.22]);
  const orbShiftY = useTransform(scrollY, [0, 3000], [0, -150]);

  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden="true">
      {/* Rejilla técnica minimalista */}
      <div className="bg-anime-grid absolute inset-0 opacity-70" />

      {/* Puntos sutiles */}
      <div className="bg-halftone absolute inset-0 opacity-30" />

      {/* Estelas sutiles al hacer scroll */}
      <motion.div
        style={{ opacity: speedOpacity }}
        className="bg-speed-lines absolute inset-0"
      />

      {/* Iluminación ambiental neutra */}
      <motion.div
        style={{
          y: orbShiftY,
          background: `radial-gradient(circle, ${theme.glow} 0%, transparent 70%)`,
        }}
        className="absolute -left-32 -top-32 h-[520px] w-[520px] rounded-full opacity-55 blur-3xl transition-colors duration-700"
      />
      <div
        style={{
          background: `radial-gradient(circle, ${theme.secondaryGlow} 0%, transparent 70%)`,
        }}
        className="absolute -bottom-40 -right-32 h-[540px] w-[540px] rounded-full opacity-50 blur-3xl transition-colors duration-700"
      />

      {/* Viñeta oscura suave */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 50% 45%, transparent 35%, rgba(9, 9, 11, 0.86) 100%)',
        }}
      />
    </div>
  );
}

import React from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import AuraBackground from './components/AuraBackground';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import HeroSection from './components/HeroSection';
import Navbar from './components/Navbar';
import ProjectsSection from './components/ProjectsSection';
import SkillsSection from './components/SkillsSection';

export default function App() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <div className="relative min-h-screen bg-void text-zinc-200">
      {/* Barra superior discreta de progreso de scroll */}
      <motion.div
        style={{ scaleX }}
        className="fixed inset-x-0 top-0 z-[60] h-[2px] origin-left bg-zinc-300"
      />

      {/* Fondo neutro minimalista */}
      <AuraBackground />

      {/* Barra superior */}
      <Navbar />

      {/* Contenido Principal */}
      <main className="relative z-10">
        <HeroSection />
        <SkillsSection />
        <ProjectsSection />
        <ContactSection />
      </main>

      <Footer />
    </div>
  );
}

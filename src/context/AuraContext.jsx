import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { AURA_THEMES } from '../data/portfolioData';

const AuraContext = createContext(null);

const STORAGE_KEY = 'maycol_portfolio_aura_v2';

/**
 * Proveedor global de Tema/Personaje.
 * Okarun es el tema principal por defecto.
 */
export function AuraProvider({ children }) {
  const [auraId, setAuraId] = useState(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved && AURA_THEMES[saved]) return saved;
    } catch {
      // Ignorar si localStorage no está disponible
    }
    return 'okarun';
  });

  const theme = useMemo(() => AURA_THEMES[auraId] || AURA_THEMES.okarun, [auraId]);

  useEffect(() => {
    const root = document.documentElement;
    root.style.setProperty('--aura-primary', theme.primary);
    root.style.setProperty('--aura-secondary', theme.secondary);
    root.style.setProperty('--aura-glow', theme.glow);
    root.style.setProperty('--aura-secondary-glow', theme.secondaryGlow);
    root.style.setProperty('--aura-surface-tint', theme.surfaceTint);
    root.style.setProperty('--aura-border-accent', theme.borderAccent);
    root.dataset.aura = theme.id;

    try {
      window.localStorage.setItem(STORAGE_KEY, theme.id);
    } catch {
      // Ignorar si localStorage está bloqueado
    }
  }, [theme]);

  const value = useMemo(
    () => ({
      auraId: theme.id,
      theme,
      themes: Object.values(AURA_THEMES),
      setAuraId,
    }),
    [theme]
  );

  return <AuraContext.Provider value={value}>{children}</AuraContext.Provider>;
}

export function useAura() {
  const ctx = useContext(AuraContext);
  if (!ctx) {
    throw new Error('useAura debe utilizarse dentro de <AuraProvider>');
  }
  return ctx;
}

import React, { Component, Suspense, lazy, useEffect, useState } from 'react';
import { Box } from 'lucide-react';
import { useAura } from '../context/AuraContext';
import InteractivePortraitCard from './InteractivePortraitCard';

// Carga diferida del runtime 3D de Spline para mantener el bundle inicial ligero
const LazySpline = lazy(() => import('@splinetool/react-spline'));

class SplineErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidUpdate(prevProps) {
    if (prevProps.sceneUrl !== this.props.sceneUrl && this.state.hasError) {
      this.setState({ hasError: false });
    }
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

function AnimeSplineLoader({ theme }) {
  return (
    <div className="flex h-full w-full flex-col items-center justify-center gap-4 bg-[#0d0d10]/95 p-6">
      <div className="relative flex h-16 w-16 items-center justify-center">
        <div
          className="absolute inset-0 animate-spin rounded-full border-2 border-transparent"
          style={{
            borderTopColor: theme.primary,
            borderRightColor: theme.secondary,
          }}
        />
        <Box className="h-6 w-6 text-zinc-300" />
      </div>
      <div className="text-center">
        <p className="font-mono text-xs font-medium tracking-[0.2em] text-zinc-200">
          CARGANDO ESCENA 3D
        </p>
        <p className="mt-1 font-mono text-[11px] text-zinc-500">
          {theme.name}
        </p>
      </div>
    </div>
  );
}

/**
 * Contenedor responsivo para escenas de Spline (@splinetool/react-spline).
 * Si no hay URL `.splinecode` configurada, muestra el retrato interactivo
 * de Maycol con revelación del personaje al pasar el cursor.
 */
export default function SplineScene({
  sceneUrl = '',
  className = '',
  compact = false,
}) {
  const { theme } = useAura();
  const [isLoaded, setIsLoaded] = useState(false);

  const hasValidScene = typeof sceneUrl === 'string' && sceneUrl.trim().length > 0;

  useEffect(() => {
    setIsLoaded(false);
  }, [sceneUrl]);

  const fallbackUI = <InteractivePortraitCard compact={compact} showFiller={!compact} />;

  if (!hasValidScene) {
    return <div className={`h-full w-full ${className}`}>{fallbackUI}</div>;
  }

  return (
    <div
      className={`relative h-full w-full overflow-hidden rounded-3xl border border-white/10 bg-[#0d0d10] ${className}`}
    >
      <SplineErrorBoundary sceneUrl={sceneUrl} fallback={fallbackUI}>
        {!isLoaded && (
          <div className="absolute inset-0 z-20">
            <AnimeSplineLoader theme={theme} />
          </div>
        )}
        <Suspense fallback={<AnimeSplineLoader theme={theme} />}>
          <LazySpline
            scene={sceneUrl}
            onLoad={() => setIsLoaded(true)}
            className="h-full w-full"
          />
        </Suspense>
      </SplineErrorBoundary>
    </div>
  );
}

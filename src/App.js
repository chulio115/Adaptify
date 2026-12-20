import { lazy, Suspense, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import LandingPage from './components/LandingPage';
import MatrixTransition from './components/MatrixTransition';

// Lazy load legal pages for better initial bundle size
const Impressum = lazy(() => import('./pages/Impressum'));
const Datenschutz = lazy(() => import('./pages/Datenschutz'));
// AGB vorübergehend offline, bis ein Anwalt sie geprüft hat (src/pages/AGB.jsx bleibt erhalten)
const UeberUns = lazy(() => import('./pages/UeberUns'));
const Projekte = lazy(() => import('./pages/Projekte'));

// Loading fallback component
const PageLoader = () => (
  <div className="min-h-screen bg-ink flex items-center justify-center">
    <div className="w-8 h-8 border-2 border-brand border-t-transparent rounded-full animate-spin" />
  </div>
);

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

/**
 * Main App Component
 * Uses BrowserRouter for Netlify (clean URLs without #)
 * Netlify handles SPA routing via netlify.toml redirects
 * Legal pages are lazy loaded for performance
 */
function App() {
  return (
    <ThemeProvider>
      <Router>
        <ScrollToTop />
        {/* Kurzer Matrix-Regen beim Theme-Wechsel */}
        <MatrixTransition />
        
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/impressum" element={
            <Suspense fallback={<PageLoader />}>
              <Impressum />
            </Suspense>
          } />
          <Route path="/datenschutz" element={
            <Suspense fallback={<PageLoader />}>
              <Datenschutz />
            </Suspense>
          } />
          {/* AGB offline bis zur anwaltlichen Prüfung */}
          <Route path="/agb" element={<Navigate to="/" replace />} />
          <Route path="/projekte" element={
            <Suspense fallback={<PageLoader />}>
              <Projekte />
            </Suspense>
          } />
          <Route path="/ueber-uns" element={
            <Suspense fallback={<PageLoader />}>
              <UeberUns />
            </Suspense>
          } />
        </Routes>
      </Router>
    </ThemeProvider>
  );
}

export default App;

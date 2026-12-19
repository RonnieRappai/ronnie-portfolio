import { Suspense, lazy, useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { ThemeProvider } from './components/ThemeContext';
import ScrollToTop from './components/ScrollToTop';
import { PageSkeletonFallback } from './components/SkeletonUI';
import HomePage from './pages/HomePage';

const AboutPage = lazy(() => import('./pages/AboutPage'));
const WorkPage = lazy(() => import('./pages/WorkPage'));
const DeshKeyboardPage = lazy(() => import('./pages/DeshKeyboardPage'));
const SamsgecPage = lazy(() => import('./pages/SamsgecPage'));
const ContactPage = lazy(() => import('./pages/ContactPage'));

export default function App() {
  useEffect(() => {
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, []);

  return (
    <ThemeProvider>
      <BrowserRouter>
        <ScrollToTop />
        <Suspense fallback={<PageSkeletonFallback />}>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/work" element={<WorkPage />} />
            <Route path="/work/desh-keyboard" element={<DeshKeyboardPage />} />
            <Route path="/work/samsgec" element={<SamsgecPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/guestbook" element={<Navigate to="/#guestbook" replace />} />
            <Route path="/classmate" element={<Navigate to="/work/desh-keyboard" replace />} />
            <Route path="/enigma" element={<Navigate to="/work/samsgec" replace />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Suspense>
      </BrowserRouter>
    </ThemeProvider>
  );
}

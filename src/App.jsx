import { useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { ThemeProvider } from './components/ThemeContext';
import ScrollToTop from './components/ScrollToTop';
import HomePage from './pages/HomePage';
import WorkPage from './pages/WorkPage';
import DeshKeyboardPage from './pages/DeshKeyboardPage';
import SamsgecPage from './pages/SamsgecPage';
import AboutPage from './pages/AboutPage';
import ServicesPage from './pages/ServicesPage';
import JournalPage from './pages/JournalPage';
import GraphicDesignPage from './pages/GraphicDesignPage';
import ContactPage from './pages/ContactPage';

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
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/work" element={<WorkPage />} />
          <Route path="/work/desh-keyboard" element={<DeshKeyboardPage />} />
          <Route path="/work/samsgec" element={<SamsgecPage />} />
          <Route path="/services" element={<ServicesPage />} />
          <Route path="/journal" element={<JournalPage />} />
          <Route path="/graphicdesign" element={<GraphicDesignPage />} />
          <Route path="/playground" element={<GraphicDesignPage />} />
          <Route path="/guestbook" element={<Navigate to="/#guestbook" replace />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/classmate" element={<Navigate to="/work/desh-keyboard" replace />} />
          <Route path="/enigma" element={<Navigate to="/work/samsgec" replace />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </ThemeProvider>
  );
}

import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Hero from './components/Hero';
import Slider from './components/Slider';
import Faculty from './components/Faculty';
import StudentFeedback from './components/StudentFeedback';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ChatPage from './components/ChatPage';
import ThankYouPage from './components/ThankYouPage';
import { DarkModeProvider } from './contexts/DarkModeContext';
import FloatingButtons from './components/FloatingButtons';

function HomePage() {
  return (
    <>
      <Header />
      <Hero />
      <Slider />
      <Faculty />
      <StudentFeedback />
      <Contact />
      <Footer />
      <FloatingButtons />
    </>
  );
}

function App() {
  // Scroll to top on page load/reload
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <DarkModeProvider>
      <Router>
        <div className="min-h-screen bg-white dark:bg-gray-900 transition-colors duration-300">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/chat" element={<ChatPage />} />
            <Route path="/thank-you" element={<ThankYouPage />} />
          </Routes>
        </div>
      </Router>
    </DarkModeProvider>
  );
}

export default App;
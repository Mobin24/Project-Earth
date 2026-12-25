import { useEffect } from 'react';
import { HashRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import SponsorTicker from './components/SponsorTicker';
import Footer from './components/Footer';
import Home from './pages/Home';
import About from './pages/About';
import Events from './pages/Events';
import GetInvolved from './pages/GetInvolved';
import { scrollToId } from './lib/scroll';

// Go to the linked section, or to the top of a new page
function ScrollManager() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (!hash || !scrollToId(hash.slice(1))) window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname, hash]);

  return null;
}

export default function App() {
  return (
    <Router>
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/events" element={<Events />} />
          <Route path="/get-involved" element={<GetInvolved />} />
        </Routes>
      </main>
      <SponsorTicker />
      <Footer />
      <ScrollManager />
    </Router>
  );
}

import { lazy, Suspense, useEffect } from 'react';
import { HashRouter as Router, Outlet, Routes, Route, useLocation } from 'react-router-dom';
import ContentProvider from './components/ContentProvider';
import Navbar from './components/Navbar';
import SponsorTicker from './components/SponsorTicker';
import Footer from './components/Footer';
import Assistant from './components/Assistant';
import Home from './pages/Home';
import About from './pages/About';
import Events from './pages/Events';
import GetInvolved from './pages/GetInvolved';
import { scrollToId } from './lib/scroll';

// Loaded only when someone opens /admin, so visitors do not download it
const Admin = lazy(() => import('./admin/Admin'));

// Go to the linked section, or to the top of a new page
function ScrollManager() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (!hash || !scrollToId(hash.slice(1))) window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname, hash]);

  return null;
}

function Site() {
  return (
    <ContentProvider>
      <Navbar />
      <main>
        <Outlet />
      </main>
      <SponsorTicker />
      <Footer />
      <Assistant />
      <ScrollManager />
    </ContentProvider>
  );
}

export default function App() {
  return (
    <Router>
      <Routes>
        <Route element={<Site />}>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/events" element={<Events />} />
          <Route path="/get-involved" element={<GetInvolved />} />
        </Route>
        <Route path="/admin/*" element={<Suspense fallback={null}><Admin /><ScrollManager /></Suspense>} />
      </Routes>
    </Router>
  );
}

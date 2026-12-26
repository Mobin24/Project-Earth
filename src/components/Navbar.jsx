import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { navigationItems } from '../data/navigation';
import { useContent } from '../lib/content';
import { scrollToId } from '../lib/scroll';

export default function Navbar() {
  const location = useLocation();
  const { logos } = useContent().pages;
  const [scrolled, setScrolled] = useState(false);
  const [section, setSection] = useState(null);
  // The menu belongs to the page it was opened on, so following a link closes it
  const [openOn, setOpenOn] = useState(null);
  const open = openOn === location.key;
  const isHome = location.pathname === '/';

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Highlight the home page section currently in view
  useEffect(() => {
    if (!isHome) return undefined;
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((entry) => {
        if (entry.isIntersecting) setSection(entry.target.id);
      }),
      { rootMargin: '-45% 0px -50% 0px' },
    );
    document.querySelectorAll('main section[id]').forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [isHome]);

  useEffect(() => {
    document.documentElement.style.overflow = open ? 'hidden' : '';
    return () => { document.documentElement.style.overflow = ''; };
  }, [open]);

  const isActive = (item) =>
    isHome ? Boolean(item.sectionId) && item.sectionId === section : item.path === location.pathname;

  const onNavigate = (path) => {
    setOpenOn(null);
    if (isHome && path.startsWith('/#')) setTimeout(() => scrollToId(path.slice(2)));
    if (path === location.pathname) window.scrollTo({ top: 0 });
  };

  const solid = scrolled && !open;

  return (
    <header className={`fixed inset-x-0 top-0 z-40 transition-colors duration-300 ${open ? 'bg-forest' : solid ? 'border-b border-ink/10 bg-paper' : 'border-b border-transparent'}`}>
      <div className={`wrap flex h-[4.5rem] items-center justify-between ${solid ? '' : 'on-dark'}`}>
        <Link to="/" onClick={() => onNavigate('/')} aria-label="Earth's Ants, home">
          <img src={solid ? logos.dark : logos.light} alt="Earth's Ants" className="h-11 w-auto" />
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
          {navigationItems.map((item) => (
            <Link
              key={item.label}
              to={item.path}
              onClick={() => onNavigate(item.path)}
              aria-current={isActive(item) ? 'true' : undefined}
              className={`rounded-full px-4 py-2 text-[0.9375rem] font-medium transition-colors ${
                solid
                  ? isActive(item) ? 'bg-mist text-leaf' : 'text-ink hover:bg-mist'
                  : isActive(item) ? 'text-sprout' : 'text-white hover:text-sprout'
              }`}
            >
              {item.label}
            </Link>
          ))}
          <Link to="/get-involved" className={`btn ml-3 !py-2.5 ${solid ? 'btn-primary' : 'btn-sprout'}`}>
            Join us
          </Link>
        </nav>

        <button
          type="button"
          onClick={() => setOpenOn(open ? null : location.key)}
          aria-expanded={open}
          aria-label={open ? 'Close menu' : 'Open menu'}
          className={`-mr-2 grid h-11 w-11 place-items-center rounded-full lg:hidden ${solid ? 'text-ink' : 'text-white'}`}
        >
          {open ? <X size={26} /> : <Menu size={26} />}
        </button>
      </div>

      {open && (
        <nav aria-label="Main" className="on-dark flex h-[calc(100dvh-4.5rem)] flex-col overflow-y-auto bg-forest px-5 pb-8 pt-4 sm:px-8 lg:hidden">
          {navigationItems.map((item) => (
            <Link
              key={item.label}
              to={item.path}
              onClick={() => onNavigate(item.path)}
              className="border-b border-white/15 py-4 font-display text-3xl font-semibold text-white"
            >
              {item.label}
            </Link>
          ))}
          <Link to="/get-involved" onClick={() => setOpenOn(null)} className="btn btn-sprout mt-8 !py-4 text-lg">
            Join us
          </Link>
        </nav>
      )}
    </header>
  );
}

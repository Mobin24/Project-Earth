import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUp } from 'lucide-react';
import { organization } from '../data/organization';

const links = [
  { label: 'About', to: '/about' },
  { label: 'Mission and vision', to: '/about#mission-vision' },
  { label: 'Events', to: '/events' },
  { label: 'What our advisors say', to: '/#testimonials' },
  { label: 'Join us', to: '/get-involved' },
];

export default function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  // TODO: save the address once the database is connected
  const handleSubscribe = (e) => {
    e.preventDefault();
    setSubscribed(true);
    setEmail('');
  };

  return (
    <footer className="on-dark bg-forest pb-8 pt-16 text-white sm:pt-20">
      <div className="wrap">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <img src="/img/logo-light.webp" alt="Earth's Ants. Think, live and work like ants" loading="lazy" className="h-16 w-auto" />
            <p className="mt-6 leading-relaxed text-sage">
              {organization.location}<br />
              <a href={`tel:${organization.phone}`} className="hover:text-white">{organization.phone}</a><br />
              <a href={`mailto:${organization.email}`} className="hover:text-white">{organization.email}</a>
            </p>
          </div>
          <nav aria-label="Footer" className="lg:col-span-2">
            <h2 className="text-lg">Explore</h2>
            <ul className="mt-4 space-y-2.5">
              {links.map((link) => <li key={link.label}><Link to={link.to} className="text-sage hover:text-white">{link.label}</Link></li>)}
            </ul>
          </nav>
          <div className="lg:col-span-2">
            <h2 className="text-lg">Follow</h2>
            <ul className="mt-4 space-y-2.5">
              {organization.socials.map((social) => (
                <li key={social.name}><a href={social.url} target="_blank" rel="noopener noreferrer" className="text-sage hover:text-white">{social.name}</a></li>
              ))}
            </ul>
          </div>
          <div className="lg:col-span-4">
            <h2 className="text-lg">Get updates by email</h2>
            <form onSubmit={handleSubscribe} className="mt-4 flex gap-2">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => { setEmail(e.target.value); setSubscribed(false); }}
                autoComplete="email"
                placeholder="you@example.com"
                aria-label="Your email address"
                className="min-w-0 flex-1 rounded-full border border-white/25 bg-transparent px-5 py-3 text-base text-white placeholder:text-sage focus:border-sprout focus:outline-none"
              />
              <button type="submit" className="btn btn-sprout">Subscribe</button>
            </form>
            <p role="status" className="mt-3 min-h-6 text-sprout">{subscribed && 'Thanks for subscribing.'}</p>
          </div>
        </div>
        <div className="mt-14 flex flex-wrap items-center justify-between gap-4 border-t border-white/15 pt-6 text-sm text-sage">
          <p>© {new Date().getFullYear()} Earth&apos;s Ants</p>
          <button type="button" onClick={() => window.scrollTo({ top: 0 })} className="inline-flex items-center gap-1.5 py-2 hover:text-white"><ArrowUp size={16} /> Back to top</button>
        </div>
      </div>
    </footer>
  );
}

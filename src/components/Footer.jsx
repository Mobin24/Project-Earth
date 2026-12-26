import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUp } from 'lucide-react';
import { useContent } from '../lib/content';
import { submitForm } from '../lib/forms';
import TrapField from './TrapField';

const links = [
  { label: 'About', to: '/about' },
  { label: 'Mission and vision', to: '/about#mission-vision' },
  { label: 'Events', to: '/events' },
  { label: 'What our advisors say', to: '/#testimonials' },
  { label: 'Join us', to: '/get-involved' },
];

const networks = [['Facebook', 'facebook'], ['Instagram', 'instagram'], ['LinkedIn', 'linkedin'], ['YouTube', 'youtube']];

export default function Footer() {
  const { settings, pages } = useContent();
  const [state, setState] = useState({ step: 'ready' });

  const handleSubscribe = async (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    setState({ step: 'sending' });
    const error = await submitForm('subscriber', Object.fromEntries(new FormData(form)));
    if (!error) form.reset();
    setState(error ? { step: 'ready', error } : { step: 'sent' });
  };

  return (
    <footer className="on-dark bg-forest pb-36 pt-16 text-white sm:pb-40 sm:pt-20">
      <div className="wrap">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <img src={pages.logos.light} alt="Earth's Ants. Think, live and work like ants" loading="lazy" className="h-16 w-auto" />
            <p className="mt-6 leading-relaxed text-sage">
              {settings.location}<br />
              <a href={`tel:${settings.phone}`} className="hover:text-white">{settings.phone}</a><br />
              <a href={`mailto:${settings.email}`} className="hover:text-white">{settings.email}</a>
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
              {networks.filter(([, key]) => settings[key]).map(([name, key]) => (
                <li key={key}><a href={settings[key]} target="_blank" rel="noopener noreferrer" className="text-sage hover:text-white">{name}</a></li>
              ))}
            </ul>
          </div>
          <div className="lg:col-span-4">
            <h2 className="text-lg">Get updates by email</h2>
            <form onSubmit={handleSubscribe} className="mt-4 flex gap-2">
              <input
                type="email"
                name="email"
                required
                maxLength={320}
                onChange={() => { if (state.step !== 'sending') setState({ step: 'ready' }); }}
                autoComplete="email"
                placeholder="you@example.com"
                aria-label="Your email address"
                className="min-w-0 flex-1 rounded-full border border-white/25 bg-transparent px-5 py-3 text-base text-white placeholder:text-sage focus:border-sprout focus:outline-none"
              />
              <TrapField />
              <button type="submit" disabled={state.step === 'sending'} className="btn btn-sprout disabled:opacity-60">{state.step === 'sending' ? 'Sending…' : 'Subscribe'}</button>
            </form>
            <p role="status" className="mt-3 min-h-6 text-sprout">{state.error ?? (state.step === 'sent' && 'Thanks for subscribing.')}</p>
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

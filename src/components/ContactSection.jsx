import { useState } from 'react';
import { Check, Mail, MapPin, Phone } from 'lucide-react';
import { useContent } from '../lib/content';
import { submitForm } from '../lib/forms';
import TrapField from './TrapField';

export default function ContactSection() {
  const { settings } = useContent();
  const [state, setState] = useState({ step: 'ready' });

  const handleSubmit = async (e) => {
    e.preventDefault();
    const entry = Object.fromEntries(new FormData(e.currentTarget));
    setState({ step: 'sending' });
    const error = await submitForm('message', entry);
    setState(error ? { step: 'ready', error } : { step: 'sent' });
  };

  return (
    <section id="contact" className="bg-mist py-20 sm:py-28">
      <div className="wrap grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <h2 className="text-4xl leading-[1.05] sm:text-5xl">Talk to us</h2>
          <p className="mt-5 max-w-md text-lg leading-relaxed text-ink-soft">
            Ask about academic collaborations, field programs, sponsorship or joining the team.
          </p>
          <ul className="mt-8 space-y-4 text-lg">
            <li><a href={`mailto:${settings.email}`} className="inline-flex items-center gap-3 font-medium hover:text-leaf"><Mail size={20} className="text-leaf" />{settings.email}</a></li>
            <li><a href={`tel:${settings.phone}`} className="inline-flex items-center gap-3 font-medium hover:text-leaf"><Phone size={20} className="text-leaf" />{settings.phone}</a></li>
            <li className="flex items-center gap-3 font-medium"><MapPin size={20} className="text-leaf" />{settings.location}</li>
          </ul>
        </div>

        {state.step === 'sent' ? (
          <div role="status" className="rounded-2xl bg-white p-6 sm:p-10 lg:col-span-7">
            <span className="grid h-14 w-14 place-items-center rounded-full bg-sprout text-forest"><Check size={28} /></span>
            <h3 className="mt-6 text-3xl">Message sent</h3>
            <p className="mt-3 max-w-md text-lg leading-relaxed text-ink-soft">Thank you for writing to us. We will reply by email.</p>
            <button type="button" onClick={() => setState({ step: 'ready' })} className="link mt-6">Send another message</button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="grid gap-5 rounded-2xl bg-white p-6 sm:grid-cols-2 sm:p-10 lg:col-span-7">
            <div>
              <label htmlFor="contact-name" className="label">Full name</label>
              <input id="contact-name" name="name" maxLength={200} type="text" autoComplete="name" required className="field" />
            </div>
            <div>
              <label htmlFor="contact-email" className="label">Email</label>
              <input id="contact-email" name="email" maxLength={320} type="email" autoComplete="email" required className="field" />
            </div>
            <div className="sm:col-span-2">
              <label htmlFor="contact-topic" className="label">Topic</label>
              <select id="contact-topic" name="topic" className="field">
                <option>General inquiry</option>
                <option>Scientific partnerships</option>
                <option>Recruitment support</option>
                <option>Sponsorships and donations</option>
              </select>
            </div>
            <div className="sm:col-span-2">
              <label htmlFor="contact-message" className="label">Message</label>
              <textarea id="contact-message" name="message" maxLength={5000} rows={5} required className="field resize-y" />
            </div>
            <TrapField />
            {state.error && <p role="alert" className="rounded-xl bg-red-50 px-4 py-3 text-red-800 sm:col-span-2">{state.error}</p>}
            <button type="submit" disabled={state.step === 'sending'} className="btn btn-primary !py-3.5 disabled:opacity-60 sm:col-span-2 sm:justify-self-start">
              {state.step === 'sending' ? 'Sending…' : 'Send message'}
            </button>
          </form>
        )}
      </div>
    </section>
  );
}

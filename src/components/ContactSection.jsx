import { Mail, MapPin, Phone } from 'lucide-react';
import { organization } from '../data/organization';

export default function ContactSection() {
  return (
    <section id="contact" className="bg-mist py-20 sm:py-28">
      <div className="wrap grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <h2 className="text-4xl leading-[1.05] sm:text-5xl">Talk to us</h2>
          <p className="mt-5 max-w-md text-lg leading-relaxed text-ink-soft">
            Ask about academic collaborations, field programs, sponsorship or joining the team.
          </p>
          <ul className="mt-8 space-y-4 text-lg">
            <li><a href={`mailto:${organization.email}`} className="inline-flex items-center gap-3 font-medium hover:text-leaf"><Mail size={20} className="text-leaf" />{organization.email}</a></li>
            <li><a href={`tel:${organization.phone}`} className="inline-flex items-center gap-3 font-medium hover:text-leaf"><Phone size={20} className="text-leaf" />{organization.phone}</a></li>
            <li className="flex items-center gap-3 font-medium"><MapPin size={20} className="text-leaf" />{organization.location}</li>
          </ul>
        </div>

        {/* TODO: save messages once the database is connected */}
        <form className="grid gap-5 rounded-2xl bg-white p-6 sm:grid-cols-2 sm:p-10 lg:col-span-7">
          <div>
            <label htmlFor="contact-name" className="label">Full name</label>
            <input id="contact-name" type="text" autoComplete="name" required className="field" />
          </div>
          <div>
            <label htmlFor="contact-email" className="label">Email</label>
            <input id="contact-email" type="email" autoComplete="email" required className="field" />
          </div>
          <div className="sm:col-span-2">
            <label htmlFor="contact-topic" className="label">Topic</label>
            <select id="contact-topic" className="field">
              <option>General inquiry</option>
              <option>Scientific partnerships</option>
              <option>Recruitment support</option>
              <option>Sponsorships and donations</option>
            </select>
          </div>
          <div className="sm:col-span-2">
            <label htmlFor="contact-message" className="label">Message</label>
            <textarea id="contact-message" rows={5} required className="field resize-y" />
          </div>
          <button type="submit" className="btn btn-primary !py-3.5 sm:col-span-2 sm:justify-self-start">Send message</button>
        </form>
      </div>
    </section>
  );
}

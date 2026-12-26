import { useState } from 'react';
import { Mail } from 'lucide-react';
import { useContent } from '../lib/content';
import SectionHeading from './SectionHeading';
import Img from './Img';

const tabs = [
  { id: 'advisory', label: 'Advisory board' },
  { id: 'executive', label: 'Executive council' },
  { id: 'departments', label: 'Departments' },
];

function LinkedInIcon() {
  return (
    <svg className="h-[1.125rem] w-[1.125rem] fill-current" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
    </svg>
  );
}

function InstagramIcon() {
  return (
    <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.2" cy="6.8" r="0.6" fill="currentColor" />
    </svg>
  );
}

function Socials({ member }) {
  const { linkedin, instagram, email } = member;
  const links = [
    linkedin && { href: linkedin, label: 'LinkedIn', icon: <LinkedInIcon /> },
    instagram && { href: instagram, label: 'Instagram', icon: <InstagramIcon /> },
    email && { href: `mailto:${email}`, label: 'Email', icon: <Mail size={20} /> },
  ].filter(Boolean);
  if (!links.length) return null;

  return (
    <div className="-ml-2.5 mt-2 flex">
      {links.map(({ href, label, icon }) => (
        <a
          key={label}
          href={href}
          aria-label={`${member.name}, ${label}`}
          {...(href.startsWith('http') && { target: '_blank', rel: 'noopener noreferrer' })}
          className="grid h-10 w-10 place-items-center rounded-full text-ink-soft hover:bg-white hover:text-leaf"
        >
          {icon}
        </a>
      ))}
    </div>
  );
}

function Bio({ text }) {
  const [open, setOpen] = useState(false);
  const long = text.length > 130;
  return (
    <div className="mt-3 text-[0.9375rem] leading-relaxed text-ink-soft">
      <p className={long && !open ? 'line-clamp-3' : ''}>{text}</p>
      {long && (
        <button type="button" onClick={() => setOpen(!open)} aria-expanded={open} className="mt-1 py-1 font-semibold text-leaf hover:underline">
          {open ? 'Show less' : 'Read more'}
        </button>
      )}
    </div>
  );
}

export default function LeadershipSection() {
  const { team } = useContent();
  const [chosen, setTab] = useState(null);
  const filled = tabs.filter(({ id }) => team.some((member) => member.section === id));
  const tab = chosen ?? filled[0]?.id;

  if (!tab) return null;

  return (
    <section id="leadership" className="bg-mist py-20 sm:py-28">
      <div className="wrap">
        <SectionHeading
          title="The people behind it"
          action={
            <div className="flex flex-wrap gap-2">
              {filled.map(({ id, label }) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => setTab(id)}
                  aria-pressed={tab === id}
                  className={`rounded-full px-5 py-2.5 text-[0.9375rem] font-semibold transition-colors ${tab === id ? 'bg-forest text-white' : 'bg-white text-ink hover:text-leaf'}`}
                >
                  {label}
                </button>
              ))}
            </div>
          }
        />
        <ul className="grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 lg:grid-cols-4">
          {team.filter((member) => member.section === tab).map((member) => (
            <li key={member.id}>
              <Img
                src={member.image}
                alt={tab === 'departments' ? '' : member.name}
                sizes="(min-width: 1024px) 290px, 50vw"
                className={`w-full rounded-2xl bg-white object-cover object-top ${tab === 'departments' ? 'aspect-square' : 'aspect-[4/5]'}`}
              />
              <h3 className="mt-4 text-lg leading-snug sm:text-xl">{member.name}</h3>
              <p className="mt-1 text-[0.9375rem] font-medium leading-snug text-leaf">{member.job_title}</p>
              {member.bio && <Bio text={member.bio} />}
              <Socials member={member} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

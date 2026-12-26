import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Check } from 'lucide-react';
import PageHeader from '../components/PageHeader';
import TrapField from '../components/TrapField';
import { submitForm } from '../lib/forms';

const tabs = [
  { id: 'member', label: 'Member', title: 'Become a member' },
  { id: 'volunteer', label: 'Volunteer', title: 'Volunteer with us' },
  { id: 'sponsor', label: 'Sponsor', title: 'Sponsor the mission' },
];

const volunteerAreas = ['Climate Education & Outreach', 'Research & Publications', 'Community Sustainability', 'Creative Media & Design', 'Events & Operations', 'Partnership Support', 'Global Youth Network'];
const organizationTypes = ['University / Educational Institution', 'Corporate', 'NGO/NPO', 'Research Organization', 'Government / Public Institution', 'Media Organization'];

const emptyForm = {
  name: '',
  email: '',
  phone: '',
  notes: '',
  affiliation: '',
  volunteerType: volunteerAreas[0],
  sponsorType: organizationTypes[0],
};

export default function GetInvolved() {
  const [params, setParams] = useSearchParams();
  const active = tabs.find((tab) => tab.id === params.get('tab')) || tabs[0];
  const [state, setState] = useState({ step: 'ready' });
  const [form, setForm] = useState(emptyForm);

  const field = (name) => ({
    id: `join-${name}`,
    name,
    value: form[name],
    onChange: (e) => setForm((prev) => ({ ...prev, [name]: e.target.value })),
    className: 'field',
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    const { name, email, phone, notes, affiliation, volunteerType, sponsorType } = form;
    const website = new FormData(e.currentTarget).get('website');
    setState({ step: 'sending' });
    const error = await submitForm(active.id, {
      name,
      email,
      phone,
      notes,
      website,
      ...(active.id === 'member' && { affiliation }),
      ...(active.id === 'volunteer' && { interest: volunteerType }),
      ...(active.id === 'sponsor' && { interest: sponsorType }),
    });
    setState(error ? { step: 'ready', error } : { step: 'sent' });
    if (!error) setForm(emptyForm);
  };

  return (
    <>
      <PageHeader
        title="Be part of the movement"
        text="Whether you are a student, researcher, professional, organization or sustainability enthusiast, there is a place for you in our growing network of changemakers."
      />
      <section id="join-colony" className="bg-mist py-16 sm:py-24">
        <div className="wrap grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="flex flex-wrap gap-2 self-start lg:sticky lg:top-28 lg:col-span-4 lg:flex-col">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                type="button"
                disabled={state.step === 'sending'}
                onClick={() => { setParams({ tab: tab.id }, { replace: true }); setState({ step: 'ready' }); }}
                aria-pressed={tab === active}
                className={`rounded-full px-5 py-2.5 text-left font-semibold transition-colors lg:rounded-2xl lg:px-6 lg:py-5 lg:font-display lg:text-2xl ${tab === active ? 'bg-forest text-white' : 'bg-white text-ink hover:text-leaf'}`}
              >
                <span className="lg:hidden">{tab.label}</span>
                <span className="hidden lg:inline">{tab.title}</span>
              </button>
            ))}
          </div>

          <div className="rounded-2xl bg-white p-6 sm:p-10 lg:col-span-8">
            {state.step === 'sent' ? (
              <div role="status" className="py-12">
                <span className="grid h-14 w-14 place-items-center rounded-full bg-sprout text-forest"><Check size={28} /></span>
                <h2 className="mt-6 text-3xl">Thank you for applying</h2>
                <p className="mt-3 max-w-md text-lg leading-relaxed text-ink-soft">Our team will contact you within 2 business days.</p>
                <button type="button" onClick={() => setState({ step: 'ready' })} className="link mt-6">Send another application</button>
              </div>
            ) : (
              <form onSubmit={handleSubmit}>
                <h2 className="text-3xl sm:text-4xl">{active.title}</h2>
                <div className="mt-8 grid gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="join-name" className="label">Full name</label>
                    <input type="text" autoComplete="name" required maxLength={200} {...field('name')} />
                  </div>
                  <div>
                    <label htmlFor="join-email" className="label">Email</label>
                    <input type="email" autoComplete="email" required maxLength={320} {...field('email')} />
                  </div>
                  <div>
                    <label htmlFor="join-phone" className="label">Phone (optional)</label>
                    <input type="tel" autoComplete="tel" placeholder="+880" maxLength={50} {...field('phone')} />
                  </div>
                  {active.id === 'member' && (
                    <div>
                      <label htmlFor="join-affiliation" className="label">University or workplace (optional)</label>
                      <input type="text" autoComplete="organization" maxLength={300} {...field('affiliation')} />
                    </div>
                  )}
                  {active.id === 'volunteer' && (
                    <div>
                      <label htmlFor="join-volunteerType" className="label">Area of interest</label>
                      <select {...field('volunteerType')}>{volunteerAreas.map((area) => <option key={area}>{area}</option>)}</select>
                    </div>
                  )}
                  {active.id === 'sponsor' && (
                    <div>
                      <label htmlFor="join-sponsorType" className="label">Organization type</label>
                      <select {...field('sponsorType')}>{organizationTypes.map((type) => <option key={type}>{type}</option>)}</select>
                    </div>
                  )}
                  <div className="sm:col-span-2">
                    <label htmlFor="join-notes" className="label">{active.id === 'sponsor' ? 'About your organization (optional)' : 'Why do you want to join? (optional)'}</label>
                    <textarea rows={5} maxLength={5000} {...field('notes')} />
                  </div>
                </div>
                <TrapField />
                {state.error && <p role="alert" className="mt-6 rounded-xl bg-red-50 px-4 py-3 text-red-800">{state.error}</p>}
                <button type="submit" disabled={state.step === 'sending'} className="btn btn-primary mt-8 !py-3.5 disabled:opacity-60">
                  {state.step === 'sending' ? 'Sending…' : 'Send application'}
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </>
  );
}

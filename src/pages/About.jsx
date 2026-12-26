import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { useContent } from '../lib/content';
import PageHeader from '../components/PageHeader';
import ImpactStats from '../components/ImpactStats';
import Img from '../components/Img';
import RichText from '../components/RichText';

export default function About() {
  const { about } = useContent().pages;

  return (
    <>
      <PageHeader title={about.title} text={about.text} />

      <section id="who-we-are" className="py-20 sm:py-28">
        <div className="wrap grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <Img src={about.image} alt="Earth's Ants members" sizes="(min-width: 1024px) 580px, 100vw" className="aspect-[4/3] w-full rounded-2xl object-cover" />
          <div>
            <h2 className="text-4xl leading-[1.05] sm:text-5xl">Who we are</h2>
            <div className="mt-6 space-y-5 text-lg leading-relaxed text-ink-soft">
              <RichText text={about.who} />
            </div>
          </div>
        </div>
      </section>

      <ImpactStats />

      <section id="mission-vision" className="on-dark mt-16 bg-forest py-20 text-white sm:py-28">
        <div className="wrap grid gap-16 lg:grid-cols-2">
          <div>
            <h2 className="text-4xl sm:text-5xl">Our mission</h2>
            <div className="mt-6 space-y-5 text-lg leading-relaxed text-sage"><RichText text={about.mission} strongClass="font-semibold text-white" /></div>
          </div>
          <div>
            <h2 className="text-4xl sm:text-5xl">Our vision</h2>
            <div className="mt-6 space-y-5 text-lg leading-relaxed text-sage"><RichText text={about.vision} strongClass="font-semibold text-white" /></div>
          </div>
        </div>
      </section>

      <section id="initiatives" className="py-20 sm:py-28">
        <div className="wrap">
          <h2 className="text-4xl leading-[1.05] sm:text-5xl">Our initiatives</h2>
          <div className="mt-12 grid gap-12 lg:grid-cols-2">
            {about.initiatives.map((item, i) => (
              <article key={i}>
                <Img src={item.image} sizes="(min-width: 1024px) 590px, 100vw" className="aspect-[3/2] w-full rounded-2xl object-cover" />
                <h3 className="mt-6 text-3xl">{item.title}</h3>
                <div className="mt-4 space-y-4 leading-relaxed text-ink-soft"><RichText text={item.text} /></div>
                {item.url && (
                  <a href={item.url} target="_blank" rel="noopener noreferrer" className="link mt-5">{item.button || 'Visit website'} <ArrowUpRight size={17} /></a>
                )}
              </article>
            ))}
          </div>
          <div className="mt-20 flex flex-col items-start justify-between gap-6 rounded-2xl bg-mist p-8 sm:flex-row sm:items-center sm:p-12">
            <h2 className="text-3xl sm:text-4xl">There is a place for you here</h2>
            <Link to="/get-involved" className="btn btn-primary">Join us <ArrowRight size={17} /></Link>
          </div>
        </div>
      </section>
    </>
  );
}

import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import PageHeader from '../components/PageHeader';
import ImpactStats from '../components/ImpactStats';
import Img from '../components/Img';

const initiatives = [
  {
    title: 'Shonar Tori',
    image: '/event_img_14.jpg',
    text: 'Shonar Tori is Earth’s Ants’ sustainable lifestyle initiative as well as a social enterprise dedicated to preserving Bengal’s rich cultural heritage while creating opportunities for rural artisans and traditional craftsmen. By connecting authentic craftsmanship with conscious consumers, Shonar Tori promotes ethical fashion, responsible consumption, and the preservation of indigenous artistic traditions. The initiative represents our belief that sustainability is not only about protecting nature, it is also about protecting communities, culture and livelihoods.',
    url: 'https://www.shonartori.store',
  },
  {
    title: 'ANTHROGEN Lab',
    image: '/event_img_18.jpg',
    text: 'ANTHROGEN Lab is Earth’s Ants’ research and innovation platform dedicated to exploring environmental challenges through scientific thinking, interdisciplinary research and solution-oriented approaches. The lab aims to bridge the gap between knowledge and action by encouraging young researchers, innovators, and environmental thinkers to develop practical solutions for climate resilience, sustainability, and future challenges. Through research, experimentation, collaboration and knowledge sharing, ANTHROGEN Lab nurtures the next generation of environmental scientists and innovators.',
  },
];

export default function About() {
  return (
    <>
      <PageHeader
        title="A youth-led movement for a sustainable planet"
        text="Building a generation of youth leaders through education, research, innovation and action; from Bangladesh to the world."
      />

      <section id="who-we-are" className="py-20 sm:py-28">
        <div className="wrap grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <Img src="/event_img_61.jpg" alt="Earth's Ants members together in front of a red brick building" sizes="(min-width: 1024px) 580px, 100vw" className="aspect-[4/3] w-full rounded-2xl object-cover" />
          <div>
            <h2 className="text-4xl leading-[1.05] sm:text-5xl">Who we are</h2>
            <div className="mt-6 space-y-5 text-lg leading-relaxed text-ink-soft">
              <p>
                Founded in 2021, <strong className="font-semibold text-ink">Earth&apos;s Ants</strong> is a Bangladesh-born,
                youth-led environmental organization advancing climate education, environmental awareness, research,
                innovation, and community-based sustainability action.
              </p>
              <p>
                Guided by our motto, “Think, Live &amp; Work Like Ants,” we empower young people to learn, lead, and act
                collectively for a more sustainable future through institutional programmes, clean campus initiatives, research-based discussions,
                digital campaigns, policy engagement, and grassroots outreach.
              </p>
              <p>
                With a growing network across <strong className="font-semibold text-ink">100+ institutions in 16 countries</strong>,
                we work with students, educators, experts, youth leaders, and communities to promote climate literacy, green
                skills, responsible behavior, and local resilience, moving beyond awareness toward measurable, scalable,
                partnership-driven impact.
              </p>
            </div>
          </div>
        </div>
      </section>

      <ImpactStats />

      <section id="mission-vision" className="on-dark mt-16 bg-forest py-20 text-white sm:py-28">
        <div className="wrap grid gap-16 lg:grid-cols-2">
          <div>
            <h2 className="text-4xl sm:text-5xl">Our mission</h2>
            <p className="mt-6 text-lg leading-relaxed text-sage">
              Earth’s Ants exists to empower youth as leaders, innovators, and changemakers for a sustainable future.
              Through climate education, research, community engagement, and innovation-driven initiatives, we equip young
              people with the knowledge, skills, and opportunities to address environmental challenges. Guided by
              our philosophy “Think, Live &amp; Work Like Ants,” we believe collective action creates lasting impact. By connecting
              youth, institutions, experts, and communities, we transform environmental awareness into practical solutions
              that strengthen climate resilience, protect biodiversity, and promote responsible living.
            </p>
          </div>
          <div>
            <h2 className="text-4xl sm:text-5xl">Our vision</h2>
            <p className="mt-6 text-lg leading-relaxed text-sage">
              We envision a future where sustainability becomes a shared responsibility, where communities, guided by
              science, education, and innovation, work together to protect nature and build a resilient planet. Our vision is
              to inspire a generation of environmentally responsible leaders who develop climate-smart solutions, advance
              green innovation, and create sustainable communities. By nurturing
              youth-driven action and collaboration, we aspire to contribute toward making Bangladesh a global model for
              sustainability by 2040.
            </p>
          </div>
        </div>
      </section>

      <section id="initiatives" className="py-20 sm:py-28">
        <div className="wrap">
          <h2 className="text-4xl leading-[1.05] sm:text-5xl">Our initiatives</h2>
          <div className="mt-12 grid gap-12 lg:grid-cols-2">
            {initiatives.map((item) => (
              <article key={item.title}>
                <Img src={item.image} sizes="(min-width: 1024px) 590px, 100vw" className="aspect-[3/2] w-full rounded-2xl object-cover" />
                <h3 className="mt-6 text-3xl">{item.title}</h3>
                <p className="mt-4 leading-relaxed text-ink-soft">{item.text}</p>
                {item.url && (
                  <a href={item.url} target="_blank" rel="noopener noreferrer" className="link mt-5">Visit the shop <ArrowUpRight size={17} /></a>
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

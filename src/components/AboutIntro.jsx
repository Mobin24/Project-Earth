import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

export default function AboutIntro() {
  return (
    <section id="about" className="pb-16 pt-14 sm:pt-20">
      <div className="wrap grid gap-10 lg:grid-cols-12 lg:gap-12">
        <p className="font-display text-3xl font-medium leading-[1.2] tracking-tight text-ink sm:text-4xl lg:col-span-8">
          Earth&apos;s Ants is an international award winning, registered non-governmental youth
          organization committed to environmental research, climate action, youth empowerment and
          sustainable innovation.
        </p>
        <div className="lg:col-span-4">
          <p className="leading-relaxed text-ink-soft">
            Registered with the Department of Youth Development under the Ministry of Youth and
            Sports, Government of the People&apos;s Republic of Bangladesh, pursuant to the Youth
            Organizations (Registration and Operation) Act, 2015 (Act No. 8 of 2015).
          </p>
          <Link to="/about" className="link mt-6">More about us <ArrowRight size={17} /></Link>
        </div>
      </div>
    </section>
  );
}

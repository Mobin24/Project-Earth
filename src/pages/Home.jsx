import Hero from '../components/Hero';
import AboutIntro from '../components/AboutIntro';
import ImpactStats from '../components/ImpactStats';
import AntTrail from '../components/AntTrail';
import WhatWeDo from '../components/WhatWeDo';
import EventsSection from '../components/EventsSection';
import GreenFluence from '../components/GreenFluence';
import AchievementsSection from '../components/AchievementsSection';
import PublicationsSection from '../components/PublicationsSection';
import LeadershipSection from '../components/LeadershipSection';
import TestimonialSlider from '../components/TestimonialSlider';
import ContactSection from '../components/ContactSection';

export default function Home() {
  return (
    <>
      <Hero />
      <AboutIntro />
      <ImpactStats />
      <AntTrail />
      <WhatWeDo />
      <EventsSection />
      <GreenFluence />
      <AchievementsSection />
      <PublicationsSection />
      <LeadershipSection />
      <TestimonialSlider />
      <ContactSection />
    </>
  );
}

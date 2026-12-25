import { organization } from './organization';
import { publicationsData } from './publicationsData';

const publicationSlide = (id, extra) => {
  const pub = publicationsData.find((item) => item.id === id);
  return { image: pub.imagePlaceholder, alt: `Banner: ${pub.title}`, caption: pub.title, url: pub.externalUrl, ...extra };
};

// Banners on the home page board, in order. Use designed banners here, not event photos.
// The board is 5:2 on desktop and 16:9 on phones; `position` picks the part that stays visible.
export const heroSlides = [
  {
    image: '/NewBanner.jpg',
    mobileImage: '/Greenfluence.png', // the wide banner is too small to read on a phone
    alt: 'GreenFluence 2026: Empowering Sustainable Brands Through Digital Innovation, with a QR code to the event site',
    caption: 'GreenFluence 2026',
    url: organization.greenfluenceUrl,
  },
  publicationSlide(5, { position: '50% 100%' }),
  publicationSlide(1),
  publicationSlide(2, { position: '50% 45%' }),
];

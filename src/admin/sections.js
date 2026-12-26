import AboutPage from '../pages/About';
import EventsPage from '../pages/Events';
import AboutIntro from '../components/AboutIntro';
import AchievementsSection from '../components/AchievementsSection';
import ContactSection from '../components/ContactSection';
import Footer from '../components/Footer';
import GreenFluence from '../components/GreenFluence';
import Hero from '../components/Hero';
import ImpactStats from '../components/ImpactStats';
import LeadershipSection from '../components/LeadershipSection';
import PublicationsSection from '../components/PublicationsSection';
import SponsorTicker from '../components/SponsorTicker';
import TestimonialSlider from '../components/TestimonialSlider';
import WhatWeDo from '../components/WhatWeDo';
import { assistantPages } from '../data/assistantPages';
import { AnswerPreview, AssistantPreview } from './AssistantPreview';
import LogoPreview from './LogoPreview';

// Every part of the website that can be edited, in the order of the home page.
// Lists have a `table` and rows that can be added, hidden, moved and deleted.
// Fixed parts have a `page` (or the settings row) and one form.
//   key         where the rows are in the website content
//   preview     the real website parts, shown with the unsaved changes
//   only        the preview shows just the edited item instead of the whole list
//   draftFirst  the preview starts with the edited item, for parts that show one at a time

const link = { type: 'url', hint: 'Starts with https://' };
const position = { type: 'position', label: 'Part of the photo that stays visible' };

export const sections = [
  {
    id: 'hero',
    title: 'Hero slider',
    item: 'banner',
    table: 'hero_slides',
    key: 'slides',
    name: 'caption',
    note: 'Use designed banners here, not real photos. The first banner is the one visitors see first.',
    preview: [Hero],
    draftFirst: true,
    fields: [
      { name: 'image', type: 'image', label: 'Banner for computers', required: true, hint: 'Wide shape, 5:2. At least 1600 pixels wide.', shape: 'aspect-[5/2]' },
      { name: 'mobile_image', type: 'image', label: 'Banner for phones (optional)', hint: 'Shape 16:9. Without it, phones show the wide banner.', shape: 'aspect-video', nullable: true },
      { name: 'caption', label: 'Text under the banner', required: true, max: 120 },
      { name: 'url', label: 'Link when clicked (optional)', ...link, nullable: true },
      { name: 'object_position', ...position },
      { name: 'alt', label: 'What the banner shows', hint: 'For people who cannot see it, and for Google.', max: 200 },
    ],
  },
  {
    id: 'home',
    title: 'Home page text',
    page: 'home',
    preview: [Hero, AboutIntro],
    fields: [
      { name: 'award_line', label: 'Small line above the main title', required: true, max: 90 },
      { name: 'intro', type: 'textarea', label: 'Text next to the main title', required: true, max: 200 },
      { name: 'about_lead', type: 'textarea', label: 'Large text about Earth’s Ants', required: true, max: 400 },
      { name: 'about_note', type: 'textarea', label: 'Registration details', required: true, max: 500 },
    ],
  },
  {
    id: 'numbers',
    title: 'Impact numbers',
    item: 'number',
    table: 'impact_stats',
    key: 'stats',
    name: 'label',
    note: 'Four numbers fit best in one row.',
    preview: [ImpactStats],
    fields: [
      { name: 'value', type: 'number', label: 'Number', required: true, hint: 'Digits only, such as 10000.' },
      { name: 'suffix', label: 'After the number', hint: 'Such as + or M+', max: 6 },
      { name: 'label', label: 'What it counts', required: true, max: 60 },
    ],
  },
  {
    id: 'work',
    title: 'What we do',
    page: 'work',
    preview: [WhatWeDo],
    fields: [
      { name: 'text', type: 'textarea', label: 'Text under the title', required: true, max: 200 },
      {
        name: 'items',
        type: 'items',
        itemLabel: 'Card',
        fields: [
          { name: 'image', type: 'image', label: 'Photo', required: true, shape: 'aspect-[4/5]' },
          { name: 'title', label: 'Title', required: true, max: 50 },
          { name: 'text', type: 'textarea', label: 'Text', required: true, max: 200 },
          { name: 'object_position', ...position },
        ],
      },
    ],
  },
  {
    id: 'events',
    title: 'Events',
    item: 'event',
    table: 'events',
    key: 'events',
    name: 'title',
    detail: 'date_label',
    addToTop: true,
    preview: [EventsPage],
    only: true,
    fields: [
      { name: 'title', label: 'Title', required: true, max: 160 },
      { name: 'date_label', label: 'Date', required: true, max: 60, hint: 'As visitors should read it, such as “June 2026”. Include the year, because the year buttons use it.' },
      { name: 'images', type: 'images', label: 'Photos', required: true, hint: 'The first photo is the cover.' },
      { name: 'description', type: 'textarea', label: 'Description', rows: 6, max: 5000 },
      { name: 'external_url', label: 'Link (optional)', ...link, nullable: true },
      {
        name: 'featured_order',
        type: 'select',
        label: 'Home page',
        number: true,
        nullable: true,
        hint: 'If another event has this place, the two trade places.',
        options: [['', 'Only on the Events page'], ['1', 'Place 1 (the large one)'], ...[2, 3, 4, 5, 6].map((n) => [String(n), `Place ${n}`])],
      },
    ],
  },
  {
    id: 'greenfluence',
    title: 'GreenFluence section',
    page: 'greenfluence',
    preview: [GreenFluence],
    previewWith: { visible: true },
    fields: [
      { name: 'visible', type: 'checkbox', label: 'Show this section on the website' },
      { name: 'image', type: 'image', label: 'Banner', required: true, shape: 'aspect-video' },
      { name: 'title', label: 'Title', required: true, max: 60 },
      { name: 'text', type: 'textarea', label: 'Text', required: true, max: 400 },
      { name: 'button', label: 'Button text', required: true, max: 40 },
    ],
  },
  {
    id: 'awards',
    title: 'Awards',
    item: 'award',
    table: 'awards',
    key: 'awards',
    name: 'title',
    detail: 'date_label',
    addToTop: true,
    preview: [AchievementsSection],
    fields: [
      { name: 'image', type: 'image', label: 'Photo', required: true, shape: 'aspect-square' },
      { name: 'title', label: 'Title', required: true, max: 160 },
      { name: 'date_label', label: 'Date or place', max: 60 },
      { name: 'description', type: 'textarea', label: 'Description', rows: 5, max: 2000 },
      { name: 'is_lead', type: 'checkbox', label: 'Show this award large, at the top' },
    ],
  },
  {
    id: 'publications',
    title: 'Publications',
    item: 'publication',
    table: 'publications',
    key: 'publications',
    name: 'title',
    addToTop: true,
    note: 'The first publication is shown large.',
    preview: [PublicationsSection],
    fields: [
      { name: 'image', type: 'image', label: 'Cover', required: true, shape: 'aspect-video' },
      { name: 'title', label: 'Title', required: true, max: 200 },
      { name: 'url', label: 'Link to the article', ...link, required: true },
      { name: 'description', type: 'textarea', label: 'Short text (optional)', max: 600, hint: 'Shown only for the first publication.' },
    ],
  },
  {
    id: 'team',
    title: 'Team',
    item: 'person',
    table: 'team_members',
    key: 'team',
    name: 'name',
    detail: 'job_title',
    groups: { field: 'section', names: { advisory: 'Advisory board', executive: 'Executive council', departments: 'Departments' } },
    preview: [LeadershipSection],
    fields: [
      { name: 'image', type: 'image', label: 'Photo', required: true, shape: 'aspect-[4/5]', position: '50% 0%' },
      { name: 'name', label: 'Name', required: true, max: 120 },
      { name: 'job_title', label: 'Role', max: 160 },
      { name: 'section', type: 'select', label: 'Group', required: true, options: [['advisory', 'Advisory board'], ['executive', 'Executive council'], ['departments', 'Departments']] },
      { name: 'bio', type: 'textarea', label: 'About (optional)', max: 2000 },
      { name: 'linkedin', label: 'LinkedIn (optional)', ...link, nullable: true },
      { name: 'instagram', label: 'Instagram (optional)', ...link, nullable: true },
      { name: 'email', type: 'email', label: 'Email (optional)', nullable: true, hint: 'Everyone can see it on the website.' },
    ],
  },
  {
    id: 'testimonials',
    title: 'Testimonials',
    item: 'quote',
    table: 'testimonials',
    key: 'testimonials',
    name: 'author',
    detail: 'quote',
    preview: [TestimonialSlider],
    draftFirst: true,
    fields: [
      { name: 'image', type: 'image', label: 'Photo', required: true, shape: 'aspect-square', position: '50% 0%' },
      { name: 'author', label: 'Name', required: true, max: 120 },
      { name: 'author_title', type: 'textarea', label: 'Role', rows: 2, max: 300 },
      { name: 'quote', type: 'textarea', label: 'Quote', required: true, rows: 5, max: 800, hint: 'Without quotation marks. The website adds them.' },
    ],
  },
  {
    id: 'partners',
    title: 'Partner logos',
    item: 'logo',
    table: 'partners',
    key: 'partners',
    name: 'name',
    preview: [SponsorTicker],
    fields: [
      { name: 'image', type: 'image', label: 'Logo', required: true, shape: 'aspect-[8/5]', contain: true },
      { name: 'name', label: 'Name of the partner', max: 120 },
    ],
  },
  {
    id: 'contact',
    title: 'Contact and links',
    settings: true,
    adminOnly: true,
    preview: [ContactSection, Footer],
    fields: [
      { name: 'email', type: 'email', label: 'Email', required: true },
      { name: 'phone', type: 'tel', label: 'Phone', required: true, max: 40 },
      { name: 'location', label: 'Address', required: true, max: 160 },
      { name: 'greenfluence_url', label: 'GreenFluence link', ...link, required: true },
      { name: 'facebook', label: 'Facebook', ...link, nullable: true },
      { name: 'instagram', label: 'Instagram', ...link, nullable: true },
      { name: 'linkedin', label: 'LinkedIn', ...link, nullable: true },
      { name: 'youtube', label: 'YouTube', ...link, nullable: true },
    ],
  },
  {
    id: 'about',
    title: 'About page',
    page: 'about',
    preview: [AboutPage],
    fields: [
      { name: 'title', label: 'Page title', required: true, max: 120 },
      { name: 'text', type: 'textarea', label: 'Text under the title', required: true, max: 300 },
      { name: 'image', type: 'image', label: 'Photo for “Who we are”', required: true, shape: 'aspect-[4/3]' },
      { name: 'who', type: 'textarea', label: 'Who we are', required: true, rows: 10, max: 4000, hint: 'An empty line starts a new paragraph. **Two stars** make text bold.' },
      { name: 'mission', type: 'textarea', label: 'Our mission', required: true, rows: 8, max: 3000 },
      { name: 'vision', type: 'textarea', label: 'Our vision', required: true, rows: 8, max: 3000 },
      {
        name: 'initiatives',
        type: 'items',
        itemLabel: 'Initiative',
        fields: [
          { name: 'image', type: 'image', label: 'Photo', required: true, shape: 'aspect-[3/2]' },
          { name: 'title', label: 'Title', required: true, max: 80 },
          { name: 'text', type: 'textarea', label: 'Text', required: true, rows: 7, max: 3000 },
          { name: 'url', label: 'Link (optional)', ...link },
          { name: 'button', label: 'Link text', max: 40, hint: 'Such as “Visit the shop”.' },
        ],
      },
    ],
  },
  {
    id: 'answers',
    title: 'Assistant answers',
    item: 'question',
    table: 'faqs',
    key: 'faqs',
    name: 'question',
    detail: 'answer',
    note: 'The “Ask us” plant gives these answers. The AI also reads them, so keep them correct.',
    preview: [AnswerPreview],
    only: true,
    fields: [
      { name: 'question', label: 'Question', required: true, max: 200 },
      { name: 'answer', type: 'textarea', label: 'Answer', required: true, rows: 5, max: 1500, hint: 'Write {email}, {phone} or {location} to show the details from “Contact and links”.' },
      { name: 'question_bn', label: 'Question in Bangla (optional)', max: 200 },
      { name: 'answer_bn', type: 'textarea', label: 'Answer in Bangla (optional)', rows: 5, max: 1500, hint: 'Without it, visitors get the English answer.' },
      { name: 'keywords', type: 'textarea', label: 'Other words visitors may use', max: 1000, hint: 'With commas between them, in English, Bangla or Banglish. Such as: join, membership, sodosso.' },
      { name: 'page', type: 'select', label: 'Button under the answer', nullable: true, options: [['', 'No button'], ...assistantPages] },
      { name: 'suggested', type: 'checkbox', label: 'Offer this question when the assistant opens (the first six are shown)' },
    ],
  },
  {
    id: 'assistant',
    title: 'Assistant settings',
    page: 'assistant',
    preview: [AssistantPreview],
    fields: [
      { name: 'visible', type: 'checkbox', label: 'Show the “Ask us” assistant on the website' },
      { name: 'ai', type: 'checkbox', label: 'Let the AI (Google Gemini) answer typed questions' },
      { name: 'name', label: 'Name', required: true, max: 40 },
      { name: 'greeting', type: 'textarea', label: 'First message', required: true, max: 300 },
      { name: 'bubbles', type: 'textarea', label: 'What the plant says before the chat opens', rows: 4, max: 300, hint: 'One message on each line. Each is shown once per visit. Leave it empty for a quiet plant.' },
      { name: 'greeting_bn', type: 'textarea', label: 'First message in Bangla (optional)', max: 300 },
    ],
  },
  {
    id: 'logos',
    title: 'Website logo',
    page: 'logos',
    preview: [LogoPreview],
    fields: [
      { name: 'light', type: 'image', label: 'Logo on dark backgrounds', required: true, shape: 'aspect-[3/1]', contain: true, dark: true, hint: 'White or light logo, transparent PNG, with no empty space around it.' },
      { name: 'dark', type: 'image', label: 'Logo on light backgrounds', required: true, shape: 'aspect-[3/1]', contain: true, hint: 'Dark logo, transparent PNG, with no empty space around it.' },
    ],
  },
];

// The website content with the unsaved values of one form in it
export function withDraft(section, content, row, values) {
  if (section.settings) return { ...content, settings: { ...content.settings, ...values } };
  if (section.page) return { ...content, pages: { ...content.pages, [section.page]: { ...content.pages[section.page], ...values } } };

  const draft = { ...row, ...values, id: row?.id ?? 'new' };
  if (section.only) return { ...content, [section.key]: [draft] };

  let rows = content[section.key];
  if (rows.some((item) => item.id === draft.id)) rows = rows.map((item) => (item.id === draft.id ? draft : item));
  else rows = section.addToTop ? [draft, ...rows] : [...rows, draft];
  if (section.draftFirst) rows = [draft, ...rows.filter((item) => item !== draft)];
  if (section.groups) rows = rows.filter((item) => item[section.groups.field] === draft[section.groups.field]);
  if (draft.is_lead) rows = rows.map((item) => (item === draft ? item : { ...item, is_lead: false }));
  return { ...content, [section.key]: rows };
}

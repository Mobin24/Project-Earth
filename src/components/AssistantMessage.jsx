import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { assistantPages } from '../data/assistantPages';
import { useContent } from '../lib/content';

const button = 'mt-3 inline-flex items-center gap-1.5 rounded-full bg-forest px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-leaf';

export function VisitorMessage({ text }) {
  return <p className="ml-auto w-fit max-w-[85%] whitespace-pre-line rounded-2xl rounded-br-md bg-forest px-4 py-2.5 text-white [overflow-wrap:anywhere]">{text}</p>;
}

// {email}, {phone} and {location} in an answer become the details from Contact and links
function Text({ text }) {
  const { settings } = useContent();
  const details = {
    '{email}': <a href={`mailto:${settings.email}`} className="font-semibold text-leaf underline underline-offset-2 [overflow-wrap:anywhere]">{settings.email}</a>,
    '{phone}': <a href={`tel:${settings.phone}`} className="whitespace-nowrap font-semibold text-leaf underline underline-offset-2">{settings.phone}</a>,
    '{location}': settings.location,
  };
  return text.split(/(\{(?:email|phone|location)\})/).map((part, i) => <span key={i}>{details[part] ?? part}</span>);
}

export function AssistantMessage({ text, page, bangla = false, onFollow }) {
  const { settings } = useContent();
  const target = assistantPages.find(([value]) => value === page);
  const label = target?.[bangla ? 2 : 1];

  return (
    <div lang={bangla ? 'bn' : 'en'} className="w-fit max-w-[90%] rounded-2xl rounded-bl-md bg-mist px-4 py-3 leading-relaxed">
      <p className="whitespace-pre-line"><Text text={text} /></p>
      {target && (page === 'greenfluence'
        ? <a href={settings.greenfluence_url} target="_blank" rel="noopener noreferrer" className={button}>{label} <ArrowUpRight size={16} /></a>
        : <Link to={page} onClick={() => onFollow?.(page)} className={button}>{label} <ArrowRight size={16} /></Link>)}
    </div>
  );
}

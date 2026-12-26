import { useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { SendHorizontal, X } from 'lucide-react';
import { askAi, findAnswer, isBangla } from '../lib/assistant';
import { useContent } from '../lib/content';
import { scrollToId } from '../lib/scroll';
import { AssistantMessage, VisitorMessage } from './AssistantMessage';
import Plant from './Plant';
import PlantBubble from './PlantBubble';

const words = {
  en: {
    open: 'Ask us',
    close: 'Close',
    input: 'Type your question',
    send: 'Send',
    more: 'Other questions',
    choice: 'Did you mean one of these?',
    none: 'I do not have an answer to that. Send us a message and our team will reply by email.',
    thanks: 'You are welcome. Ask me anything else about us.',
    fine: 'I am growing well, thank you! What would you like to know?',
    thinking: 'Thinking…',
    rules: 'An AI, Google Gemini, answers what you type. It can be wrong. Please do not write your phone number, email or other personal details. You must be 18 or older to use it.',
    adult: 'I am 18 or older',
    ready: 'Use ready answers only',
  },
  bn: {
    open: 'প্রশ্ন করুন',
    close: 'বন্ধ করুন',
    input: 'আপনার প্রশ্ন লিখুন',
    send: 'পাঠান',
    more: 'আরও প্রশ্ন',
    choice: 'আপনি কি এগুলোর কোনোটি জানতে চাইছেন?',
    none: 'এই প্রশ্নের উত্তর আমার কাছে নেই। আমাদের মেসেজ পাঠান, টিম ইমেইলে উত্তর দেবে।',
    thanks: 'আপনাকে স্বাগতম। আর কিছু জানার থাকলে লিখুন।',
    fine: 'আমি বেশ ভালো আছি, ধন্যবাদ! আপনি কী জানতে চান?',
    thinking: 'ভাবছি…',
    rules: 'আপনার লেখা প্রশ্নের উত্তর দেবে একটি এআই, Google Gemini। এর উত্তর ভুল হতে পারে। ফোন নম্বর, ইমেইল বা অন্য ব্যক্তিগত তথ্য লিখবেন না। এটি ব্যবহার করতে বয়স ১৮ বা তার বেশি হতে হবে।',
    adult: 'আমার বয়স ১৮ বা তার বেশি',
    ready: 'শুধু তৈরি উত্তর দেখব',
  },
};

const questionOf = (faq, language) => (language === 'bn' && faq.question_bn) || faq.question;

function Choices({ faqs, language, onChoose }) {
  return (
    <ul className="space-y-2">
      {faqs.map((faq) => (
        <li key={faq.id}>
          <button type="button" onClick={() => onChoose(faq)} className="rounded-2xl border border-ink/20 bg-white px-4 py-2 text-left font-medium leading-snug transition-colors hover:border-leaf hover:bg-mist">
            {questionOf(faq, language)}
          </button>
        </li>
      ))}
    </ul>
  );
}

function Panel({ messages, language, onLanguage, onAsk, onChoose, onConsent, onFollow, onClose }) {
  const { faqs, pages: { assistant } } = useContent();
  const [text, setText] = useState('');
  const panel = useRef(null);
  const input = useRef(null);
  const log = useRef(null);
  const t = words[language];
  const asked = new Set(messages.map((message) => message.faq?.id));
  const suggestions = faqs.filter((faq) => faq.suggested && !asked.has(faq.id)).slice(0, messages.length ? 3 : 6);
  const last = messages.at(-1)?.type;
  const thinking = last === 'thinking';
  const offering = ['choice', 'rules', 'thinking'].includes(last);

  // On phones the keyboard would cover the questions, so only the panel gets the focus there
  useEffect(() => {
    (window.matchMedia('(pointer: coarse)').matches ? panel : input).current.focus({ preventScroll: true });
  }, []);

  // Show the newest question at the top, so a long answer is read from its start
  useEffect(() => {
    const newest = log.current.querySelector('[data-newest]');
    if (newest) log.current.scrollTop = newest.offsetTop - 16;
  }, [messages.length, last]);

  const send = (e) => {
    e.preventDefault();
    if (!text.trim() || thinking || last === 'rules') return;
    onAsk(text.trim());
    setText('');
  };

  return (
    <section
      ref={panel}
      tabIndex={-1}
      role="dialog"
      aria-label={assistant.name}
      lang={language}
      onKeyDown={(e) => { if (e.key === 'Escape') onClose(); }}
      className="fixed inset-x-0 bottom-0 z-50 flex h-[85dvh] flex-col overflow-hidden rounded-t-2xl bg-white text-ink shadow-2xl outline-none ring-1 ring-sage/50 sm:inset-x-auto sm:bottom-6 sm:right-6 sm:h-[min(38rem,calc(100dvh-7rem))] sm:w-[25rem] sm:rounded-2xl"
    >
      <header className="on-dark flex items-center gap-3 bg-forest py-3 pl-5 pr-3 text-white">
        <Plant thinking={thinking} className="h-11 w-auto shrink-0" />
        <h2 className="min-w-0 flex-1 truncate text-lg">{assistant.name}</h2>
        <div role="group" aria-label="Language" className="flex shrink-0 rounded-full bg-white/10 p-1 text-sm font-semibold">
          {[['en', 'EN', 'English'], ['bn', 'বাং', 'বাংলা']].map(([id, label, name]) => (
            <button key={id} type="button" lang={id} aria-label={name} aria-pressed={language === id} onClick={() => onLanguage(id)} className={`min-w-10 rounded-full px-2.5 py-1 ${language === id ? 'bg-sprout text-forest' : 'text-white hover:text-sprout'}`}>{label}</button>
          ))}
        </div>
        <button type="button" onClick={onClose} aria-label={t.close} className="grid h-11 w-11 shrink-0 place-items-center rounded-full hover:bg-white/10"><X size={20} /></button>
      </header>

      <div ref={log} className="relative flex-1 space-y-4 overflow-y-auto overscroll-contain p-5">
        <div role="log" className="space-y-4">
          <AssistantMessage text={(language === 'bn' && assistant.greeting_bn) || assistant.greeting} bangla={language === 'bn' && Boolean(assistant.greeting_bn)} />
          {messages.map((message, i) => (
            <div key={i} data-newest={i === messages.length - 1 ? '' : undefined} className="space-y-4">
              <VisitorMessage text={message.text} />
              {message.type === 'answer'
                ? <AssistantMessage {...answerIn(message.faq, message.language)} onFollow={onFollow} />
                : message.type === 'ai' ? <AssistantMessage text={message.answer} page={message.page} bangla={isBangla(message.answer)} onFollow={onFollow} />
                : <AssistantMessage text={replyTo(message, assistant)} bangla={message.language === 'bn'} page={message.type === 'none' ? '/#contact' : undefined} onFollow={onFollow} />}
              {message.type === 'rules' && (
                <div className="flex flex-wrap gap-2">
                  <button type="button" onClick={() => onConsent(true)} className="btn btn-primary !px-5 !py-2.5">{words[message.language].adult}</button>
                  <button type="button" onClick={() => onConsent(false)} className="btn !px-5 !py-2.5 ring-1 ring-inset ring-ink/20 hover:bg-mist">{words[message.language].ready}</button>
                </div>
              )}
              {message.type === 'choice' && <Choices faqs={message.faqs} language={message.language} onChoose={onChoose} />}
            </div>
          ))}
        </div>
        {!offering && suggestions.length > 0 && (
          <div>
            {messages.length > 0 && <p className="mb-2 pt-2 text-sm font-semibold text-ink-soft">{t.more}</p>}
            <Choices faqs={suggestions} language={language} onChoose={onChoose} />
          </div>
        )}
      </div>

      <form onSubmit={send} className="flex gap-2 border-t border-ink/10 p-3">
        <input ref={input} value={text} onChange={(e) => setText(e.target.value)} maxLength={300} aria-label={t.input} placeholder={t.input} autoComplete="off" enterKeyHint="send" className="field min-w-0 !rounded-full !px-5" />
        <button type="submit" aria-label={t.send} className="grid h-[3.125rem] w-[3.125rem] shrink-0 place-items-center rounded-full bg-forest text-white transition-colors hover:bg-leaf"><SendHorizontal size={19} /></button>
      </form>
    </section>
  );
}

// An answer without a Bangla text is given in English
const answerIn = (faq, language) => {
  const bangla = language === 'bn' && Boolean(faq.answer_bn);
  return { text: bangla ? faq.answer_bn : faq.answer, bangla, page: faq.page };
};

const replyTo = ({ type, language }, assistant) =>
  type === 'hello' ? (language === 'bn' && assistant.greeting_bn) || assistant.greeting : words[language][type];

const CONSENT = 'assistant-ai';
function savedConsent() {
  try {
    return JSON.parse(localStorage.getItem(CONSENT));
  } catch {
    return null;
  }
}

export default function Assistant() {
  const { faqs, pages: { assistant } } = useContent();
  const { pathname, hash } = useLocation();
  const [open, setOpen] = useState(false);
  const [language, setLanguage] = useState('en');
  const [messages, setMessages] = useState([]);
  const [consent, setConsent] = useState(savedConsent); // true, false, or null when not asked yet
  const launcher = useRef(null);
  const wasOpen = useRef(false);

  // Closing gives the focus back to the button that opened it
  useEffect(() => {
    if (wasOpen.current && !open) launcher.current?.focus({ preventScroll: true });
    wasOpen.current = open;
  }, [open]);

  if (!assistant.visible) return null;

  const bubbles = (assistant.bubbles ?? '').split('\n').map((line) => line.trim()).filter(Boolean);
  const add = (message) => setMessages((all) => [...all, message]);
  const replaceLast = (message) => setMessages((all) => [...all.slice(0, -1), message]);

  // The ready answers step in whenever the AI cannot answer
  const askWithAi = async (question) => {
    replaceLast({ ...question, type: 'thinking' });
    const reply = await askAi(question.text, question.language, messages);
    replaceLast({ ...question, ...(reply ?? findAnswer(question.text, faqs)) });
  };
  const ask = (text) => {
    const next = isBangla(text) ? 'bn' : language;
    setLanguage(next);
    const question = { text, language: next };
    const ready = findAnswer(text, faqs);
    if (!assistant.ai || consent === false || ['hello', 'thanks'].includes(ready.type) || (ready.type === 'fine' && !consent)) add({ ...question, ...ready });
    else {
      add({ ...question, type: 'rules' });
      if (consent) askWithAi(question);
    }
  };
  const answerConsent = (agreed) => {
    setConsent(agreed);
    try {
      localStorage.setItem(CONSENT, JSON.stringify(agreed));
    } catch {
      // Without storage the question is asked again next time
    }
    const { text, language: asked } = messages.at(-1);
    const question = { text, language: asked };
    if (agreed) askWithAi(question);
    else replaceLast({ ...question, ...findAnswer(text, faqs) });
  };
  const choose = (faq) => add({ text: questionOf(faq, language), language, type: 'answer', faq });
  const follow = (page) => {
    setOpen(false);
    // The page does not move by itself when the address stays the same
    if (page === pathname + hash && hash) setTimeout(() => scrollToId(hash.slice(1)));
  };

  if (open) return <Panel messages={messages} language={language} onLanguage={setLanguage} onAsk={ask} onChoose={choose} onConsent={answerConsent} onFollow={follow} onClose={() => setOpen(false)} />;
  return (
    <button ref={launcher} type="button" onClick={() => setOpen(true)} aria-haspopup="dialog" aria-label={words[language].open} className="group fixed bottom-4 right-4 z-30 flex flex-col items-center rounded-2xl sm:bottom-5 sm:right-6">
      {!messages.length && <PlantBubble lines={bubbles} />}
      <span className="plant-float"><Plant className="h-[4.75rem] w-auto drop-shadow-lg transition-transform duration-300 group-hover:scale-110 sm:h-24" /></span>
      <span className="-mt-1 rounded-full bg-sprout px-4 py-1.5 text-sm font-semibold text-forest shadow-lg ring-1 ring-forest/15 transition-colors group-hover:bg-white">{words[language].open}</span>
    </button>
  );
}

import { SUPABASE_KEY, SUPABASE_URL } from './config.js';

// Asks the AI through our own server function, which keeps the Gemini key. Returns null when it cannot answer.
export async function askAi(question, language, messages) {
  const history = messages.filter((message) => message.type === 'ai').slice(-3).map(({ text, answer }) => ({ question: text, answer }));
  try {
    const response = await fetch(`${SUPABASE_URL}/functions/v1/ask`, {
      method: 'POST',
      headers: { apikey: SUPABASE_KEY, 'Content-Type': 'application/json' },
      body: JSON.stringify({ question, language, history, timeZone: Intl.DateTimeFormat().resolvedOptions().timeZone }),
      signal: AbortSignal.timeout(25000),
    });
    if (!response.ok) return null;
    const { answer, page } = await response.json();
    return answer ? { type: 'ai', answer, page } : null;
  } catch {
    return null;
  }
}

// The rest finds the ready answer that fits a question. It runs in the browser and sends nothing.

const list = (text) => new Set(text.split(/\s+/));

const FILLER = list(`a an the is are am was were be been do does did can could will would should may i me my we our us you your
  it its this that these those there here of to in on at for from by with and or if so as about any some what which when where who whom
  why how please tell know want like need get have has give show more much many
  ki kivabe kibhabe kemne kemon kothay koi kon kobe keno ke kar ami amar amra amader apni apnar apnara apnader tumi tomar
  er e te ta ti gulo ache ase hoy hbe hobe korbo korte korbe kora chai cai jante bolo bolun diye theke jonno ar o na koto den dao
  কি কী কে কার কোন কোথায় কেন কবে কীভাবে কিভাবে কেমন আমি আমার আমরা আমাদের আপনি আপনার আপনারা আপনাদের তুমি তোমার
  এর এই ওই সেই এবং ও আর বা না আছে হয় হবে হতে হব হবো কত লাগবে করব করতে করবো করেন চাই জানতে বলুন দিয়ে থেকে জন্য সম্পর্কে একটি`);
const GREETING = list('hi hello hey hlw salam assalamualaikum assalamu alaikum walaikum good morning afternoon evening bot হাই হ্যালো সালাম আসসালামু আলাইকুম নমস্কার');
const THANKS = list('thanks thank thankyou thx ok okay great nice dhonnobad dhonnobaad ধন্যবাদ আচ্ছা ঠিক');
const HOW_ARE_YOU = /^(hi |hello |hey )?(how are you|how r u|kemon (aso|acho|asen|achen|asos|achis)|ki obostha|ki khobor|কেমন (আছো|আছ|আছেন|আছিস)|কী খবর|কি খবর)( .{0,12})?$/;
// In nearly every question, so they say little about what is asked
const NAME = list('earth earths ants ant ngo organization organisation আর্থস অ্যান্টস');

const split = (text) => text.normalize('NFC').toLowerCase().replace(/['’]/g, '').match(/[\p{L}\p{M}\p{N}]+/gu) ?? [];
const useful = (text) => [...new Set(split(text))].filter((word) => !FILLER.has(word));

export const isBangla = (text) => /[\u0980-\u09FF]/.test(text);

// True when the words differ by one letter: changed, added, left out, or two that traded places
function oneTypo(a, b) {
  if (Math.abs(a.length - b.length) > 1) return false;
  let start = 0;
  while (start < a.length && a[start] === b[start]) start += 1;
  let end = 0;
  while (end < Math.min(a.length, b.length) - start && a[a.length - 1 - end] === b[b.length - 1 - end]) end += 1;
  const x = a.slice(start, a.length - end);
  const y = b.slice(start, b.length - end);
  return (x.length <= 1 && y.length <= 1) || (x.length === 2 && x === y[1] + y[0]);
}

function closeness(asked, word) {
  if (asked === word) return 1;
  const [short, long] = asked.length < word.length ? [asked, word] : [word, asked];
  if (long.startsWith(short) && short.length >= (isBangla(short) ? 3 : 4) && short.length >= long.length * 0.6) return 0.8;
  if (short.length >= 6 && !/\d/.test(short) && oneTypo(asked, word)) return 0.7;
  return 0;
}

// Returns { type: 'answer', faq }, { type: 'choice', faqs }, { type: 'none' }, { type: 'hello' }, { type: 'thanks' } or { type: 'fine' }
export function findAnswer(text, faqs) {
  const all = split(text);
  if (all.length && all.every((word) => GREETING.has(word))) return { type: 'hello' };
  if (all.length && all.every((word) => THANKS.has(word) || word === 'you')) return { type: 'thanks' };

  if (HOW_ARE_YOU.test(all.join(' '))) return { type: 'fine' };

  const asked = useful(text).filter((word) => !GREETING.has(word));
  if (!asked.length) return { type: 'none' };

  const vocabularies = faqs.map((faq) => useful(`${faq.question} ${faq.question_bn} ${faq.keywords}`));
  const weights = asked.map((word) => {
    if (NAME.has(word)) return 0.15;
    const uses = vocabularies.filter((words) => words.some((other) => closeness(word, other))).length;
    return uses ? 1 / Math.sqrt(uses) : 0.6; // a word that few questions use says more
  });
  // How much of the question on the list the visitor's words cover
  const covered = (faq) => {
    const own = useful(faq[isBangla(text) && faq.question_bn ? 'question_bn' : 'question']);
    return own.filter((word) => asked.some((other) => closeness(other, word))).length / Math.max(1, own.length);
  };
  const total = weights.reduce((sum, weight) => sum + weight, 0);
  const ranked = faqs
    .map((faq, i) => ({
      faq,
      score: asked.reduce((sum, word, j) => sum + weights[j] * Math.max(0, ...vocabularies[i].map((other) => closeness(word, other))), 0) / total,
      cover: covered(faq),
    }))
    .filter(({ score }) => score >= 0.25)
    .map((row) => ({ ...row, rank: row.score * (1 + 0.4 * row.cover) }))
    .sort((a, b) => b.rank - a.rank);

  if (!ranked.length) return { type: 'none' };
  const [best, second] = ranked;
  if (best.score >= 0.5 && (!second || best.rank >= second.rank * 1.15)) return { type: 'answer', faq: best.faq };
  return { type: 'choice', faqs: ranked.slice(0, 3).map(({ faq }) => faq) };
}

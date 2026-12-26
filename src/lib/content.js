import { createContext, useContext } from 'react';
import { SUPABASE_KEY, SUPABASE_URL } from './config';
import fallback from '../data/content.json';

// Everything the website shows comes from one request. index.html starts it early, with the same address.
const ADDRESS = `${SUPABASE_URL}/rest/v1/rpc/site_content?apikey=${SUPABASE_KEY}`;
const SAVED = 'site-content';

export const ContentContext = createContext(null);
export const useContent = () => useContext(ContentContext);

// The copy inside the site fills any part that is missing
const complete = (content) => ({ ...fallback, ...content, pages: { ...fallback.pages, ...content.pages } });

export const fallbackContent = fallback;

export async function loadContent() {
  const response = await fetch(ADDRESS);
  if (!response.ok) throw new Error(`Content request failed: ${response.status}`);
  const content = await response.json();
  try {
    localStorage.setItem(SAVED, JSON.stringify(content));
  } catch {
    // Storage can be full or switched off; the site works without it
  }
  return complete(content);
}

// What this browser saw last time, so a returning visitor does not wait
export function savedContent() {
  try {
    const saved = JSON.parse(localStorage.getItem(SAVED));
    return saved && complete(saved);
  } catch {
    return null;
  }
}

export const eventYears = (event) => event.date_label.match(/20\d\d/g) || [];

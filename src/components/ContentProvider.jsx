import { useEffect, useState } from 'react';
import { ContentContext, fallbackContent, loadContent, savedContent } from '../lib/content';

const LONGEST_WAIT = 2500;

export default function ContentProvider({ children }) {
  const [content, setContent] = useState(savedContent);

  useEffect(() => {
    let current = true;
    const useFallback = () => { if (current) setContent((shown) => shown ?? fallbackContent); };
    const timer = setTimeout(useFallback, LONGEST_WAIT);
    loadContent()
      .then((next) => {
        // Keep the same object when nothing changed, so the page does not redraw
        if (current) setContent((shown) => (JSON.stringify(shown) === JSON.stringify(next) ? shown : next));
      })
      .catch(useFallback)
      .finally(() => clearTimeout(timer));
    return () => { current = false; clearTimeout(timer); };
  }, []);

  if (!content) return <div className="min-h-dvh bg-forest" />;
  return <ContentContext value={content}>{children}</ContentContext>;
}

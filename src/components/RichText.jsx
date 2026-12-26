// An empty line starts a new paragraph and **two stars** make text bold
export default function RichText({ text, strongClass = 'font-semibold text-ink' }) {
  return text.split(/\n\s*\n/).map((paragraph, i) => (
    <p key={i} className="whitespace-pre-line">
      {paragraph.split('**').map((part, j) => (j % 2 ? <strong key={j} className={strongClass}>{part}</strong> : part))}
    </p>
  ));
}

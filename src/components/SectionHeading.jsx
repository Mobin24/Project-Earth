export default function SectionHeading({ title, text, action, dark = false }) {
  return (
    <div className="mb-10 flex flex-col gap-6 sm:mb-14 md:flex-row md:items-end md:justify-between">
      <div className="max-w-2xl">
        <h2 className={`text-4xl leading-[1.05] sm:text-5xl ${dark ? 'text-white' : 'text-ink'}`}>{title}</h2>
        {text && (
          <p className={`mt-4 text-lg leading-relaxed ${dark ? 'text-sage' : 'text-ink-soft'}`}>{text}</p>
        )}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}

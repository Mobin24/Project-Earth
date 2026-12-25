export default function PageHeader({ title, text }) {
  return (
    <section className="on-dark bg-forest pb-16 pt-36 text-white sm:pb-20 sm:pt-44">
      <div className="wrap">
        <h1 className="max-w-4xl text-5xl leading-[1.02] sm:text-6xl lg:text-7xl">{title}</h1>
        {text && <p className="mt-6 max-w-2xl text-lg leading-relaxed text-sage">{text}</p>}
      </div>
    </section>
  );
}

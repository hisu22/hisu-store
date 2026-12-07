export default function InfoPage({ eyebrow, title, intro, children }) {
  return (
    <article className="mx-auto max-w-5xl px-6 pb-10 pt-12 md:pt-20">
      <header className="mb-10 max-w-3xl">
        <p className="text-xs uppercase tracking-[0.25em] text-black/45">{eyebrow}</p>
        <h1 className="mt-4 text-4xl font-semibold leading-tight tracking-tight md:text-6xl">{title}</h1>
        <p className="mt-5 max-w-2xl text-base leading-8 text-black/60 md:text-lg">{intro}</p>
      </header>
      {children}
    </article>
  );
}

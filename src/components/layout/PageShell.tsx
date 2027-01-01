export function PageHero({ title, text }: { title: string; text: string }) {
  return (
    <header className="bg-black text-white">
      <div className="container-page py-16 md:py-24">
        <h1 className="max-w-4xl font-serif text-4xl font-black uppercase md:text-6xl">{title}</h1>
        <p className="mt-4 max-w-2xl text-sm leading-relaxed text-neutral-300 md:text-base">{text}</p>
      </div>
    </header>
  );
}

export function PolicyPage({ title, text, children }: { title: string; text: string; children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-white">
      <PageHero title={title} text={text} />
      <div className="container-page py-12 md:py-16">
        <article className="max-w-3xl space-y-4 text-sm leading-7 text-neutral-700 md:text-base [&_h2]:pt-6 [&_h2]:text-xl [&_h2]:font-bold [&_h2]:text-black [&_strong]:text-black [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-5">
          {children}
        </article>
      </div>
    </div>
  );
}
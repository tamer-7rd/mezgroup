type Props = { title: string; paragraphs: readonly string[]; note: string };

export function CompanyOverview({ title, paragraphs, note }: Props) {
  return (
    <section className="company-overview site-width" aria-labelledby="overview-title">
      <h1 id="overview-title">{title}</h1>
      <div>
        {paragraphs.map((text) => <p key={text}>{text}</p>)}
        <p className="note">{note}</p>
      </div>
    </section>
  );
}

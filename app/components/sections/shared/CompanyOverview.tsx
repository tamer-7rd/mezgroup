type Props = { title: string; paragraphs: readonly string[]; note: string };

export function CompanyOverview({ title, paragraphs, note }: Props) {
  return (
    <section className="company-overview site-width" aria-labelledby="overview-title">
      <h1 id="overview-title" className="title-section">{title}</h1>
      <div>
        <p className="draft">{note}</p>
        {paragraphs.map((text) => <p key={text}>{text}</p>)}
      </div>
    </section>
  );
}

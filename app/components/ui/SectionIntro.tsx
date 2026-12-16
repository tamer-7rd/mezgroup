export function SectionIntro({ title, text, id }: { title: string; text?: string; id?: string }) {
  return (
    <header className="section-intro">
      <h2 id={id} className="title-section">{title}</h2>
      {text && <p>{text}</p>}
    </header>
  );
}

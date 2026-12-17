import { pagePath } from "../config/pages.ts";
import { getProductsContent } from "../content/index.ts";
import { usePage } from "../lib/usePage.ts";
import { InstagramIcon } from "./icons.tsx";
import { ContactCTA } from "./sections/shared/ContactCTA.tsx";
import { Photo } from "./ui/Photo.tsx";

/** Products: categories only (FR-05), no model cards; the Instagram block leads to the actual models. */
export default function Products() {
  const { locale, page } = usePage();
  const copy = getProductsContent(locale);
  const account = copy.instagramAccount;
  return (
    <>
      <title>{`${copy.title} | MEZ Group`}</title>
      <meta name="description" content={copy.description} />
      <main className="products-page">
        <header className="products-intro site-width">
          <h1 className="title-section">{copy.title}</h1>
          <p>{copy.lead}</p>
          <nav aria-label={copy.navLabel}>
            <ul className="products-index">
              {copy.categories.map(({ id, name }) => (
                <li key={id}><a className="tag" href={`#product-${id}`}>{name}</a></li>
              ))}
            </ul>
          </nav>
          <p className="draft">{copy.note}</p>
        </header>

        <div className="section">
          {copy.categories.map((category, index) => (
            <article
              key={category.id}
              id={`product-${category.id}`}
              aria-labelledby={`product-${category.id}-title`}
              className="split product-category"
            >
              <Photo src={category.image} label={copy.illustration} priority={index === 0} />
              <div className="panel">
                <p className="eyebrow">{category.eyebrow}</p>
                <h2 id={`product-${category.id}-title`} className="title-section">{category.name}</h2>
                <p>{category.text}</p>
                <div className="product-uses">
                  <h3 className="eyebrow">{copy.usesTitle}</h3>
                  <ul>
                    {category.uses.map((use) => <li key={use}>{use}</li>)}
                  </ul>
                </div>
              </div>
            </article>
          ))}
        </div>

        <section aria-labelledby="products-instagram-title" className="site-width section">
          <div className="products-instagram">
            <span className="products-instagram-icon"><InstagramIcon /></span>
            <h2 id="products-instagram-title" className="title-section">{copy.instagram.title}</h2>
            <p>{copy.instagram.text}</p>
            <a className="btn btn-light" href={account.url} target="_blank" rel="noopener noreferrer">
              <InstagramIcon />
              {copy.instagram.action} · {account.handle}
            </a>
          </div>
        </section>

        <ContactCTA {...copy.cta} message={copy.whatsappMessage} path={pagePath(locale, page)} />
      </main>
    </>
  );
}

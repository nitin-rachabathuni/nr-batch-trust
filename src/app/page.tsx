import Link from "next/link";
import { CertificateStudio } from "@/components/CertificateStudio";
import { JsonLd } from "@/components/JsonLd";
import { catalog } from "@/lib/catalog";
import { AUTHOR, SITE_NAME } from "@/lib/site";

/** Server-rendered on each request for fresh HTML + crawlable content (SSR). */
export const dynamic = "force-dynamic";

const faqs = [
  {
    q: "What is NR Trust Lab?",
    a: "NR Trust Lab is a portfolio demo by Nitin Rachabathuni showing how consumers can look up independent batch certificates for wellness products.",
  },
  {
    q: "Where do the certificates come from?",
    a: "Demo data aggregates publicly published third-party certifications (e.g. Trustified reports tested by Eurofins). Always verify on the original source.",
  },
  {
    q: "How do I verify a batch?",
    a: "Select your product, pick the batch number from the pack, then review the on-page certificate and open the linked original report.",
  },
  {
    q: "Is this affiliated with Tata 1mg?",
    a: catalog.brand.disclaimer,
  },
];

export default function HomePage() {
  const year = new Date().getFullYear();

  return (
    <>
      <JsonLd pageType="home" />
      <div className="atmosphere" aria-hidden="true" />

      <header className="topbar">
        <div className="topbar-inner">
          <Link className="brand" href="/">
            <span className="brand-mark" aria-hidden="true">
              NR
            </span>
            <span className="brand-text">
              <strong>NR Trust Lab</strong>
              <span>Nitin Rachabathuni</span>
            </span>
          </Link>
          <nav className="nav-links" aria-label="Primary">
            <a href="#lookup">Lookup</a>
            <a href="#process">How we verify</a>
            <a href="#faq">FAQ</a>
            <a href="#sources">Sources</a>
          </nav>
          <a className="nav-cta" href="#lookup">
            Look up batch
          </a>
        </div>
      </header>

      <main className="wrap">
        <header className="hero-bleed" aria-label="NR Trust Lab">
          <div className="hero-bleed-media">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/assets/hero/supplements.jpg"
              alt="HD close-up of wellness capsules and supplements"
              width={2400}
              height={1600}
              fetchPriority="high"
            />
          </div>
          <div className="hero-bleed-content">
            <p className="hero-brand-line">NR Trust Lab</p>
            <p className="kicker">Independent batch certificates</p>
            <h1>Every batch, verified in the open</h1>
            <p className="lead">
              Find the certificate for the product in your hand — real public lab results, presented
              with clarity.
            </p>
            <div className="hero-actions">
              <a className="btn btn-primary" href="#lookup">
                Look up your batch
              </a>
              <a className="btn btn-ghost" href="#process">
                See the process
              </a>
            </div>
          </div>
          <div className="seal-float" aria-hidden="true">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/assets/graphics/seal.svg" alt="" width={200} height={200} />
          </div>
        </header>

        <div className="visual-strip" aria-label="Lab and product visuals">
          {catalog.gallery.map((g) => (
            <figure key={g.src}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={g.src.replace("./", "/")} alt={g.alt} loading="lazy" width={800} height={600} />
            </figure>
          ))}
        </div>

        <section id="lookup" aria-labelledby="lookup-title">
          <div className="sec-head">
            <h2 id="lookup-title">Look up a certificate</h2>
            <p>
              Select a product, then its published batch number. Certificates use publicly listed
              third-party results.
            </p>
          </div>
          <CertificateStudio catalog={catalog} />
        </section>

        <section id="catalog" aria-labelledby="catalog-title">
          <div className="sec-head">
            <h2 id="catalog-title">Product certificates</h2>
            <p>Server-rendered product pages for sharing and search engines.</p>
          </div>
          <div className="product-seo-card">
            {catalog.products.map((p) => (
              <Link key={p.id} href={`/product/${p.id}`}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={p.image.replace("./", "/")} alt="" width={96} height={96} />
                <span className="meta">
                  <h3>{p.name}</h3>
                  <p>
                    {p.category} · Batch {p.batches[0]?.batchNo} · {p.batches[0]?.status}
                  </p>
                </span>
              </Link>
            ))}
          </div>
        </section>

        <section id="process" aria-labelledby="process-title">
          <div className="sec-head">
            <h2 id="process-title">How verification works</h2>
            <p>
              A simple path from bottle to public proof — redesigned for clarity and answer-engine
              readability.
            </p>
          </div>
          <div className="process">
            {catalog.process.map((s) => (
              <article className="process-card" key={s.step}>
                <div className="thumb">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={s.image.replace("./", "/")}
                    alt=""
                    loading="lazy"
                    width={700}
                    height={440}
                  />
                </div>
                <div className="body">
                  <span className="num">{s.step}</span>
                  <h3>{s.title}</h3>
                  <p>{s.copy}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="faq" aria-labelledby="faq-title">
          <div className="sec-head">
            <h2 id="faq-title">Frequently asked questions</h2>
            <p>Plain answers for search and generative engines (AEO / GEO).</p>
          </div>
          <div className="faq-block">
            {faqs.map((f) => (
              <article className="faq-item" key={f.q}>
                <h3>{f.q}</h3>
                <p>{f.a}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="sources" aria-labelledby="sources-title">
          <div className="sec-head">
            <h2 id="sources-title">Data sources</h2>
            <p>
              This demo aggregates publicly published certifications. Always verify on the original
              report page.
            </p>
          </div>
          <div className="sources">
            {catalog.sources.map((s) => (
              <div className="source-row" key={s.url}>
                <strong>
                  <a href={s.url} target="_blank" rel="noopener noreferrer">
                    {s.name}
                  </a>
                </strong>
                <span>{s.note}</span>
              </div>
            ))}
          </div>
          <p className="disclaimer">{catalog.brand.disclaimer}</p>
        </section>

        <footer>
          <p>
            © {year} {AUTHOR.name} · {SITE_NAME} demo
          </p>
          <p>
            Photos: Unsplash &amp; Pexels ·{" "}
            <a href={AUTHOR.url} target="_blank" rel="noopener noreferrer">
              nitin-rachabathuni.com
            </a>{" "}
            · <a href={`mailto:${AUTHOR.email}`}>{AUTHOR.email}</a>
          </p>
        </footer>
      </main>
    </>
  );
}

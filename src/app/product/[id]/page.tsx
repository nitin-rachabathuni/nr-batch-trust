import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/JsonLd";
import { getAllProductIds, getProduct } from "@/lib/catalog";
import { AUTHOR, SITE_NAME, SITE_URL } from "@/lib/site";

export const dynamic = "force-dynamic";

type Props = { params: Promise<{ id: string }> };

export async function generateStaticParams() {
  return getAllProductIds().map((id) => ({ id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const product = getProduct(id);
  if (!product) return { title: "Product not found" };

  const batch = product.batches[0];
  const title = `${product.name} · Batch ${batch?.batchNo ?? ""}`.trim();
  const description = `${product.name} (${product.category}) — third-party lab certificate${
    batch ? ` batch ${batch.batchNo}, status ${batch.status}, lab ${batch.lab}` : ""
  }. Demo by ${AUTHOR.name}.`;

  return {
    title,
    description,
    alternates: { canonical: `/product/${product.id}` },
    openGraph: {
      type: "article",
      url: `${SITE_URL}/product/${product.id}`,
      title: `${title} | ${SITE_NAME}`,
      description,
      images: [{ url: product.image, width: 1200, height: 800, alt: product.name }],
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} | ${SITE_NAME}`,
      description,
      images: [product.image],
    },
  };
}

export default async function ProductPage({ params }: Props) {
  const { id } = await params;
  const product = getProduct(id);
  if (!product) notFound();

  const batch = product.batches[0];
  const pageUrl = `${SITE_URL}/product/${product.id}`;
  const description = `${product.name} batch certificate with public third-party lab results.`;

  return (
    <>
      <JsonLd
        pageType="product"
        productName={product.name}
        productUrl={pageUrl}
        productDescription={description}
      />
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
          <Link className="nav-cta" href="/#lookup">
            Look up batch
          </Link>
        </div>
      </header>

      <main className="wrap" style={{ paddingTop: "2rem" }}>
        <p className="kicker" style={{ marginBottom: "0.75rem" }}>
          <Link href="/">Home</Link> · Product certificate
        </p>
        <article className="certificate show" style={{ display: "block" }}>
          <div className="cert-hero-row">
            <div className="cert-product-shot">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={product.image} alt={product.name} width={280} height={280} />
            </div>
            <div>
              <h1
                style={{
                  fontFamily: "var(--display)",
                  fontSize: "clamp(1.6rem, 3vw, 2.1rem)",
                  color: "var(--teal-deep)",
                  letterSpacing: "-0.02em",
                  lineHeight: 1.15,
                }}
              >
                {product.name}
              </h1>
              <p style={{ color: "var(--ink-soft)", marginTop: "0.5rem" }}>
                {product.category} · {product.form}
              </p>
            </div>
            {batch ? (
              <span className={`status-pill ${batch.status === "passed" ? "passed" : "expired"}`}>
                {batch.status}
              </span>
            ) : null}
          </div>

          {batch ? (
            <>
              <div className="cert-grid">
                <div className="meta-tile">
                  <span>Batch</span>
                  <strong>{batch.batchNo}</strong>
                </div>
                <div className="meta-tile">
                  <span>Lab</span>
                  <strong>{batch.lab}</strong>
                </div>
                <div className="meta-tile">
                  <span>Manufactured</span>
                  <strong>{batch.mfg}</strong>
                </div>
                <div className="meta-tile">
                  <span>Expires</span>
                  <strong>{batch.exp}</strong>
                </div>
              </div>
              <div className="highlights">
                {batch.highlights.map((h) => (
                  <div className={`hl ${h.tone}`} key={h.title}>
                    <h4>{h.title}</h4>
                    <p>{h.result}</p>
                  </div>
                ))}
              </div>
              {batch.panels.map((panel) => (
                <div className="panel-block" key={panel.name}>
                  <h4>{panel.name}</h4>
                  <div className="table-scroll">
                    <table>
                      <thead>
                        <tr>
                          <th>Test</th>
                          <th>Method</th>
                          <th>Result</th>
                          <th>Verdict</th>
                        </tr>
                      </thead>
                      <tbody>
                        {panel.rows.map((r) => (
                          <tr key={r.test}>
                            <td>{r.test}</td>
                            <td>{r.method}</td>
                            <td>{r.result}</td>
                            <td className="verdict">{r.verdict}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              ))}
              <div className="cert-foot">
                <p>
                  Published {batch.published} ·{" "}
                  <a href={batch.sourceUrl} target="_blank" rel="noopener noreferrer">
                    {batch.sourceName} original report
                  </a>
                </p>
                <Link className="btn btn-primary" href="/#lookup">
                  Try interactive lookup
                </Link>
              </div>
            </>
          ) : null}
        </article>

        <p className="disclaimer" style={{ marginTop: "1.5rem" }}>
          Portfolio demo by {AUTHOR.name}. Not affiliated with product manufacturers. Verify on the
          original lab/source page before making decisions.
        </p>
      </main>
    </>
  );
}

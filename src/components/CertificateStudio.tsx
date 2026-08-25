"use client";

import { useMemo, useState } from "react";
import type { Catalog, Product } from "@/lib/catalog";

function statusClass(status: string) {
  if (status === "passed") return "passed";
  if (status === "expired") return "expired";
  return "failed";
}

function statusLabel(status: string) {
  if (status === "passed") return "Passed";
  if (status === "expired") return "Expired";
  return "Failed";
}

export function CertificateStudio({ catalog }: { catalog: Catalog }) {
  const [query, setQuery] = useState("");
  const [productId, setProductId] = useState<string | null>(null);
  const [batchNo, setBatchNo] = useState<string | null>(null);
  const [showCert, setShowCert] = useState(false);

  const product = useMemo(
    () => catalog.products.find((p) => p.id === productId) ?? null,
    [catalog.products, productId]
  );

  const batch = useMemo(
    () => product?.batches.find((b) => b.batchNo === batchNo) ?? null,
    [product, batchNo]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return catalog.products;
    return catalog.products.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.form.toLowerCase().includes(q)
    );
  }, [catalog.products, query]);

  function selectProduct(p: Product) {
    setProductId(p.id);
    const nextBatch = p.batches.length === 1 ? p.batches[0].batchNo : null;
    setBatchNo(nextBatch);
    setShowCert(Boolean(nextBatch));
  }

  function selectBatch(no: string) {
    setBatchNo(no);
    setShowCert(true);
  }

  const step1 = productId ? "studio-step done" : "studio-step active";
  const step2 = batchNo ? "studio-step done" : productId ? "studio-step active" : "studio-step";
  const step3 = showCert && batch ? "studio-step active done" : "studio-step";

  return (
    <div className="studio">
      <div className="studio-steps" aria-hidden="true">
        <div className={step1}>1 · Product</div>
        <div className={step2}>2 · Batch</div>
        <div className={step3}>3 · Certificate</div>
      </div>
      <div className="studio-body">
        <div className="search-row">
          <label className="sr-only" htmlFor="productSearch">
            Search products
          </label>
          <input
            id="productSearch"
            type="search"
            placeholder="Search products (creatine, omega, whey…)"
            autoComplete="off"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>

        <div className="product-grid" role="listbox" aria-label="Products">
          {filtered.length === 0 ? (
            <div className="empty">No products match “{query}”.</div>
          ) : (
            filtered.map((p) => (
              <button
                key={p.id}
                type="button"
                className={`product-card${p.id === productId ? " selected" : ""}`}
                role="option"
                aria-selected={p.id === productId}
                onClick={() => selectProduct(p)}
              >
                <span className="swatch" style={{ ["--hue" as string]: p.imageHue }} aria-hidden="true">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={p.image} alt="" loading="lazy" width={176} height={176} />
                </span>
                <span className="product-card-body">
                  <h3>{p.name}</h3>
                  <p>
                    {p.category} · {p.form} · {p.batches.length} batch
                    {p.batches.length > 1 ? "es" : ""}
                  </p>
                </span>
                <span className="chev" aria-hidden="true">
                  →
                </span>
              </button>
            ))
          )}
        </div>

        {product ? (
          <div className="batch-panel show" id="batchPanel">
            <h3>Select batch number</h3>
            <div className="batch-chips" role="listbox" aria-label="Batch numbers">
              {product.batches.map((b) => (
                <button
                  key={b.batchNo}
                  type="button"
                  className={`batch-chip${b.batchNo === batchNo ? " selected" : ""}`}
                  role="option"
                  aria-selected={b.batchNo === batchNo}
                  onClick={() => selectBatch(b.batchNo)}
                >
                  <strong>{b.batchNo}</strong>
                  <span>
                    {statusLabel(b.status)} · {b.lab} · Exp {b.exp}
                  </span>
                </button>
              ))}
            </div>
            <div className="lookup-actions">
              <button
                className="btn btn-primary"
                type="button"
                disabled={!batchNo}
                onClick={() => setShowCert(true)}
              >
                View certificate
              </button>
              <span className="hint">
                {batchNo ? "Ready — open the certificate" : "Pick a batch number printed on the pack"}
              </span>
            </div>
          </div>
        ) : null}

        {showCert && product && batch ? (
          <article className="certificate show" aria-live="polite">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className="cert-watermark" src="/assets/graphics/seal.svg" alt="" aria-hidden="true" />
            <div className="cert-hero-row">
              <div className="cert-product-shot">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={product.image} alt={product.name} width={280} height={280} />
              </div>
              <div>
                <p className="kicker" style={{ marginBottom: "0.45rem" }}>
                  Batch certificate
                </p>
                <h3
                  style={{
                    fontFamily: "var(--display)",
                    fontSize: "clamp(1.35rem,2.5vw,1.7rem)",
                    letterSpacing: "-0.02em",
                    color: "var(--teal-deep)",
                    maxWidth: "20ch",
                  }}
                >
                  {product.name}
                </h3>
              </div>
              <span className={`status-pill ${statusClass(batch.status)}`}>
                {statusLabel(batch.status)}
              </span>
            </div>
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
                        <tr key={`${panel.name}-${r.test}`}>
                          <td>{r.test}</td>
                          <td>{r.method}</td>
                          <td>{r.result}</td>
                          <td className={`verdict${r.verdict === "Expired" ? " warn" : ""}`}>
                            {r.verdict}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            ))}
            <div className="cert-foot">
              <p>
                Published {batch.published} · Source:{" "}
                <a href={batch.sourceUrl} target="_blank" rel="noopener noreferrer">
                  {batch.sourceName}
                </a>
                {product.unboxNote ? ` · ${product.unboxNote}` : ""}
              </p>
              <a className="btn btn-ghost" href={batch.sourceUrl} target="_blank" rel="noopener noreferrer">
                Open original report
              </a>
            </div>
          </article>
        ) : null}
      </div>
    </div>
  );
}

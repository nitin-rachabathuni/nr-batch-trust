import { AUTHOR, SITE_DESCRIPTION, SITE_NAME, SITE_TAGLINE, SITE_URL } from "@/lib/site";
import { catalog } from "@/lib/catalog";

type JsonLdProps = {
  pageType?: "home" | "product";
  productName?: string;
  productUrl?: string;
  productDescription?: string;
};

export function JsonLd({
  pageType = "home",
  productName,
  productUrl,
  productDescription,
}: JsonLdProps) {
  const organization = {
    "@type": "Organization",
    "@id": `${SITE_URL}/#organization`,
    name: SITE_NAME,
    url: SITE_URL,
    logo: `${SITE_URL}/assets/graphics/seal.svg`,
    description: SITE_DESCRIPTION,
    founder: {
      "@type": "Person",
      name: AUTHOR.name,
      url: AUTHOR.url,
      email: AUTHOR.email,
    },
    sameAs: [AUTHOR.url],
  };

  const website = {
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    url: SITE_URL,
    name: SITE_NAME,
    description: SITE_DESCRIPTION,
    publisher: { "@id": `${SITE_URL}/#organization` },
    inLanguage: "en-IN",
    potentialAction: {
      "@type": "SearchAction",
      target: `${SITE_URL}/?q={search_term_string}#lookup`,
      "query-input": "required name=search_term_string",
    },
  };

  const webPage = {
    "@type": "WebPage",
    "@id": pageType === "product" && productUrl ? `${productUrl}#webpage` : `${SITE_URL}/#webpage`,
    url: productUrl || SITE_URL,
    name:
      pageType === "product" && productName
        ? `${productName} · Batch certificate | ${SITE_NAME}`
        : `${SITE_NAME} — ${SITE_TAGLINE}`,
    description: productDescription || SITE_DESCRIPTION,
    isPartOf: { "@id": `${SITE_URL}/#website` },
    about: { "@id": `${SITE_URL}/#organization` },
    inLanguage: "en-IN",
  };

  const howTo = {
    "@type": "HowTo",
    name: "How to look up a batch certificate on NR Trust Lab",
    description:
      "Select your product, choose the batch number printed on the pack, and view the independent lab certificate.",
    totalTime: "PT1M",
    step: [
      {
        "@type": "HowToStep",
        position: 1,
        name: "Select your product",
        text: "Search or pick the product from the catalog.",
      },
      {
        "@type": "HowToStep",
        position: 2,
        name: "Select batch number",
        text: "Choose the batch number printed on your packaging.",
      },
      {
        "@type": "HowToStep",
        position: 3,
        name: "View certificate",
        text: "Review assay results, contaminant screens, lab identity, and open the original public report.",
      },
    ],
  };

  const faq = {
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "What is NR Trust Lab?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "NR Trust Lab is a portfolio demo by Nitin Rachabathuni that shows how consumers can look up independent batch certificates for wellness products.",
        },
      },
      {
        "@type": "Question",
        name: "Where do the batch certificates come from?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Demo certificates aggregate publicly published third-party certifications (for example Trustified reports tested by Eurofins). Always verify on the original source page.",
        },
      },
      {
        "@type": "Question",
        name: "How do I verify a product batch?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Open the lookup studio, select your product, pick the batch number from the pack, then review the on-page certificate and linked original report.",
        },
      },
      {
        "@type": "Question",
        name: "Is NR Trust Lab affiliated with Tata 1mg?",
        acceptedAnswer: {
          "@type": "Answer",
          text: catalog.brand.disclaimer,
        },
      },
    ],
  };

  const itemList = {
    "@type": "ItemList",
    name: "Verified product catalog",
    itemListElement: catalog.products.map((p, i) => ({
      "@type": "ListItem",
      position: i + 1,
      url: `${SITE_URL}/product/${p.id}`,
      name: p.name,
    })),
  };

  const graph: Record<string, unknown>[] = [organization, website, webPage, howTo, faq, itemList];

  if (pageType === "product" && productName && productUrl) {
    graph.push({
      "@type": "Product",
      name: productName,
      description: productDescription,
      url: productUrl,
      brand: { "@type": "Brand", name: SITE_NAME },
      category: "Health & Wellness",
    });
  }

  const payload = {
    "@context": "https://schema.org",
    "@graph": graph,
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(payload) }}
    />
  );
}

import catalogData from "@/data/catalog.json";

export type AssayRow = {
  test: string;
  method: string;
  result: string;
  verdict: string;
};

export type Batch = {
  batchNo: string;
  mfg: string;
  exp: string;
  published: string;
  lab: string;
  status: "passed" | "expired" | "failed" | string;
  sourceUrl: string;
  sourceName: string;
  highlights: { title: string; result: string; tone: string }[];
  panels: { name: string; rows: AssayRow[] }[];
};

export type Product = {
  id: string;
  name: string;
  category: string;
  form: string;
  labelClaims: { label: string; value: string }[];
  unboxNote: string;
  image: string;
  imageHue: number;
  batches: Batch[];
};

export type Catalog = {
  brand: {
    name: string;
    short: string;
    tagline: string;
    owner: string;
    disclaimer: string;
  };
  products: Product[];
  process: { step: string; title: string; copy: string; image: string }[];
  gallery: { src: string; alt: string }[];
  sources: { name: string; url: string; note: string }[];
};

export const catalog = catalogData as Catalog;

export function getProduct(id: string): Product | undefined {
  return catalog.products.find((p) => p.id === id);
}

export function getAllProductIds(): string[] {
  return catalog.products.map((p) => p.id);
}

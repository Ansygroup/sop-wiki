export type Step = {
  title: string;
  detail: string;
};

export type Sop = {
  slug: string;
  title: string;
  category: string;
  owner: string;
  cadence: string;
  summary: string;
  steps: Step[];
  kpis?: string[];
};

export type Category = {
  slug: string;
  title: string;
  blurb: string;
};

export const categories: Category[] = [
  {
    slug: "test",
    title: "Test",
    blurb: "x",
  },
];

export const sops: Sop[] = [
  {
    slug: "test-sop",
    title: "Test SOP",
    category: "test",
    owner: "x",
    cadence: "y",
    summary: "z",
    steps: [
      { title: "a", detail: "b" }
    ],
    kpis: [
      "k",
    ],
  },
];

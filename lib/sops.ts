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
    slug: "live-test",
    title: "Live Test",
    blurb: "verify",
  },
];

export const sops: Sop[] = [
  {
    slug: "live-test-sop",
    title: "Live Test SOP",
    category: "live-test",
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
